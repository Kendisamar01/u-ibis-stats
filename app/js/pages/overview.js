import { YEARS, overviewByYear, overviewTrend } from '../../data/national.js';
import { drawLineChart } from '../chart.js';
import { el, formatNumber, formatPercent } from '../utils.js';
import { card, legend, section, statCard, yearSelect } from '../ui.js';

export function renderOverview() {
  let year = 2025;
  const page = el('div');
  const statsMount = el('div', { class: 'grid-4 section' });
  const chartCanvas = el('canvas', { role: 'img', 'aria-label': 'Grafik tren populasi, pertumbuhan PDB, dan inflasi' });
  const chartWrap = el('div', { class: 'chart-wrap' }, [chartCanvas]);
  const chartCard = card('Tren Indikator Utama 2023–2025', 'Perbandingan populasi, pertumbuhan ekonomi, dan inflasi.', chartWrap,
    yearSelect(YEARS, year, y => { year = y; update(); })
  );
  const legendNode = legend([
    { label: 'Populasi (juta)', color: '#0f6a4a' },
    { label: 'Pertumbuhan PDB (%) skala', color: '#d97706' },
    { label: 'Inflasi (%) skala', color: '#4f7ea8' },
  ]);

  function update() {
    const d = overviewByYear[year];
    statsMount.innerHTML = '';
    statsMount.append(
      statCard('Populasi', `${formatNumber(d.population, 1)} jt`, `Tahun ${year}`, 'up'),
      statCard('Pertumbuhan PDB', formatPercent(d.gdpGrowth, 2), 'Tahunan, harga konstan', d.gdpGrowth >= 5 ? 'up' : 'down'),
      statCard('Inflasi', formatPercent(d.inflation, 2), 'IHK yoy', d.inflation <= 3 ? 'up' : 'down'),
      statCard('Pengangguran', formatPercent(d.unemployment, 2), 'TPT terbuka', 'down'),
    );
    const controls = chartCard.querySelector('.card-header > :last-child');
    if (controls) controls.replaceWith(yearSelect(YEARS, year, y => { year = y; update(); }));
    drawLineChart(chartCanvas, {
      labels: overviewTrend.labels,
      yMax: 300,
      series: [
        { label: 'Populasi', color: '#0f6a4a', data: overviewTrend.population },
        { label: 'PDB', color: '#d97706', data: overviewTrend.gdpGrowth.map(v => v * 20) },
        { label: 'Inflasi', color: '#4f7ea8', data: overviewTrend.inflation.map(v => v * 20) },
      ],
    });
  }

  chartWrap.append(legendNode);
  page.append(
    el('section', { class: 'hero' }, [
      el('h1', { text: 'Statistik Indonesia dalam Satu Portal' }),
      el('p', { text: 'Pantau indikator utama nasional bergaya BPS: penduduk, ekonomi, pendidikan, dan kesehatan. Data disajikan ringkas dengan grafik, filter tahun, dan tabel yang dapat diurutkan.' }),
      el('div', { class: 'hero-meta' }, [
        el('span', { class: 'pill', text: 'Cakupan: 2023–2025' }),
        el('span', { class: 'pill', text: 'Negara: Indonesia' }),
        el('span', { class: 'pill', text: '6 halaman data' }),
      ]),
    ]),
    statsMount,
    section('Gambaran Nasional', 'Indikator inti membantu pembaca cepat memahami kondisi terbaru Indonesia.', chartCard),
    section('Akses Cepat', 'Masuk ke topik yang paling sering dicari.', el('div', { class: 'grid-3' }, [
      card('Penduduk', 'Struktur umur, wilayah, dan urbanisasi.', el('p', {}, [el('a', { href: '#/penduduk', text: 'Lihat data penduduk →' })])),
      card('Ekonomi', 'PDB, inflasi, perdagangan, dan sektor.', el('p', {}, [el('a', { href: '#/ekonomi', text: 'Lihat data ekonomi →' })])),
      card('Tabel Data', 'Bandingkan provinsi dan urutkan indikator.', el('p', {}, [el('a', { href: '#/tabel', text: 'Buka tabel data →' })])),
    ]))
  );

  update();
  return page;
}

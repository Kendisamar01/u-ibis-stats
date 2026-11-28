import { YEARS } from '../../data/national.js';
import { economyByYear, gdpTrend, sectors2025, tradeTrend } from '../../data/economy.js';
import { drawDonutChart, drawGroupedBarChart, drawLineChart } from '../chart.js';
import { el, formatNumber, formatPercent } from '../utils.js';
import { card, legend, section, statCard, yearSelect } from '../ui.js';

export function renderEconomy() {
  let year = 2025;
  const page = el('div');
  const statsMount = el('div', { class: 'grid-4 section' });
  const gdpCanvas = el('canvas', { 'aria-label': 'Grafik pertumbuhan PDB dan inflasi' });
  const tradeCanvas = el('canvas', { 'aria-label': 'Grafik ekspor dan impor' });
  const sectorCanvas = el('canvas', { 'aria-label': 'Grafik kontribusi sektor PDB 2025' });
  const gdpWrap = el('div', { class: 'chart-wrap' }, [gdpCanvas]);
  const tradeWrap = el('div', { class: 'chart-wrap' }, [tradeCanvas]);
  const sectorWrap = el('div', { class: 'chart-wrap' }, [sectorCanvas]);

  function update() {
    const d = economyByYear[year];
    statsMount.innerHTML = '';
    statsMount.append(
      statCard('Pertumbuhan PDB', formatPercent(d.gdpGrowth, 2), `Tahun ${year}`, 'up'),
      statCard('Inflasi', formatPercent(d.inflation, 2), 'IHK tahunan', d.inflation < 3 ? 'up' : 'down'),
      statCard('Ekspor', `US$ ${formatNumber(d.exports, 1)} M`, 'Miliar dolar AS', 'up'),
      statCard('Impor', `US$ ${formatNumber(d.imports, 1)} M`, `Neraca +US$ ${formatNumber(d.exports - d.imports, 1)} M`, ''),
    );
    drawLineChart(gdpCanvas, {
      labels: gdpTrend.labels, yMax: 6,
      series: [
        { label: 'PDB', color: '#0f6a4a', data: gdpTrend.growth },
        { label: 'Inflasi', color: '#d97706', data: gdpTrend.inflation },
      ]
    });
    drawGroupedBarChart(tradeCanvas, {
      labels: tradeTrend.labels, yMax: 300,
      groups: [
        { label: 'Ekspor', color: '#0f6a4a', data: tradeTrend.exports },
        { label: 'Impor', color: '#d97706', data: tradeTrend.imports },
      ]
    });
    drawDonutChart(sectorCanvas, { segments: sectors2025 });
  }

  gdpWrap.append(legend([{ label: 'Pertumbuhan PDB (%)', color: '#0f6a4a' }, { label: 'Inflasi (%)', color: '#d97706' }]));
  tradeWrap.append(legend([{ label: 'Ekspor (US$ M)', color: '#0f6a4a' }, { label: 'Impor (US$ M)', color: '#d97706' }]));

  page.append(
    el('section', { class: 'hero' }, [
      el('h1', { text: 'Ekonomi Nasional' }),
      el('p', { text: 'Ringkasan PDB, inflasi, perdagangan luar negeri, dan struktur sektor. Gunakan filter tahun untuk melihat indikator kunci ekonomi Indonesia.' }),
    ]),
    el('div', { class: 'section controls' }, [el('label', { text: 'Tahun:' }), yearSelect(YEARS, year, y => { year = y; update(); })]),
    statsMount,
    el('div', { class: 'grid-2 section' }, [
      card('PDB dan Inflasi', 'Tren pertumbuhan ekonomi dan stabilitas harga.', gdpWrap),
      card('Perdagangan Luar Negeri', 'Ekspor dan impor barang, miliar US$.', tradeWrap),
    ]),
    section('Struktur Ekonomi', 'Kontribusi sektor terhadap PDB 2025 (persen).', card('Kontribusi Sektor 2025', 'Industri pengolahan tetap menjadi kontributor utama.', sectorWrap))
  );
  update();
  return page;
}

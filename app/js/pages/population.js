import { YEARS } from '../../data/national.js';
import { ageStructure, populationByYear, regionPopulation } from '../../data/population.js';
import { drawBarChart, drawGroupedBarChart } from '../chart.js';
import { el, formatNumber, formatPercent } from '../utils.js';
import { card, legend, section, statCard, yearSelect } from '../ui.js';

export function renderPopulation() {
  let year = 2025;
  const page = el('div');
  const statsMount = el('div', { class: 'grid-4 section' });
  const ageCanvas = el('canvas', { 'aria-label': 'Grafik struktur umur penduduk' });
  const regionCanvas = el('canvas', { 'aria-label': 'Grafik populasi per wilayah' });
  const ageWrap = el('div', { class: 'chart-wrap' }, [ageCanvas]);
  const regionWrap = el('div', { class: 'chart-wrap' }, [regionCanvas]);

  function update() {
    const d = populationByYear[year];
    statsMount.innerHTML = '';
    statsMount.append(
      statCard('Total Penduduk', `${formatNumber(d.total, 1)} jt`, `Tahun ${year}`, 'up'),
      statCard('Laki-laki / Perempuan', `${formatNumber(d.male, 1)} / ${formatNumber(d.female, 1)}`, 'Juta jiwa', ''),
      statCard('Perkotaan', formatPercent(d.urban, 1), 'Persentase penduduk urban', 'up'),
      statCard('Kepadatan', `${formatNumber(d.density, 0)} /km²`, `Pertumbuhan ${formatPercent(d.growth, 2)}`, ''),
    );
    drawBarChart(ageCanvas, { labels: ageStructure.labels, values: ageStructure[year], color: '#0f6a4a', yMax: 50, valueSuffix: '%' });
    drawGroupedBarChart(regionCanvas, {
      labels: regionPopulation.labels,
      yMax: 170,
      groups: [
        { label: '2023', color: '#a7c4b7', data: regionPopulation[2023] },
        { label: '2024', color: '#4f9d7f', data: regionPopulation[2024] },
        { label: '2025', color: '#0f6a4a', data: regionPopulation[2025] },
      ],
    });
  }

  page.append(
    el('section', { class: 'hero' }, [
      el('h1', { text: 'Penduduk Indonesia' }),
      el('p', { text: 'Lihat ukuran populasi, komposisi jenis kelamin, urbanisasi, struktur umur, dan sebaran wilayah untuk memahami dinamika demografi nasional.' }),
    ]),
    el('div', { class: 'section controls' }, [
      el('label', { for: 'pop-year', text: 'Tahun:' }),
      yearSelect(YEARS, year, y => { year = y; update(); }),
    ]),
    statsMount,
    el('div', { class: 'grid-2 section' }, [
      card('Struktur Umur (%)', 'Distribusi kelompok umur penduduk Indonesia.', ageWrap),
      card('Populasi per Wilayah (juta)', 'Perbandingan 2023–2025 berdasarkan kawasan besar.', (() => { regionWrap.append(legend([{ label: '2023', color: '#a7c4b7' }, { label: '2024', color: '#4f9d7f' }, { label: '2025', color: '#0f6a4a' }])); return regionWrap; })()),
    ]),
    section('Catatan', 'Jawa tetap menjadi pusat populasi, sementara usia 65+ meningkat perlahan, menandakan awal transisi penuaan penduduk.', el('div', { class: 'card note', text: 'Satuan populasi: juta jiwa. Persentase umur adalah perkiraan distribusi nasional era 2023–2025.' }))
  );

  update();
  return page;
}

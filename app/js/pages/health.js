import { YEARS } from '../../data/national.js';
import { healthByYear, healthTrend } from '../../data/health.js';
import { drawGroupedBarChart, drawLineChart } from '../chart.js';
import { el, formatNumber, formatPercent } from '../utils.js';
import { card, legend, section, statCard, yearSelect } from '../ui.js';

export function renderHealth() {
  let year = 2025;
  const page = el('div');
  const statsMount = el('div', { class: 'grid-4 section' });
  const trendCanvas = el('canvas', { 'aria-label': 'Grafik harapan hidup dan stunting' });
  const serviceCanvas = el('canvas', { 'aria-label': 'Grafik cakupan layanan kesehatan' });
  const trendWrap = el('div', { class: 'chart-wrap' }, [trendCanvas]);
  const serviceWrap = el('div', { class: 'chart-wrap' }, [serviceCanvas]);

  function update() {
    const d = healthByYear[year];
    statsMount.innerHTML = '';
    statsMount.append(
      statCard('Angka Harapan Hidup', `${formatNumber(d.lifeExpectancy, 1)} th`, `Tahun ${year}`, 'up'),
      statCard('Dokter per 1.000', formatNumber(d.doctors, 2), 'Rasio tenaga medis', 'up'),
      statCard('Cakupan JKN', formatPercent(d.insurance, 1), 'Penduduk terlindungi', 'up'),
      statCard('Stunting', formatPercent(d.stunting, 1), 'Balita', 'down'),
    );
    drawLineChart(trendCanvas, {
      labels: healthTrend.labels, yMax: 80,
      series: [
        { label: 'AHH', color: '#0f6a4a', data: healthTrend.lifeExpectancy },
        { label: 'Stunting', color: '#d97706', data: healthTrend.stunting },
      ]
    });
    drawGroupedBarChart(serviceCanvas, {
      labels: ['Dokter/1.000 x100', 'JKN (%)', 'Stunting (%)'],
      yMax: 120,
      groups: [
        { label: '2023', color: '#a7c4b7', data: [healthByYear[2023].doctors * 100, healthByYear[2023].insurance, healthByYear[2023].stunting] },
        { label: '2024', color: '#4f9d7f', data: [healthByYear[2024].doctors * 100, healthByYear[2024].insurance, healthByYear[2024].stunting] },
        { label: '2025', color: '#0f6a4a', data: [healthByYear[2025].doctors * 100, healthByYear[2025].insurance, healthByYear[2025].stunting] },
      ]
    });
  }

  trendWrap.append(legend([{ label: 'Angka Harapan Hidup', color: '#0f6a4a' }, { label: 'Stunting (%)', color: '#d97706' }]));
  serviceWrap.append(legend([{ label: '2023', color: '#a7c4b7' }, { label: '2024', color: '#4f9d7f' }, { label: '2025', color: '#0f6a4a' }]));

  page.append(
    el('section', { class: 'hero' }, [
      el('h1', { text: 'Kesehatan' }),
      el('p', { text: 'Gambaran kesehatan nasional mencakup harapan hidup, tenaga medis, cakupan JKN, dan stunting. Data membantu memantau capaian layanan kesehatan.' }),
    ]),
    el('div', { class: 'section controls' }, [el('label', { text: 'Tahun:' }), yearSelect(YEARS, year, y => { year = y; update(); })]),
    statsMount,
    el('div', { class: 'grid-2 section' }, [
      card('Tren AHH dan Stunting', 'Harapan hidup naik, stunting turun.', trendWrap),
      card('Indikator Layanan', 'Perbandingan layanan dan hasil kesehatan.', serviceWrap),
    ]),
    section('Catatan Kebijakan', 'Cakupan JKN mendekati universal, namun rasio dokter masih perlu ditingkatkan, terutama di luar Jawa.', card('Fokus', 'Pemerataan tenaga kesehatan', el('p', { text: 'Prioritas: distribusi dokter, pencegahan stunting, dan penguatan layanan primer.' })))
  );
  update();
  return page;
}

import { YEARS } from '../../data/national.js';
import { educationByYear, enrollmentLevels } from '../../data/education.js';
import { drawGroupedBarChart, drawLineChart } from '../chart.js';
import { el, formatNumber, formatPercent } from '../utils.js';
import { card, legend, section, statCard, yearSelect } from '../ui.js';

export function renderEducation() {
  let year = 2025;
  const page = el('div');
  const statsMount = el('div', { class: 'grid-4 section' });
  const enrollCanvas = el('canvas', { 'aria-label': 'Grafik angka partisipasi pendidikan' });
  const trendCanvas = el('canvas', { 'aria-label': 'Grafik tren literasi dan rata-rata lama sekolah' });
  const enrollWrap = el('div', { class: 'chart-wrap' }, [enrollCanvas]);
  const trendWrap = el('div', { class: 'chart-wrap' }, [trendCanvas]);

  function update() {
    const d = educationByYear[year];
    statsMount.innerHTML = '';
    statsMount.append(
      statCard('Angka Melek Huruf', formatPercent(d.literacy, 1), `Usia 15+ tahun ${year}`, 'up'),
      statCard('APS SMA/Sederajat', formatPercent(d.schoolEnrollment, 1), 'Partisipasi sekolah', 'up'),
      statCard('Rata-rata Lama Sekolah', `${formatNumber(d.meanYears, 2)} th`, 'Tahun', 'up'),
      statCard('Partisipasi PT', formatPercent(d.higherEd, 1), 'Usia 19-23 tahun', 'up'),
    );
    drawGroupedBarChart(enrollCanvas, {
      labels: enrollmentLevels.labels, yMax: 110,
      groups: [
        { label: '2023', color: '#a7c4b7', data: enrollmentLevels[2023] },
        { label: '2024', color: '#4f9d7f', data: enrollmentLevels[2024] },
        { label: '2025', color: '#0f6a4a', data: enrollmentLevels[2025] },
      ]
    });
    drawLineChart(trendCanvas, {
      labels: YEARS.map(String), yMax: 100,
      series: [
        { label: 'Melek huruf', color: '#0f6a4a', data: YEARS.map(y => educationByYear[y].literacy) },
        { label: 'RLS x10', color: '#d97706', data: YEARS.map(y => educationByYear[y].meanYears * 10) },
      ]
    });
  }

  enrollWrap.append(legend([{ label: '2023', color: '#a7c4b7' }, { label: '2024', color: '#4f9d7f' }, { label: '2025', color: '#0f6a4a' }]));
  trendWrap.append(legend([{ label: 'Melek huruf (%)', color: '#0f6a4a' }, { label: 'Rata-rata lama sekolah x10', color: '#d97706' }]));

  page.append(
    el('section', { class: 'hero' }, [
      el('h1', { text: 'Pendidikan' }),
      el('p', { text: 'Indikator pendidikan menunjukkan capaian literasi, partisipasi sekolah, dan lama sekolah. Filter tahun membantu melihat perkembangan terbaru.' }),
    ]),
    el('div', { class: 'section controls' }, [el('label', { text: 'Tahun:' }), yearSelect(YEARS, year, y => { year = y; update(); })]),
    statsMount,
    el('div', { class: 'grid-2 section' }, [
      card('Partisipasi menurut Jenjang (%)', 'Perbandingan APS/APM ringkas per jenjang.', enrollWrap),
      card('Tren Literasi dan RLS', 'Melek huruf dan rata-rata lama sekolah (skala).', trendWrap),
    ]),
    section('Interpretasi', 'Partisipasi pendidikan tinggi meningkat, tetapi masih tertinggal jauh dari jenjang dasar. Ini menjadi area prioritas kebijakan.', card('Prioritas', 'Fokus perluasan akses SMA dan perguruan tinggi.', el('p', { text: 'Target kebijakan: meningkatkan APS 19-23 tahun dan menurunkan ketimpangan antarwilayah.' })))
  );
  update();
  return page;
}

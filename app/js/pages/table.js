import { columns, tableRows } from '../../data/table.js';
import { el, formatNumber } from '../utils.js';
import { card, section } from '../ui.js';

export function renderTable() {
  let sortKey = 'population';
  let sortDir = 'desc';
  let query = '';
  const page = el('div');
  const search = el('input', { class: 'search-input', type: 'search', placeholder: 'Cari provinsi...', 'aria-label': 'Cari provinsi' });
  const sortSelect = el('select', { class: 'control', 'aria-label': 'Urutkan berdasarkan' });
  [{k:'population',l:'Penduduk'},{k:'gdp',l:'PDRB'},{k:'literacy',l:'Melek Huruf'},{k:'life',l:'AHH'},{k:'unemployment',l:'Pengangguran'}].forEach(o => {
    const opt = el('option', { value: o.k, text: o.l }); if (o.k===sortKey) opt.selected=true; sortSelect.append(opt);
  });
  const dirBtn = el('button', { class: 'control', type: 'button', text: 'Turun ↓' });
  const body = el('tbody');
  const count = el('div', { class: 'note' });

  function filtered() {
    const q = query.trim().toLowerCase();
    let rows = tableRows.filter(r => !q || r.province.toLowerCase().includes(q));
    rows.sort((a,b) => {
      const va = a[sortKey], vb = b[sortKey];
      const cmp = typeof va === 'string' ? va.localeCompare(vb) : va - vb;
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return rows;
  }

  function renderBody() {
    const rows = filtered();
    body.innerHTML = '';
    rows.forEach(r => {
      const tr = el('tr');
      columns.forEach(c => {
        const val = c.type === 'number' ? formatNumber(r[c.key], c.digits) : r[c.key];
        tr.append(el('td', { class: c.type === 'number' ? 'num' : '', text: val }));
      });
      body.append(tr);
    });
    count.textContent = `Menampilkan ${rows.length} dari ${tableRows.length} provinsi.`;
  }

  search.addEventListener('input', e => { query = e.target.value; renderBody(); });
  sortSelect.addEventListener('change', e => { sortKey = e.target.value; renderBody(); });
  dirBtn.addEventListener('click', () => { sortDir = sortDir === 'asc' ? 'desc' : 'asc'; dirBtn.textContent = sortDir === 'asc' ? 'Naik ↑' : 'Turun ↓'; renderBody(); });

  const table = el('table', {}, [
    el('thead', {}, [el('tr', {}, columns.map(c => el('th', { class: c.type === 'number' ? 'num' : '' }, [
      el('button', { type: 'button', text: c.label, onClick: () => { if (sortKey === c.key) { sortDir = sortDir === 'asc' ? 'desc' : 'asc'; dirBtn.textContent = sortDir === 'asc' ? 'Naik ↑' : 'Turun ↓'; } else { sortKey = c.key; sortSelect.value = c.key; sortDir = c.type === 'text' ? 'asc' : 'desc'; dirBtn.textContent = sortDir === 'asc' ? 'Naik ↑' : 'Turun ↓'; } renderBody(); } })
    ])))]),
    body,
  ]);

  page.append(
    el('section', { class: 'hero' }, [
      el('h1', { text: 'Tabel Data Provinsi' }),
      el('p', { text: 'Bandingkan indikator provinsi terpilih. Cari provinsi, urutkan kolom, dan gunakan kontrol arah urutan untuk eksplorasi cepat.' }),
    ]),
    section('Data Provinsi Terpilih', 'Contoh indikator ringkas 2024/2025 untuk perbandingan regional.', card('Tabel Indikator', 'Klik judul kolom atau gunakan kontrol urut.', el('div', {}, [
      el('div', { class: 'controls section', style: 'margin-bottom:.75rem' }, [search, el('label', { text: 'Urutkan:' }), sortSelect, dirBtn]),
      el('div', { class: 'table-wrap' }, [table]),
      count,
    ])))
  );
  renderBody();
  return page;
}

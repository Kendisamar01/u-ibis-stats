import { el, formatNumber } from './utils.js';

export function statCard(label, value, delta, deltaClass = '') {
  return el('article', { class: 'card stat-card' }, [
    el('div', { class: 'label', text: label }),
    el('div', { class: 'value', text: value }),
    el('div', { class: `delta ${deltaClass}`.trim(), text: delta }),
  ]);
}

export function section(title, lead, contentNodes) {
  return el('section', { class: 'section' }, [
    el('h2', { class: 'section-title', text: title }),
    lead ? el('p', { class: 'section-lead', text: lead }) : null,
    ...[].concat(contentNodes),
  ]);
}

export function card(title, description, bodyNode, controlsNode) {
  return el('article', { class: 'card' }, [
    el('div', { class: 'card-header' }, [
      el('div', {}, [
        el('h3', { text: title }),
        description ? el('p', { text: description }) : null,
      ]),
      controlsNode || null,
    ]),
    bodyNode,
  ]);
}

export function legend(items) {
  return el('div', { class: 'chart-legend' }, items.map(item =>
    el('span', { class: 'legend-item' }, [
      el('span', { class: 'legend-swatch', style: `background:${item.color}` }),
      item.label,
    ])
  ));
}

export function kpiList(items) {
  return el('div', { class: 'kpi-list' }, items.map(item =>
    el('div', { class: 'kpi-item' }, [
      el('span', { text: item.label }),
      el('strong', { text: item.value }),
    ])
  ));
}

export function yearSelect(years, selected, onChange) {
  const select = el('select', { class: 'control', 'aria-label': 'Pilih tahun' });
  years.forEach(y => {
    const opt = el('option', { value: String(y), text: String(y) });
    if (y === selected) opt.selected = true;
    select.append(opt);
  });
  select.addEventListener('change', e => onChange(Number(e.target.value)));
  return select;
}

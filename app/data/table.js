import { provinces } from './national.js';

export const tableRows = provinces.map((p, i) => ({
  id: i + 1,
  ...p,
}));

export const columns = [
  { key: 'province', label: 'Provinsi', type: 'text' },
  { key: 'population', label: 'Penduduk (juta)', type: 'number', digits: 2 },
  { key: 'gdp', label: 'PDRB (triliun Rp)', type: 'number', digits: 0 },
  { key: 'literacy', label: 'Melek Huruf (%)', type: 'number', digits: 1 },
  { key: 'life', label: 'AHH (tahun)', type: 'number', digits: 1 },
  { key: 'unemployment', label: 'Pengangguran (%)', type: 'number', digits: 1 },
];

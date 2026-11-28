import { registerRoute, startRouter } from './router.js';
import { renderOverview } from './pages/overview.js';
import { renderPopulation } from './pages/population.js';
import { renderEconomy } from './pages/economy.js';
import { renderEducation } from './pages/education.js';
import { renderHealth } from './pages/health.js';
import { renderTable } from './pages/table.js';

registerRoute('/', renderOverview);
registerRoute('/penduduk', renderPopulation);
registerRoute('/ekonomi', renderEconomy);
registerRoute('/pendidikan', renderEducation);
registerRoute('/kesehatan', renderHealth);
registerRoute('/tabel', renderTable);
registerRoute('404', () => {
  const wrap = document.createElement('div');
  wrap.className = 'card';
  wrap.innerHTML = '<h1>Halaman tidak ditemukan</h1><p>Gunakan navigasi untuk kembali ke ringkasan.</p>';
  return wrap;
});

const mount = document.getElementById('main');
const nav = document.getElementById('site-nav');
const menuBtn = document.getElementById('menu-toggle');

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});

function setActive(path) {
  nav.querySelectorAll('a[data-route]').forEach(a => {
    const href = a.getAttribute('href').replace(/^#/, '') || '/';
    a.classList.toggle('active', href === path);
  });
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}

window.__shotReady = false;
startRouter(mount, (path) => {
  setActive(path);
  document.title = ({
    '/': 'Statistik Indonesia | Ringkasan',
    '/penduduk': 'Penduduk | Statistik Indonesia',
    '/ekonomi': 'Ekonomi | Statistik Indonesia',
    '/pendidikan': 'Pendidikan | Statistik Indonesia',
    '/kesehatan': 'Kesehatan | Statistik Indonesia',
    '/tabel': 'Tabel Data | Statistik Indonesia',
  })[path] || 'Statistik Indonesia';
  requestAnimationFrame(() => { window.__shotReady = true; });
});

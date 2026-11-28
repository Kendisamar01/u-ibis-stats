import { formatNumber } from './utils.js';

function setupCanvas(canvas, height = 280) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

function clear(ctx, width, height) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
}

function drawAxes(ctx, width, height, padding, maxValue, ticks = 4) {
  ctx.strokeStyle = '#dce7e1';
  ctx.fillStyle = '#5f7068';
  ctx.lineWidth = 1;
  ctx.font = '12px Segoe UI, Arial, sans-serif';
  for (let i = 0; i <= ticks; i++) {
    const t = i / ticks;
    const y = padding.top + (1 - t) * (height - padding.top - padding.bottom);
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    const label = formatNumber(maxValue * t, maxValue < 10 ? 1 : 0);
    ctx.fillText(label, 4, y + 4);
  }
}

export function drawLineChart(canvas, { labels, series, yMax, ySuffix = '', height = 280 }) {
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  clear(ctx, width, h);
  const padding = { top: 20, right: 16, bottom: 34, left: 44 };
  const maxValue = yMax || Math.max(...series.flatMap(s => s.data)) * 1.15;
  drawAxes(ctx, width, h, padding, maxValue);
  const innerW = width - padding.left - padding.right;
  const innerH = h - padding.top - padding.bottom;
  series.forEach(s => {
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    s.data.forEach((v, i) => {
      const x = padding.left + (i / Math.max(labels.length - 1, 1)) * innerW;
      const y = padding.top + (1 - v / maxValue) * innerH;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    s.data.forEach((v, i) => {
      const x = padding.left + (i / Math.max(labels.length - 1, 1)) * innerW;
      const y = padding.top + (1 - v / maxValue) * innerH;
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  });
  ctx.fillStyle = '#5f7068';
  ctx.font = '12px Segoe UI, Arial, sans-serif';
  labels.forEach((label, i) => {
    const x = padding.left + (i / Math.max(labels.length - 1, 1)) * innerW;
    ctx.fillText(label, x - 12, h - 10);
  });
  if (ySuffix) { ctx.fillStyle = '#5f7068'; ctx.fillText(ySuffix, 4, 12); }
}

export function drawBarChart(canvas, { labels, values, color = '#0f6a4a', yMax, height = 280, valueSuffix = '' }) {
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  clear(ctx, width, h);
  const padding = { top: 20, right: 16, bottom: 50, left: 44 };
  const maxValue = yMax || Math.max(...values) * 1.15;
  drawAxes(ctx, width, h, padding, maxValue);
  const innerW = width - padding.left - padding.right;
  const innerH = h - padding.top - padding.bottom;
  const gap = innerW / values.length;
  const barW = Math.min(42, gap * 0.55);
  values.forEach((v, i) => {
    const x = padding.left + i * gap + (gap - barW) / 2;
    const barH = (v / maxValue) * innerH;
    const y = padding.top + innerH - barH;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, barW, barH);
    ctx.fillStyle = '#5f7068';
    ctx.font = '12px Segoe UI, Arial, sans-serif';
    const label = String(labels[i]);
    ctx.save();
    ctx.translate(x + barW / 2, h - 8);
    ctx.rotate(-0.2);
    ctx.textAlign = 'center';
    ctx.fillText(label.length > 10 ? label.slice(0, 10) + '…' : label, 0, 0);
    ctx.restore();
  });
}

export function drawGroupedBarChart(canvas, { labels, groups, yMax, height = 280 }) {
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  clear(ctx, width, h);
  const padding = { top: 20, right: 16, bottom: 44, left: 44 };
  const maxValue = yMax || Math.max(...groups.flatMap(g => g.data)) * 1.15;
  drawAxes(ctx, width, h, padding, maxValue);
  const innerW = width - padding.left - padding.right;
  const innerH = h - padding.top - padding.bottom;
  const clusterW = innerW / labels.length;
  const barW = Math.min(28, (clusterW * 0.7) / groups.length);
  labels.forEach((label, i) => {
    const clusterX = padding.left + i * clusterW;
    groups.forEach((g, gi) => {
      const v = g.data[i];
      const barH = (v / maxValue) * innerH;
      const x = clusterX + (clusterW - barW * groups.length) / 2 + gi * barW;
      const y = padding.top + innerH - barH;
      ctx.fillStyle = g.color;
      ctx.fillRect(x, y, barW - 2, barH);
    });
    ctx.fillStyle = '#5f7068';
    ctx.font = '12px Segoe UI, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, clusterX + clusterW / 2, h - 10);
  });
}

export function drawDonutChart(canvas, { segments, height = 280 }) {
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  clear(ctx, width, h);
  const total = segments.reduce((a, s) => a + s.value, 0);
  const cx = width * 0.34;
  const cy = h / 2;
  const radius = Math.min(width * 0.24, h * 0.38);
  let start = -Math.PI / 2;
  segments.forEach(seg => {
    const angle = (seg.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, start + angle);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    start += angle;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.fillStyle = '#18352a';
  ctx.font = '700 20px Segoe UI, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(formatNumber(total, 1), cx, cy + 2);
  ctx.font = '12px Segoe UI, Arial, sans-serif';
  ctx.fillStyle = '#5f7068';
  ctx.fillText('juta jiwa', cx, cy + 20);
  ctx.textAlign = 'left';
  let ly = 40;
  segments.forEach(seg => {
    ctx.fillStyle = seg.color;
    ctx.fillRect(width * 0.62, ly - 10, 12, 12);
    ctx.fillStyle = '#18352a';
    ctx.font = '13px Segoe UI, Arial, sans-serif';
    ctx.fillText(`${seg.label} ${formatNumber(seg.value, 1)} jt`, width * 0.62 + 18, ly);
    ly += 24;
  });
}

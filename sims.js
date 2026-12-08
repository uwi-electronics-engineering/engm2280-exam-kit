(() => {
/* ================= shared helpers ================= */
const OR = '#ff8a1f', CY = '#c4a7ff', CYD = '#dccbff', MUT = '#a69d96', GRID = '#211d29', AX = '#625a70', OK = '#5fd38f', BAD = '#ff7b6b', INK = '#f3ede8';
const $ = (s, r = document) => r.querySelector(s);
const fm = (x, d = 4) => { if (!isFinite(x)) return x > 0 ? '∞' : (x < 0 ? '−∞' : '—'); let s = (+x).toFixed(d); if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, ''); if (s === '-0') s = '0'; return s.replace('-', '−'); };
const cfm = (re, im, d = 4) => { if (Math.abs(im) < 1e-10) return fm(re, d); if (Math.abs(re) < 1e-10) return (im < 0 ? '−' : '') + 'j' + fm(Math.abs(im), d); return fm(re, d) + (im < 0 ? ' − j' : ' + j') + fm(Math.abs(im), d); };
const niceStep = r => { const raw = r / 6, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; };
const deg = r => r * 180 / Math.PI;

function canvasFit(canvas, aspect, draw) {
  return () => {
    const w = canvas.clientWidth || 640, h = Math.round(w * aspect), dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); canvas.style.height = h + 'px';
    const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    ctx.font = '12px "Bookman Old Style", Georgia, serif'; draw(ctx, w, h);
  };
}
function frame(ctx, box, xr, yr, o = {}) {
  const [x0, y0, w, h] = box;
  const X = x => x0 + (x - xr[0]) / (xr[1] - xr[0]) * w, Y = y => y0 + h - (y - yr[0]) / (yr[1] - yr[0]) * h;
  const iX = px => xr[0] + (px - x0) / w * (xr[1] - xr[0]), iY = py => yr[0] + (y0 + h - py) / h * (yr[1] - yr[0]);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  const sx = o.xs || niceStep(xr[1] - xr[0]), sy = o.ys || niceStep(yr[1] - yr[0]);
  ctx.strokeStyle = GRID; ctx.lineWidth = 1;
  for (let x = Math.ceil(xr[0] / sx) * sx; x <= xr[1] + 1e-9; x += sx) { ctx.beginPath(); ctx.moveTo(X(x), y0); ctx.lineTo(X(x), y0 + h); ctx.stroke(); }
  for (let y = Math.ceil(yr[0] / sy) * sy; y <= yr[1] + 1e-9; y += sy) { ctx.beginPath(); ctx.moveTo(x0, Y(y)); ctx.lineTo(x0 + w, Y(y)); ctx.stroke(); }
  ctx.strokeStyle = AX; ctx.lineWidth = 1.3;
  if (yr[0] <= 0 && yr[1] >= 0) { ctx.beginPath(); ctx.moveTo(x0, Y(0)); ctx.lineTo(x0 + w, Y(0)); ctx.stroke(); }
  if (xr[0] <= 0 && xr[1] >= 0) { ctx.beginPath(); ctx.moveTo(X(0), y0); ctx.lineTo(X(0), y0 + h); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = MUT; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  const ly = (yr[0] <= 0 && yr[1] >= 0) ? Math.min(Y(0) + 3, y0 + h - 14) : y0 + h + 2;
  if (!o.noTicks) {
    for (let x = Math.ceil(xr[0] / sx) * sx; x <= xr[1] + 1e-9; x += sx) if (Math.abs(x) > 1e-9) ctx.fillText(fm(x, 2), X(x), ly);
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    const lx = (xr[0] <= 0 && xr[1] >= 0) ? Math.max(X(0) - 4, x0 + 22) : x0 - 3;
    for (let y = Math.ceil(yr[0] / sy) * sy; y <= yr[1] + 1e-9; y += sy) if (Math.abs(y) > 1e-9) ctx.fillText(fm(y, 2), lx, Y(y));
  }
  if (o.xl) { ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillStyle = MUT; ctx.fillText(o.xl, x0 + w - 2, ((yr[0] <= 0 && yr[1] >= 0) ? Y(0) : y0 + h) - 3); }
  if (o.yl) { ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = MUT; ctx.fillText(o.yl, ((xr[0] <= 0 && xr[1] >= 0) ? X(0) : x0) + 5, y0 + 2); }
  if (o.title) { ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = INK; ctx.font = 'bold 13px "Bookman Old Style", Georgia, serif'; ctx.fillText(o.title, x0 + 4, y0 + 4); ctx.font = '12px "Bookman Old Style", Georgia, serif'; }
  return { X, Y, iX, iY, box, clip: () => { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); } };
}
function curve(ctx, F, fn, a, b, color, o = {}) {
  const n = o.n || 600; ctx.save(); F.clip(); ctx.strokeStyle = color; ctx.lineWidth = o.w || 2.2; if (o.dash) ctx.setLineDash([6, 5]); ctx.globalAlpha = o.alpha || 1;
  ctx.beginPath(); let pen = false, prev = null;
  for (let i = 0; i <= n; i++) {
    const t = a + (b - a) * i / n, v = fn(t);
    if (!isFinite(v)) { pen = false; continue; }
    const px = F.X(t), py = F.Y(v);
    if (pen && prev !== null && o.jump && Math.abs(v - prev) > o.jump) { ctx.lineTo(px, F.Y(prev)); ctx.moveTo(px, py); }
    pen ? ctx.lineTo(px, py) : ctx.moveTo(px, py); pen = true; prev = v;
  }
  ctx.stroke(); ctx.restore();
}
function stems(ctx, F, pts, color, o = {}) {
  ctx.save(); F.clip(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = o.w || 2; ctx.globalAlpha = o.alpha || 1;
  for (const [n, v] of pts) { if (!isFinite(v)) continue; ctx.beginPath(); ctx.moveTo(F.X(n), F.Y(0)); ctx.lineTo(F.X(n), F.Y(v)); ctx.stroke(); ctx.beginPath(); ctx.arc(F.X(n), F.Y(v), o.r || 4, 0, 7); o.hollow ? ctx.stroke() : ctx.fill(); }
  ctx.restore();
}
function dot(ctx, x, y, r, color, ring) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = color; ctx.fill(); if (ring) { ctx.lineWidth = 2; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r + 3, 0, 7); ctx.strokeStyle = color; ctx.globalAlpha = .45; ctx.stroke(); ctx.globalAlpha = 1; } }
function cross(ctx, x, y, s, color) { ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); }
function arrow(ctx, x1, y1, x2, y2, color, w = 2.4) {
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.min(11, Math.hypot(x2 - x1, y2 - y1) * .5); if (L < 2) return;
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - L * Math.cos(a - .38), y2 - L * Math.sin(a - .38)); ctx.lineTo(x2 - L * Math.cos(a + .38), y2 - L * Math.sin(a + .38)); ctx.closePath(); ctx.fill();
}
function label(ctx, s, x, y, color, align = 'left', base = 'bottom', bold) { ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base; if (bold) ctx.font = 'bold 13px "Bookman Old Style", Georgia, serif'; ctx.fillText(s, x, y); ctx.font = '12px "Bookman Old Style", Georgia, serif'; }
function dragger(canvas, getHandles, onMove) {
  let cur = null;
  const pos = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const down = e => { const [x, y] = pos(e); let best = null, bd = 28; for (const h of getHandles()) { const d = Math.hypot(h.x - x, h.y - y); if (d < bd) { bd = d; best = h; } } if (!best) { const any = getHandles().find(h => h.any); if (any) best = any; } if (best) { cur = best; canvas.setPointerCapture(e.pointerId); cur.set(x, y); onMove(); e.preventDefault(); } };
  const move = e => { const [x, y] = pos(e); if (cur) { cur.set(x, y); onMove(); } else canvas.style.cursor = getHandles().some(h => Math.hypot(h.x - x, h.y - y) < 28) ? 'grab' : 'crosshair'; };
  const up = () => { cur = null; };
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
}
/* controls */
const slider = (id, lab, min, max, step, val, unit = '') => `<div class="ctl"><label for="${id}">${lab}</label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><output id="${id}o">${val}${unit}</output></div>`;
const seg = (id, opts, on) => `<div class="seg" id="${id}" role="group">${opts.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === on ? 'on' : ''}" aria-pressed="${v === on}">${t}</button>`).join('')}</div>`;
function wireSeg(root, id, cb) { const el = $('#' + id, root); el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); cb(b.dataset.v); }); }
function wireSl(root, id, cb, fmt) { const el = $('#' + id, root), o = $('#' + id + 'o', root); const f = () => { o.textContent = fmt ? fmt(+el.value) : el.value; cb(+el.value); }; el.addEventListener('input', f); return { el, set: v => { el.value = v; o.textContent = fmt ? fmt(+v) : v; } }; }
const setSl = (root, id, v, fmt) => { const el = $('#' + id, root); el.value = v; $('#' + id + 'o', root).textContent = fmt ? fmt(+v) : v; };

/* complex arithmetic (for the Heaviside calculator) */
const cx = (r, i = 0) => ({ r, i });
const cadd = (a, b) => cx(a.r + b.r, a.i + b.i), csub = (a, b) => cx(a.r - b.r, a.i - b.i), cmul = (a, b) => cx(a.r * b.r - a.i * b.i, a.r * b.i + a.i * b.r);
const cdiv = (a, b) => { const d = b.r * b.r + b.i * b.i; return cx((a.r * b.r + a.i * b.i) / d, (a.i * b.r - a.r * b.i) / d); };
const cexp = a => cx(Math.exp(a.r) * Math.cos(a.i), Math.exp(a.r) * Math.sin(a.i)), cabs = a => Math.hypot(a.r, a.i), carg = a => Math.atan2(a.i, a.r);
const cpow = (a, n) => { let r = cx(1); for (let k = 0; k < n; k++) r = cmul(r, a); return r; };

/* ================= stats helpers ================= */
const erf = x => { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); };
const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
const invPhi = p => { if (p <= 0) return -Infinity; if (p >= 1) return Infinity; const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155211079], c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416], pl = 0.02425; let q, r; if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); } if (p > 1 - pl) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); } q = p - 0.5; r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); };
const lfact = n => { let s = 0; for (let i = 2; i <= n; i++) s += Math.log(i); return s; };
const binomP = (k, n, p) => k < 0 || k > n ? 0 : Math.exp(lfact(n) - lfact(k) - lfact(n - k) + (k ? k * Math.log(p) : 0) + (n - k ? (n - k) * Math.log(1 - p) : 0));
const poisP = (k, l) => k < 0 ? 0 : Math.exp(-l + k * Math.log(l) - lfact(k));
const geoP = (k, p) => k < 1 ? 0 : Math.pow(1 - p, k - 1) * p;
const randN = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const nums = (id, lab, val, step, min) => `<label class="nl">${lab}<input class="inp" type="number" id="${id}" value="${val}" step="${step || 'any'}"${min != null ? ' min="' + min + '"' : ''}></label>`;
const gv = (root, id) => { const v = parseFloat($('#' + id, root).value); return isFinite(v) ? v : NaN; };
const onIn = (root, ids, cb) => ids.forEach(id => $('#' + id, root).addEventListener('input', cb));
const f4 = x => isFinite(x) ? (+x).toFixed(4) : '—', f2 = x => isFinite(x) ? (+x).toFixed(2) : '—';
const quart = (s, q) => { const n = s.length, pos = q * (n + 1); if (pos <= 1) return s[0]; if (pos >= n) return s[n - 1]; const i = Math.floor(pos), fr = pos - i; return s[i - 1] + fr * (s[i] - s[i - 1]); };

/* ================= the simulations ================= */
const DEFS = [];
const def = (id, name, build) => DEFS.push({ id, name, build });

/* ---------- 1. Data lab ---------- */
def('desc', 'Data lab', root => {
  const presets = [['Dec 2025 grades', '10 15 17 23 25 32 34 36 41 41 43 48 52 52 54 55 57 60 60 61 62 63 64 64 65 67 67 69 70 71 72 74 74 74 75 76 76 77 78 78 79 79 80 80 80 81 81 82 82 83 84 84 85 85 88 89 90 92 95 98', 10, 10], ['Apr 2024 paint', '3.4 2.5 4.8 2.9 3.6 2.8 3.3 5.6 3.7 2.8 4.4 4.0 5.2 3.0 4.8', 0.5, 2.5], ['Summer 2022 scores', '25 35 28 17 23 19 20 11 43 4 24 27 20 33 35 16 28 22 36 23', 5, 0], ['Apr 2023 masses', '70 38 54 47 68 51 34 45 65 82 67 22 73 56 74 35 85 52 41 38 62 57 75 53 44 60 68 59 50 28 38 40 64 45 77 52 53 47 56 72 51 80 54 61 69 52 35 79 68 57 32 51 33 42 73 26 84 40 56 74 55 45 67 61 58 49 37 60 76 52 61 34 55 82 36 78 50 48 62 60 53 65 74 41 62 45 21 76 35 59 65 88 35 48 63 70 46 55 43 36', 10, 20], ['Mock 3 output', '12 15 17 18 18 20 21 22 22 22 25 27 30 31 35 48', 5, 10]];
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="dc"></canvas><div class="cap">Top: histogram (or ogive). Bottom: boxplot with the 1.5 × IQR fences (dashed) and outliers as rings.</div></div><div class="panel"><h4>Your data</h4>
  <textarea class="inp" id="dIn" rows="4" style="resize:vertical">${presets[0][1]}</textarea>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">${presets.map((p, i) => `<button class="btn sm" data-pre="${i}">${p[0]}</button>`).join('')}</div>
  <div class="nums">${nums('dW', 'Class width', 10, 'any', 0)}${nums('dS', 'First class starts at', 10, 'any')}</div>
  <div style="margin-top:8px">${seg('dView', [['hist', 'Histogram'], ['ogive', 'Ogive']], 'hist')}</div>
  <div class="readout" id="dOut" aria-live="polite"></div></div></div><div class="simtext"><div class="panel" id="dTab"></div></div>`;
  const cv = $('#dc', root); let view = 'hist', data = [], st = {};
  const compute = () => {
    data = ($('#dIn', root).value.match(/-?\d*\.?\d+/g) || []).map(Number).filter(isFinite);
    const s = data.slice().sort((a, b) => a - b), n = s.length;
    if (n < 2) { st = null; $('#dOut', root).innerHTML = '<span class="warnchip">Enter at least two numbers.</span>'; $('#dTab', root).innerHTML = ''; draw(); return; }
    const Sx = s.reduce((a, b) => a + b, 0), Sxx = s.reduce((a, b) => a + b * b, 0), m = Sx / n, v = (Sxx - Sx * Sx / n) / (n - 1);
    const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, q1 = quart(s, 0.25), q3 = quart(s, 0.75), iqr = q3 - q1, lo = q1 - 1.5 * iqr, hi = q3 + 1.5 * iqr;
    const out = s.filter(x => x < lo || x > hi), inside = s.filter(x => x >= lo && x <= hi);
    let w = gv(root, 'dW'), a = gv(root, 'dS'); if (!(w > 0)) w = (s[n - 1] - s[0]) / 6 || 1; if (!isFinite(a) || a > s[0]) a = Math.floor(s[0] / w) * w;
    const isInt = s.every(x => Number.isInteger(x)), gap = isInt ? 0.5 : 0;
    const classes = []; for (let L = a; L <= s[n - 1]; L += w) { const U = L + w; const f = s.filter(x => x >= L && x < U - (isInt ? 0.5 : 0) + (isInt ? 0.5 : 0) - 1e-9 + (isInt ? 0 : 0)).length; classes.push({ L, U, f }); if (classes.length > 60) break; }
    let cum = 0; classes.forEach(c => { cum += c.f; c.cf = cum; });
    st = { s, n, Sx, Sxx, m, v, med, q1, q3, iqr, lo, hi, out, minIn: inside[0], maxIn: inside[inside.length - 1], classes, w, isInt, gap };
    const skew = m > med + 0.05 * Math.sqrt(v) ? 'right (positive) skew: mean > median' : m < med - 0.05 * Math.sqrt(v) ? 'left (negative) skew: mean < median' : 'roughly symmetric: mean ≈ median';
    $('#dOut', root).innerHTML = `n = <span class="v">${n}</span>, Σx = <span class="v">${+Sx.toFixed(4)}</span>, Σx² = <span class="v">${+Sxx.toFixed(4)}</span><br>Mean x̄ = <span class="v">${f4(m)}</span>, s² = <span class="v">${f4(v)}</span>, s = <span class="v">${f4(Math.sqrt(v))}</span><br>Median <span class="v">${+med.toFixed(4)}</span>, Q₁ <span class="v">${+q1.toFixed(4)}</span>, Q₃ <span class="v">${+q3.toFixed(4)}</span> ((n+1) positions), IQR <span class="v">${+iqr.toFixed(4)}</span><br>Fences: <span class="v">${+lo.toFixed(3)}</span> and <span class="v">${+hi.toFixed(3)}</span> · outliers: <span class="v">${out.length ? out.join(', ') : 'none'}</span><br>Shape: ${skew}`;
    $('#dTab', root).innerHTML = `<h4 style="margin:0 0 6px;color:var(--cy)">Frequency table</h4><div class="scroll"><table><thead><tr><th>Class</th><th>Boundaries</th><th>f</th><th>Cum. f</th><th>Midpoint</th><th>Density f/w</th></tr></thead><tbody>${classes.map(c => `<tr><td>${isInt ? c.L + '–' + (c.U - 1) : '[' + +c.L.toFixed(3) + ', ' + +c.U.toFixed(3) + ')'}</td><td>${isInt ? (c.L - 0.5) + '–' + (c.U - 0.5) : +c.L.toFixed(3) + '–' + +c.U.toFixed(3)}</td><td>${c.f}</td><td>${c.cf}</td><td>${isInt ? +((c.L + c.U - 1) / 2).toFixed(3) : +((c.L + c.U) / 2).toFixed(3)}</td><td>${+(c.f / w).toFixed(4)}</td></tr>`).join('')}</tbody></table></div><p style="font-size:14px;color:var(--mut)">Integer data use classes like 10–19 with boundaries 9.5–19.5. Total ${n} ✓.</p>`;
    draw();
  };
  const fit = canvasFit(cv, .68, (ctx, W, H) => {
    if (!st) return; const { s, classes, isInt } = st;
    const x0 = Math.min(classes[0].L - (isInt ? 0.5 : 0), s[0]) - st.w * 0.3, x1 = Math.max(classes[classes.length - 1].U - (isInt ? 0.5 : 0), s[s.length - 1]) + st.w * 0.3, h1 = H * 0.66;
    if (view === 'hist') {
      const fm2 = Math.max(...classes.map(c => c.f)) * 1.15;
      const F = frame(ctx, [40, 8, W - 50, h1 - 14], [x0, x1], [0, fm2], { xl: 'value', yl: 'frequency' });
      ctx.save(); F.clip(); classes.forEach(c => { const a = c.L - (isInt ? 0.5 : 0), b = c.U - (isInt ? 0.5 : 0); ctx.fillStyle = 'rgba(255,138,31,.3)'; ctx.strokeStyle = OR; ctx.lineWidth = 1.5; ctx.fillRect(F.X(a), F.Y(c.f), F.X(b) - F.X(a), F.Y(0) - F.Y(c.f)); ctx.strokeRect(F.X(a), F.Y(c.f), F.X(b) - F.X(a), F.Y(0) - F.Y(c.f)); }); ctx.restore();
      ctx.strokeStyle = CY; ctx.setLineDash([5, 4]); [['mean', st.m], ['median', st.med]].forEach(([l, v], i) => { ctx.beginPath(); ctx.moveTo(F.X(v), F.Y(0)); ctx.lineTo(F.X(v), F.Y(fm2)); ctx.stroke(); label(ctx, l, F.X(v) + 3, F.Y(fm2) + 12 + i * 14, CY, 'left', 'top'); }); ctx.setLineDash([]);
    } else {
      const F = frame(ctx, [40, 8, W - 50, h1 - 14], [x0, x1], [0, st.n * 1.08], { xl: 'upper boundary', yl: 'cum. freq.' });
      const pts = [[classes[0].L - (isInt ? 0.5 : 0), 0]].concat(classes.map(c => [c.U - (isInt ? 0.5 : 0), c.cf]));
      ctx.strokeStyle = OR; ctx.lineWidth = 2.4; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(F.X(p[0]), F.Y(p[1])) : ctx.moveTo(F.X(p[0]), F.Y(p[1]))); ctx.stroke(); pts.forEach(p => dot(ctx, F.X(p[0]), F.Y(p[1]), 3.5, OR));
      [[0.25, 'Q₁'], [0.5, 'median'], [0.75, 'Q₃']].forEach(([fr, l]) => { const y = fr * st.n; let i = 1; while (i < pts.length - 1 && pts[i][1] < y) i++; const [xa, ya] = pts[i - 1], [xb, yb] = pts[i], x = yb === ya ? xa : xa + (y - ya) / (yb - ya) * (xb - xa); ctx.strokeStyle = CY; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(F.X(x0), F.Y(y)); ctx.lineTo(F.X(x), F.Y(y)); ctx.lineTo(F.X(x), F.Y(0)); ctx.stroke(); ctx.setLineDash([]); label(ctx, l + ' ≈ ' + (+x.toFixed(2)), F.X(x) + 4, F.Y(y) - 4, CY); });
    }
    const G = frame(ctx, [40, h1 + 4, W - 50, H - h1 - 12], [x0, x1], [0, 1], { noTicks: true });
    const yc = 0.5, Y = G.Y, X = G.X; ctx.strokeStyle = CY; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(X(st.minIn), Y(yc)); ctx.lineTo(X(st.q1), Y(yc)); ctx.moveTo(X(st.q3), Y(yc)); ctx.lineTo(X(st.maxIn), Y(yc)); ctx.stroke();
    ctx.fillStyle = 'rgba(196,167,255,.18)'; ctx.fillRect(X(st.q1), Y(0.8), X(st.q3) - X(st.q1), Y(0.2) - Y(0.8)); ctx.strokeRect(X(st.q1), Y(0.8), X(st.q3) - X(st.q1), Y(0.2) - Y(0.8));
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(X(st.med), Y(0.8)); ctx.lineTo(X(st.med), Y(0.2)); ctx.stroke();
    ctx.strokeStyle = CY; ctx.lineWidth = 2; [st.minIn, st.maxIn].forEach(v => { ctx.beginPath(); ctx.moveTo(X(v), Y(0.65)); ctx.lineTo(X(v), Y(0.35)); ctx.stroke(); });
    st.out.forEach(v => { ctx.beginPath(); ctx.arc(X(v), Y(yc), 5, 0, 7); ctx.strokeStyle = BAD; ctx.stroke(); });
    ctx.strokeStyle = 'rgba(255,123,107,.5)'; ctx.setLineDash([3, 4]); [st.lo, st.hi].forEach(v => { if (v > x0 && v < x1) { ctx.beginPath(); ctx.moveTo(X(v), Y(0.95)); ctx.lineTo(X(v), Y(0.05)); ctx.stroke(); } }); ctx.setLineDash([]);
    ctx.fillStyle = MUT; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; const step = niceStep(x1 - x0); for (let t = Math.ceil(x0 / step) * step; t <= x1; t += step) ctx.fillText(fm(t, 2), X(t), Y(0) - 2);
  });
  const draw = () => fit();
  let tm; const deb = () => { clearTimeout(tm); tm = setTimeout(compute, 200); };
  $('#dIn', root).addEventListener('input', deb); onIn(root, ['dW', 'dS'], deb);
  wireSeg(root, 'dView', v => { view = v; draw(); });
  root.querySelectorAll('[data-pre]').forEach(b => b.onclick = () => { const p = presets[+b.dataset.pre]; $('#dIn', root).value = p[1]; $('#dW', root).value = p[2]; $('#dS', root).value = p[3]; compute(); });
  compute();
  return { fit: draw, stop: () => clearTimeout(tm) };
});

/* ---------- 2. Venn diagram ---------- */
def('venn', 'Venn diagram', root => {
  const presets = [['Summer 2023 defects', [31, 37, 42, 11, 13, 10, 6, 1000], ['A', 'B', 'C']], ['Mock 3 subjects', [45, 40, 35, 15, 12, 10, 5, 100], ['Maths', 'Physics', 'Chem']], ['Apr 2024 dice', [6, 6, 10, 1, 2, 1, 0, 36], ['A', 'B', 'C']]];
  const ids = ['vA', 'vB', 'vC', 'vAB', 'vBC', 'vAC', 'vABC', 'vT'];
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="vc"></canvas><div class="cap">Click a region to select it (shift-click to add more). The panel shows its probability.</div></div><div class="panel"><h4>Totals from the question</h4>
  <div class="nums">${nums('vA', 'n(A)', 31, 1, 0)}${nums('vB', 'n(B)', 37, 1, 0)}${nums('vC', 'n(C)', 42, 1, 0)}${nums('vAB', 'n(A∩B)', 11, 1, 0)}${nums('vBC', 'n(B∩C)', 13, 1, 0)}${nums('vAC', 'n(A∩C)', 10, 1, 0)}${nums('vABC', 'n(A∩B∩C)', 6, 1, 0)}${nums('vT', 'Total', 1000, 1, 0)}</div>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">${presets.map((p, i) => `<button class="btn sm" data-pre="${i}">${p[0]}</button>`).join('')}</div>
  <div style="display:flex;flex-wrap:wrap;gap:6px">${[['none', 'None'], ['one', 'Exactly one'], ['two+', 'At least two'], ['union', 'A ∪ B ∪ C'], ['clear', 'Clear']].map(([k, t]) => `<button class="btn sm cy" data-q="${k}">${t}</button>`).join('')}</div>
  <div class="readout" id="vOut" aria-live="polite"></div></div></div><div class="simtext"><div class="note tip"><b>Fill from the centre out.</b> Centre = all three. Each "exactly two" region = pair total − centre. Each "only one" region = single total − its three inner pieces. Outside = total − everything inside. The simulator does exactly this.</div></div>`;
  const cv = $('#vc', root); let names = ['A', 'B', 'C'], R = {}, sel = new Set(), geom = null;
  const regions = ['a', 'b', 'c', 'ab', 'bc', 'ac', 'abc', 'o'];
  const rname = { a: 'A only', b: 'B only', c: 'C only', ab: 'A∩B only', bc: 'B∩C only', ac: 'A∩C only', abc: 'A∩B∩C', o: 'outside all' };
  const compute = () => {
    const [A, B, C, AB, BC, AC, ABC, T] = ids.map(i => gv(root, i));
    R = { abc: ABC, ab: AB - ABC, bc: BC - ABC, ac: AC - ABC }; R.a = A - R.ab - R.ac - ABC; R.b = B - R.ab - R.bc - ABC; R.c = C - R.ac - R.bc - ABC; R.o = T - (R.a + R.b + R.c + R.ab + R.bc + R.ac + ABC); R.T = T;
    report(); draw();
  };
  const report = () => {
    const bad = regions.filter(k => !(R[k] >= 0));
    const tot = [...sel].reduce((s, k) => s + R[k], 0);
    $('#vOut', root).innerHTML = (bad.length ? `<span class="warnchip">Inconsistent totals: ${bad.map(k => rname[k]).join(', ')} would be negative.</span><br>` : '') + regions.map(k => `${rname[k].replace('A', names[0]).replace('B', names[1]).replace('C', names[2])}: <span class="v">${R[k]}</span>`).join(' · ') + (sel.size ? `<br><b>Selected</b> (${[...sel].map(k => rname[k]).join(' + ')}): ${tot} / ${R.T} = <span class="v">${f4(tot / R.T)}</span>` : '<br>Select regions to see a probability.');
  };
  const fit = canvasFit(cv, .7, (ctx, W, H) => {
    const r = Math.min(W, H) * 0.25, cx = W / 2, cy = H / 2 + 6, d = r * 0.62;
    const C3 = [[cx - d * 0.87, cy - d * 0.5], [cx + d * 0.87, cy - d * 0.5], [cx, cy + d]];
    geom = { C3, r, W, H };
    ctx.strokeStyle = '#3a3346'; ctx.lineWidth = 1.5; ctx.strokeRect(8, 8, W - 16, H - 16); label(ctx, 'S (total ' + R.T + ')', 16, 14, MUT, 'left', 'top');
    // shade selected regions by pixel test
    if (sel.size) { for (let y = 10; y < H - 10; y += 2) for (let x = 10; x < W - 10; x += 2) { if (sel.has(regionAt(x, y))) { ctx.fillStyle = 'rgba(255,138,31,.35)'; ctx.fillRect(x, y, 2, 2); } } }
    const cols = [OR, CY, OK]; C3.forEach(([x, y], i) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.strokeStyle = cols[i]; ctx.lineWidth = 2.4; ctx.stroke(); });
    label(ctx, names[0], C3[0][0] - r * 0.7, C3[0][1] - r * 0.8, OR, 'center', 'bottom', true); label(ctx, names[1], C3[1][0] + r * 0.7, C3[1][1] - r * 0.8, CY, 'center', 'bottom', true); label(ctx, names[2], C3[2][0], C3[2][1] + r * 1.12, OK, 'center', 'top', true);
    const pos = { a: [C3[0][0] - r * 0.45, C3[0][1] - r * 0.15], b: [C3[1][0] + r * 0.45, C3[1][1] - r * 0.15], c: [C3[2][0], C3[2][1] + r * 0.5], ab: [cx, C3[0][1] - r * 0.35], ac: [cx - r * 0.55, cy + r * 0.3], bc: [cx + r * 0.55, cy + r * 0.3], abc: [cx, cy - r * 0.05], o: [W - 60, H - 30] };
    ctx.font = 'bold 15px "Bookman Old Style", Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    regions.forEach(k => { ctx.fillStyle = R[k] < 0 ? BAD : '#fff'; ctx.fillText(String(R[k]), pos[k][0], pos[k][1]); }); ctx.font = '12px "Bookman Old Style", Georgia, serif';
  });
  const regionAt = (x, y) => { if (!geom) return null; const { C3, r } = geom; const ins = C3.map(([a, b]) => Math.hypot(x - a, y - b) < r); const k = (ins[0] ? 'a' : '') + (ins[1] ? 'b' : '') + (ins[2] ? 'c' : ''); return ({ '': 'o', a: 'a', b: 'b', c: 'c', ab: 'ab', bc: 'bc', ac: 'ac', abc: 'abc' })[k]; };
  const draw = () => fit();
  cv.addEventListener('click', e => { const rc = cv.getBoundingClientRect(), k = regionAt(e.clientX - rc.left, e.clientY - rc.top); if (!k) return; if (!e.shiftKey && !e.ctrlKey && !e.metaKey) { if (sel.size === 1 && sel.has(k)) sel.clear(); else { sel.clear(); sel.add(k); } } else sel.has(k) ? sel.delete(k) : sel.add(k); report(); draw(); });
  root.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const k = b.dataset.q; sel = new Set(k === 'none' ? ['o'] : k === 'one' ? ['a', 'b', 'c'] : k === 'two+' ? ['ab', 'bc', 'ac', 'abc'] : k === 'union' ? ['a', 'b', 'c', 'ab', 'bc', 'ac', 'abc'] : []); report(); draw(); });
  root.querySelectorAll('[data-pre]').forEach(b => b.onclick = () => { const p = presets[+b.dataset.pre]; ids.forEach((id, i) => $('#' + id, root).value = p[1][i]); names = p[2]; sel.clear(); compute(); });
  onIn(root, ids, compute); compute();
  return { fit: draw };
});

/* ---------- 3. Probability tree and Bayes ---------- */
def('tree', 'Probability tree & Bayes', root => {
  const presets = [['Machines A/B/C', ['A', 'B', 'C'], [0.5, 0.3, 0.2], [0.02, 0.03, 0.04], 'defective'], ['Rare disease', ['Disease', 'Healthy'], [0.0001, 0.9999], [0.98, 0.01], 'positive'], ['Election 2024', ['Conservative', 'Liberal', 'Independent'], [0.4, 0.5, 0.1], [0.55, 0.8, 0.4], 'voted'], ['In-sem: 4% disease', ['Disease', 'Healthy'], [0.04, 0.96], [0.95, 0.05], 'positive'], ['Two sensors', ['A fails', 'A works'], [0.2, 0.8], [1, 0.1], 'system fails']];
  let cur = presets[0];
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="tc"></canvas><canvas id="tb" style="margin-top:8px"></canvas><div class="cap">Top: the tree, with each branch product. Bottom: prior P(Bᵢ) (orange) against posterior P(Bᵢ | event) (lilac).</div></div><div class="panel"><h4>Two-stage tree</h4>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">${presets.map((p, i) => `<button class="btn sm" data-pre="${i}">${p[0]}</button>`).join('')}</div>
  <div id="tIn"></div><div class="readout" id="tOut" aria-live="polite"></div></div></div>
  <div class="simtext"><div class="note tip"><b>Multiply along, add across.</b> $P(D)=\\sum_iP(B_i)P(D|B_i)$ (total probability). Bayes: $P(B_j|D)$ is branch $j$'s product divided by $P(D)$. Try the rare disease: even a 98% accurate test gives under 1% chance of disease after one positive, because the healthy group is so large.</div></div>`;
  const cv = $('#tc', root), cb = $('#tb', root); let pri = [], cond = [];
  const build = () => {
    $('#tIn', root).innerHTML = `<div class="nums">${cur[1].map((nm, i) => nums('tp' + i, `P(${nm})`, cur[2][i], 'any', 0) + nums('tc' + i, `P(${cur[4]} | ${nm})`, cur[3][i], 'any', 0)).join('')}</div>`;
    onIn(root, cur[1].flatMap((_, i) => ['tp' + i, 'tc' + i]), compute); compute();
  };
  const compute = () => {
    pri = cur[1].map((_, i) => gv(root, 'tp' + i)); cond = cur[1].map((_, i) => gv(root, 'tc' + i));
    const prod = pri.map((p, i) => p * cond[i]), tot = prod.reduce((a, b) => a + b, 0), ps = pri.reduce((a, b) => a + b, 0);
    $('#tOut', root).innerHTML = (Math.abs(ps - 1) > 1e-9 ? `<span class="warnchip">First-stage probabilities add to ${+ps.toFixed(4)}, not 1</span><br>` : '') + `P(${cur[4]}) = ${prod.map(f4).join(' + ')} = <span class="v">${f4(tot)}</span><br>` + cur[1].map((nm, i) => `P(${nm} | ${cur[4]}) = ${f4(prod[i])} / ${f4(tot)} = <span class="v">${f4(prod[i] / tot)}</span>`).join('<br>');
    draw();
  };
  const fit = canvasFit(cv, .5, (ctx, W, H) => {
    const k = pri.length, x0 = 30, x1 = W * 0.36, x2 = W * 0.72, rowH = (H - 20) / (2 * k);
    pri.forEach((p, i) => {
      const ym = 10 + rowH * (2 * i + 1); ctx.strokeStyle = OR; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, H / 2); ctx.lineTo(x1 - 10, ym); ctx.stroke();
      label(ctx, f4(p).replace(/0+$/, '').replace(/\.$/, ''), (x0 + x1) / 2 - 6, (H / 2 + ym) / 2 - 4, CYD, 'center');
      label(ctx, cur[1][i], x1 - 4, ym + 5, INK, 'left', 'middle', true);
      [[cond[i], cur[4], true], [1 - cond[i], 'not', false]].forEach(([c, nm, hit], j) => { const y = ym + (j ? 1 : -1) * rowH * 0.45; ctx.strokeStyle = hit ? CY : '#4a4258'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x1 + ctx.measureText(cur[1][i]).width + 14, ym); ctx.lineTo(x2 - 8, y); ctx.stroke(); label(ctx, (+c.toFixed(4)).toString(), (x1 + x2) / 2 + 30, (ym + y) / 2 - 3, CYD, 'center'); label(ctx, hit ? nm : 'not ' + cur[4], x2, y + 4, hit ? INK : MUT, 'left', 'middle'); if (hit) label(ctx, '→ ' + f4(p * c), x2 + Math.min(150, ctx.measureText(nm).width + 18), y + 4, OR, 'left', 'middle', true); });
    });
  });
  const fitB = canvasFit(cb, .3, (ctx, W, H) => {
    const prod = pri.map((p, i) => p * cond[i]), tot = prod.reduce((a, b) => a + b, 0), post = prod.map(x => x / tot), k = pri.length;
    const F = frame(ctx, [36, 8, W - 46, H - 30], [0, k], [0, 1], { noTicks: true, ys: 0.25 });
    ctx.fillStyle = MUT; ctx.textAlign = 'right'; [0, 0.5, 1].forEach(v => ctx.fillText(v, 30, F.Y(v) + 4));
    pri.forEach((p, i) => { const bw = (F.X(1) - F.X(0)) * 0.3; ctx.fillStyle = 'rgba(255,138,31,.7)'; ctx.fillRect(F.X(i + 0.5) - bw - 2, F.Y(p), bw, F.Y(0) - F.Y(p)); ctx.fillStyle = 'rgba(196,167,255,.85)'; ctx.fillRect(F.X(i + 0.5) + 2, F.Y(post[i]), bw, F.Y(0) - F.Y(post[i])); label(ctx, cur[1][i], F.X(i + 0.5), H - 4, INK, 'center', 'bottom'); });
  });
  const draw = () => { fit(); fitB(); };
  root.querySelectorAll('[data-pre]').forEach(b => b.onclick = () => { cur = presets[+b.dataset.pre]; build(); });
  build();
  return { fit: draw };
});

/* ---------- 4. Counting ---------- */
def('count', 'Counting calculator', root => {
  root.innerHTML = `<div class="sim"><div class="scope" style="padding:18px"><div id="kOut" style="font-size:17px;line-height:1.9"></div><div class="cap">Exact values (BigInt), so large factorials are not rounded.</div></div><div class="panel"><h4>n objects, choose r</h4>
  <div class="nums">${nums('kN', 'n', 10, 1, 0)}${nums('kR', 'r', 3, 1, 0)}</div>
  <h4 style="margin-top:14px">Arrangements of a word</h4><input class="inp" id="kW" value="STATISTICS" autocomplete="off" spellcheck="false">
  <div class="readout" id="kWo"></div>
  <h4 style="margin-top:14px">Arrangements in a line with a block</h4><div class="nums">${nums('kL', 'people in line', 7, 1, 1)}${nums('kG', 'who must sit together', 2, 1, 1)}</div><div class="readout" id="kLo"></div></div></div>
  <div class="simtext"><div class="note tip"><b>Order test:</b> if swapping two chosen items gives a different outcome, it is a permutation; otherwise a combination. $^nP_r=r!\\binom nr$, which is why the permutation is always the bigger number.</div></div>`;
  const F = n => { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; };
  const big = x => { const s = x.toString(); return s.length > 18 ? s.slice(0, 6) + '… (' + s.length + ' digits)' : s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  const upd = () => {
    const n = Math.round(gv(root, 'kN')), r = Math.round(gv(root, 'kR'));
    if (!(n >= 0) || !(r >= 0) || n > 400) { $('#kOut', root).innerHTML = '<span class="warnchip">Use whole numbers 0 ≤ r ≤ n ≤ 400</span>'; return; }
    const ok = r <= n, P = ok ? F(n) / F(n - r) : 0n, Cc = ok ? P / F(r) : 0n;
    $('#kOut', root).innerHTML = `<b style="color:var(--ver)">n = ${n}, r = ${r}</b><br>n! = <span class="v">${big(F(n))}</span><br>Order matters, no repeats: <sup>n</sup>P<sub>r</sub> = n!/(n−r)! = <span class="v">${ok ? big(P) : 'r > n'}</span><br>Order doesn't matter: <sup>n</sup>C<sub>r</sub> = n!/(r!(n−r)!) = <span class="v">${ok ? big(Cc) : 'r > n'}</span><br>Repeats allowed (each position any of n): n<sup>r</sup> = <span class="v">${big(BigInt(n) ** BigInt(r))}</span><br>Round table of n: (n−1)! = <span class="v">${n ? big(F(n - 1)) : '—'}</span><br>Check: <sup>n</sup>P<sub>r</sub> = r! × <sup>n</sup>C<sub>r</sub> = ${big(F(r))} × ${ok ? big(Cc) : '—'}`;
    const w = ($('#kW', root).value || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), cnt = {}; for (const ch of w) cnt[ch] = (cnt[ch] || 0) + 1; const reps = Object.entries(cnt).filter(([, v]) => v > 1);
    let den = 1n; reps.forEach(([, v]) => den *= F(v));
    $('#kWo', root).innerHTML = w ? `${w.length} letters; repeats: ${reps.length ? reps.map(([k, v]) => k + '×' + v).join(', ') : 'none'}<br>${w.length}!${reps.map(([, v]) => ' / ' + v + '!').join('')} = <span class="v">${big(F(w.length) / den)}</span>` : '';
    const L = Math.round(gv(root, 'kL')), G = Math.round(gv(root, 'kG'));
    if (L >= 1 && G >= 1 && G <= L && L <= 200) { const tog = F(L - G + 1) * F(G); $('#kLo', root).innerHTML = `Together (glue into one block): (${L}−${G}+1)! × ${G}! = <span class="v">${big(tog)}</span><br>All arrangements: ${L}! = <span class="v">${big(F(L))}</span>` + (G === 2 ? `<br>Not adjacent: ${L}! − together = <span class="v">${big(F(L) - tog)}</span>` : ''); }
  };
  onIn(root, ['kN', 'kR', 'kW', 'kL', 'kG'], upd); upd();
  return { fit: () => { } };
});

/* ---------- 5. Discrete distribution explorer ---------- */
def('dist', 'Discrete distributions', root => {
  const st = { kind: 'bin', n: 20, p: 0.2, l: 4, a: 0, b: 3, approx: false };
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="xc"></canvas><div class="cap">Bars: P(X = x). Orange bars are inside the selected range a ≤ X ≤ b.</div></div><div class="panel"><h4>Distribution</h4>
  ${seg('xK', [['bin', 'Binomial'], ['poi', 'Poisson'], ['geo', 'Geometric']], 'bin')}
  <div id="xN">${slider('xn', 'n', 1, 100, 1, st.n)}</div><div id="xP">${slider('xp', 'p', 0.01, 0.99, 0.01, st.p)}</div><div id="xL" hidden>${slider('xl', 'λ', 0.1, 30, 0.1, st.l)}</div>
  ${slider('xa', 'a', 0, 100, 1, st.a)}${slider('xb', 'b', 0, 100, 1, st.b)}
  <label style="font-size:14px;display:flex;gap:6px;align-items:center;margin-top:6px"><input type="checkbox" id="xAp"> overlay normal approximation</label>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${[['bin', 75, 0.06, 4, 'Bin(75, 0.06)'], ['bin', 7, 0.15, 2, 'Ducks: Bin(7, 0.15)'], ['poi', 6, 0, 5, 'Po(6)'], ['geo', 0, 0.4, 1, 'Geo(0.4)']].map(([k, a, b, c, t], i) => `<button class="btn sm" data-x="${k},${a},${b},${c}">${t}</button>`).join('')}</div>
  <div class="readout" id="xOut" aria-live="polite"></div></div></div>
  <div class="simtext"><div class="note tip"><b>Which model?</b> Binomial: a fixed number of independent trials, count the successes. Poisson: random events at an average rate. Geometric: the trial of the first success, $P(X=x)=(1-p)^{x-1}p$. Watch the binomial become bell-shaped as $np$ and $n(1-p)$ pass 5.</div></div>`;
  const cv = $('#xc', root);
  const pmf = k => st.kind === 'bin' ? binomP(k, st.n, st.p) : st.kind === 'poi' ? poisP(k, st.l) : geoP(k, st.p);
  const range = () => st.kind === 'bin' ? [0, st.n] : st.kind === 'poi' ? [0, Math.max(10, Math.ceil(st.l + 5 * Math.sqrt(st.l)))] : [1, Math.max(8, Math.ceil(Math.log(0.002) / Math.log(1 - st.p)))];
  const mv = () => st.kind === 'bin' ? [st.n * st.p, st.n * st.p * (1 - st.p)] : st.kind === 'poi' ? [st.l, st.l] : [1 / st.p, (1 - st.p) / (st.p * st.p)];
  const fit = canvasFit(cv, .6, (ctx, W, H) => {
    const [lo, hi] = range(), ks = []; for (let k = lo; k <= hi; k++) ks.push(k); const ps = ks.map(pmf), mx = Math.max(...ps) * 1.15;
    const F = frame(ctx, [44, 8, W - 54, H - 28], [lo - 0.7, hi + 0.7], [0, mx], { xl: 'x' });
    const bw = Math.max(1, (F.X(1) - F.X(0)) * 0.7);
    ks.forEach((k, i) => { const inR = k >= st.a && k <= st.b; ctx.fillStyle = inR ? 'rgba(255,138,31,.85)' : 'rgba(196,167,255,.45)'; ctx.fillRect(F.X(k) - bw / 2, F.Y(ps[i]), bw, F.Y(0) - F.Y(ps[i])); });
    if (st.approx) { const [m, v] = mv(), s = Math.sqrt(v); curve(ctx, F, x => phi((x - m) / s) / s, lo - 0.7, hi + 0.7, '#fff', { w: 2 }); }
    const [m] = mv(); ctx.strokeStyle = CY; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(F.X(m), F.Y(0)); ctx.lineTo(F.X(m), F.Y(mx)); ctx.stroke(); ctx.setLineDash([]); label(ctx, 'mean', F.X(m) + 4, F.Y(mx) + 4, CY, 'left', 'top');
  });
  const upd = () => {
    const [lo, hi] = range(); let pr = 0; for (let k = Math.max(lo, st.a); k <= Math.min(hi, st.b); k++) pr += pmf(k);
    if (st.kind !== 'bin' && st.b >= hi) { pr = 0; for (let k = Math.max(lo, st.a); k <= st.b + 200; k++) pr += pmf(k); }
    const [m, v] = mv(); let mode = lo, best = -1; for (let k = lo; k <= hi; k++) { const q = pmf(k); if (q > best + 1e-12) { best = q; mode = k; } }
    const name = st.kind === 'bin' ? `Bin(${st.n}, ${st.p})` : st.kind === 'poi' ? `Po(${st.l})` : `Geo(${st.p})`;
    let html = `<b>${name}</b><br>P(${st.a} ≤ X ≤ ${st.b}) = <span class="v">${f4(pr)}</span><br>Mean <span class="v">${f4(m)}</span>, variance <span class="v">${f4(v)}</span>, SD <span class="v">${f4(Math.sqrt(v))}</span><br>Most likely value (mode): <span class="v">${mode}</span>`;
    if (st.kind === 'bin') { const ok = st.n * st.p > 5 && st.n * (1 - st.p) > 5, s = Math.sqrt(v), ap = Phi((st.b + 0.5 - m) / s) - Phi((st.a - 0.5 - m) / s); html += `<br>Normal approx. (with ±0.5): <span class="v">${f4(ap)}</span> ` + (ok ? '<span class="okchip">np, nq > 5</span>' : '<span class="warnchip">np or nq ≤ 5: approximation poor</span>'); }
    $('#xOut', root).innerHTML = html; fit();
  };
  const vis = () => { $('#xN', root).hidden = st.kind !== 'bin'; $('#xP', root).hidden = st.kind === 'poi'; $('#xL', root).hidden = st.kind !== 'poi'; };
  wireSeg(root, 'xK', v => { st.kind = v; vis(); upd(); });
  wireSl(root, 'xn', v => { st.n = v; upd(); }); wireSl(root, 'xp', v => { st.p = v; upd(); }); wireSl(root, 'xl', v => { st.l = v; upd(); }); wireSl(root, 'xa', v => { st.a = v; upd(); }); wireSl(root, 'xb', v => { st.b = v; upd(); });
  $('#xAp', root).onchange = e => { st.approx = e.target.checked; upd(); };
  root.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { const [k, a, c, d] = b.dataset.x.split(','); st.kind = k; root.querySelectorAll('#xK button').forEach(x => { x.classList.toggle('on', x.dataset.v === k); x.setAttribute('aria-pressed', x.dataset.v === k); }); if (k === 'bin') { st.n = +a; st.p = +c; setSl(root, 'xn', st.n); setSl(root, 'xp', st.p); st.a = +d; st.b = k === 'bin' && +a === 7 ? 7 : +d; } if (k === 'poi') { st.l = +a; setSl(root, 'xl', st.l); st.a = st.b = +d; } if (k === 'geo') { st.p = +c; setSl(root, 'xp', st.p); st.a = st.b = +d; } setSl(root, 'xa', st.a); setSl(root, 'xb', st.b); vis(); upd(); });
  vis(); upd();
  return { fit: upd };
});

/* ---------- 6. pdf explorer ---------- */
def('pdf', 'pdf, CDF, median & mode', root => {
  const P = [
    ['Triangle (2023, 2025)', x => x < 0 || x > 3 ? 0 : x <= 2 ? x / 3 : -2 * x / 3 + 2, 0, 3, 'f = x/3 on [0,2], −2x/3 + 2 on [2,3]'],
    ['2(9−x)/81 (2024)', x => x < 0 || x > 9 ? 0 : 2 * (9 - x) / 81, 0, 9, 'f = 2(9 − x)/81 on [0,9]'],
    ['x(6−x)²/108 (Dec 2025)', x => x < 0 || x > 6 ? 0 : x * (6 - x) ** 2 / 108, 0, 6, 'f = x(6 − x)²/108 on [0,6]'],
    ['kx, k(2−x) (2022 SS)', x => x < 0 || x > 2 ? 0 : x <= 1 ? x : 2 - x, 0, 2, 'f = x on [0,1], 2 − x on [1,2]'],
    ['4v³(5−v)/625 (2018)', x => x < 0 || x > 5 ? 0 : 4 * x ** 3 * (5 - x) / 625, 0, 5, 'f = 4v³(5 − v)/625 on [0,5]'],
    ['4(x−x³) (2016)', x => x < 0 || x > 1 ? 0 : 4 * (x - x ** 3), 0, 1, 'f = 4(x − x³) on [0,1]'],
    ['Exponential λ = 1/15', x => x < 0 ? 0 : Math.exp(-x / 15) / 15, 0, 75, 'f = (1/15)e^(−x/15), x ≥ 0'],
    ['Mock 2 triangle', x => x < 0 || x > 6 ? 0 : x <= 2 ? x / 6 : (6 - x) / 12, 0, 6, 'f = x/6 on [0,2], (6 − x)/12 on [2,6]']];
  let cur = 0, a = 1, b = 2.5;
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="fc"></canvas><canvas id="fC" style="margin-top:8px"></canvas><div class="cap">Top: the pdf, with P(a ≤ X ≤ b) shaded. Bottom: the CDF F(x), rising from 0 to 1; the median is where it crosses 0.5.</div></div><div class="panel"><h4>Exam pdfs</h4>
  <div style="display:flex;flex-wrap:wrap;gap:6px">${P.map((p, i) => `<button class="btn sm ${i ? '' : 'pri'}" data-pdf="${i}">${p[0]}</button>`).join('')}</div>
  <div id="fSl" style="margin-top:8px"></div><div class="readout" id="fOut" aria-live="polite"></div></div></div>
  <div class="simtext"><div class="note tip"><b>Area is probability.</b> The total area is 1, $F(x)$ is the area to the left of $x$, the median solves $F(m)=0.5$, and the mode is where the pdf peaks. Values here come from numerical integration on a fine grid, accurate to about 4 decimals.</div></div>`;
  const cv = $('#fc', root), cC = $('#fC', root); let G = null;
  const prep = () => { const [, f, lo, hi] = P[cur], N = 4000, h = (hi - lo) / N, xs = [], Fs = [0]; let s = 0; for (let i = 0; i <= N; i++) xs.push(lo + i * h); for (let i = 1; i <= N; i++) { s += (f(xs[i - 1]) + 4 * f((xs[i - 1] + xs[i]) / 2) + f(xs[i])) * h / 6; Fs.push(s); } let E = 0, E2 = 0; for (let i = 1; i <= N; i++) { const xm = (xs[i - 1] + xs[i]) / 2, w = Fs[i] - Fs[i - 1]; E += xm * w; E2 += xm * xm * w; } let mode = lo, mv = -1; xs.forEach(x => { const v = f(x); if (v > mv + 1e-12) { mv = v; mode = x; } }); G = { f, lo, hi, xs, Fs, h, E, E2, mode, mv, tot: s }; };
  const Fx = x => { const { lo, hi, h, Fs } = G; if (x <= lo) return 0; if (x >= hi) return Fs[Fs.length - 1]; const i = Math.min(Fs.length - 2, Math.floor((x - lo) / h)); return Fs[i] + (Fs[i + 1] - Fs[i]) * ((x - lo) / h - i); };
  const qx = p => { let l = G.lo, r = G.hi; for (let k = 0; k < 60; k++) { const m = (l + r) / 2; Fx(m) < p ? l = m : r = m; } return (l + r) / 2; };
  const sliders = () => { const { lo, hi } = G, st = +((hi - lo) / 200).toFixed(3); a = +(lo + (hi - lo) * 0.3).toFixed(2); b = +(lo + (hi - lo) * 0.8).toFixed(2); if (cur === 0) { a = 1; b = 2.5; } $('#fSl', root).innerHTML = slider('fa', 'a', lo, hi, st, a) + slider('fb', 'b', lo, hi, st, b); wireSl(root, 'fa', v => { a = v; upd(); }); wireSl(root, 'fb', v => { b = v; upd(); }); };
  const fit = canvasFit(cv, .45, (ctx, W, H) => {
    const { f, lo, hi, mv } = G, pad = (hi - lo) * 0.06; const F = frame(ctx, [44, 8, W - 54, H - 26], [lo - pad, hi + pad], [0, mv * 1.18], { xl: 'x', yl: 'f(x)' });
    ctx.save(); F.clip(); ctx.fillStyle = 'rgba(255,138,31,.32)'; ctx.beginPath(); ctx.moveTo(F.X(Math.min(a, b)), F.Y(0)); for (let i = 0; i <= 200; i++) { const x = Math.min(a, b) + Math.abs(b - a) * i / 200; ctx.lineTo(F.X(x), F.Y(f(x))); } ctx.lineTo(F.X(Math.max(a, b)), F.Y(0)); ctx.fill(); ctx.restore();
    curve(ctx, F, f, lo - pad, hi + pad, OR, { n: 900, jump: mv * 0.5 });
    const md = qx(0.5); [[G.E, 'mean', CY], [md, 'median', '#fff'], [G.mode, 'mode', OK]].forEach(([x, l, c], i) => { ctx.strokeStyle = c; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(F.X(x), F.Y(0)); ctx.lineTo(F.X(x), F.Y(mv * 1.18)); ctx.stroke(); ctx.setLineDash([]); label(ctx, l, F.X(x) + 3, 14 + i * 14, c, 'left', 'top'); });
  });
  const fitC = canvasFit(cC, .3, (ctx, W, H) => {
    const { lo, hi } = G, pad = (hi - lo) * 0.06; const F = frame(ctx, [44, 6, W - 54, H - 22], [lo - pad, hi + pad], [0, 1.08], { ys: 0.25, xl: 'x', yl: 'F(x)' });
    ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(F.X(lo - pad), F.Y(0.5)); ctx.lineTo(F.X(hi + pad), F.Y(0.5)); ctx.stroke(); ctx.setLineDash([]);
    curve(ctx, F, Fx, lo - pad, hi + pad, CY, { n: 600 }); [a, b].forEach(x => dot(ctx, F.X(x), F.Y(Fx(x)), 4, OR));
  });
  const upd = () => {
    const lo2 = Math.min(a, b), hi2 = Math.max(a, b), pr = Fx(hi2) - Fx(lo2), md = qx(0.5);
    $('#fOut', root).innerHTML = `<b>${P[cur][4]}</b><br>Total area <span class="v">${f4(G.tot)}</span> ${Math.abs(G.tot - 1) < 1e-4 ? '<span class="okchip">valid pdf</span>' : '<span class="warnchip">not 1</span>'}<br>F(${+lo2.toFixed(3)}) = <span class="v">${f4(Fx(lo2))}</span>, F(${+hi2.toFixed(3)}) = <span class="v">${f4(Fx(hi2))}</span><br>P(${+lo2.toFixed(3)} ≤ X ≤ ${+hi2.toFixed(3)}) = <span class="v">${f4(pr)}</span><br>Mean <span class="v">${f4(G.E)}</span>, Var <span class="v">${f4(G.E2 - G.E * G.E)}</span><br>Median <span class="v">${f4(md)}</span>, Q₁ <span class="v">${f4(qx(0.25))}</span>, Q₃ <span class="v">${f4(qx(0.75))}</span>, mode <span class="v">${f4(G.mode)}</span>`;
    fit(); fitC();
  };
  root.querySelectorAll('[data-pdf]').forEach(btn => btn.onclick = () => { cur = +btn.dataset.pdf; root.querySelectorAll('[data-pdf]').forEach(x => x.classList.toggle('pri', x === btn)); prep(); sliders(); upd(); });
  prep(); sliders(); upd();
  return { fit: upd };
});

/* ---------- 7. Normal areas ---------- */
def('normal', 'Normal distribution', root => {
  const st = { mu: 20, s: 4, mode: 'lt', a: 25, b: 28, p: 0.7 };
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="nc"></canvas><div class="cap">Orange: the shaded probability. The lower axis shows the matching z-values.</div></div><div class="panel"><h4>X ~ N(μ, σ²)</h4>
  <div class="nums">${nums('nm', 'μ (mean)', st.mu)}${nums('ns', 'σ (standard deviation)', st.s, 'any', 0)}</div>
  <div style="margin:8px 0">${seg('nMode', [['lt', 'P(X < a)'], ['gt', 'P(X > a)'], ['bt', 'P(a < X < b)'], ['inv', 'Find x from p']], 'lt')}</div>
  <div class="nums" id="nAB">${nums('na', 'a', st.a)}${nums('nb', 'b', st.b)}</div><div class="nums" id="nP" hidden>${nums('np', 'probability P(X < x)', st.p, 'any', 0)}</div>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${[[20, 4, 'lt', 25, 0, 'N(20, 4²), x = 25'], [65, 10, 'lt', 50, 0, 'S < 50'], [130, 8, 'bt', 110, 150, '110 < X < 150'], [7, 1.5, 'gt', 10.667, 0, 'Marriage > 10 y 8 m']].map(p => `<button class="btn sm" data-n="${p.slice(0, 5).join(',')}">${p[5]}</button>`).join('')}</div>
  <div class="readout" id="nOut" aria-live="polite"></div></div></div>
  <div class="simtext"><div class="note tip"><b>Always standardise:</b> $z=\\frac{x-\\mu}{\\sigma}$, then read $\\Phi(z)$ from Table 4. Careful: $N(\\mu,\\sigma^2)$ quotes the **variance**; type the standard deviation here. For the inverse problem, find $z$ with $\\Phi(z)=p$ and use $x=\\mu+z\\sigma$.</div></div>`;
  const cv = $('#nc', root);
  const fit = canvasFit(cv, .55, (ctx, W, H) => {
    const { mu, s } = st; if (!(s > 0)) return; const x0 = mu - 4 * s, x1 = mu + 4 * s, top = phi(0) / s * 1.15;
    const F = frame(ctx, [36, 8, W - 46, H - 44], [x0, x1], [0, top], { noTicks: true });
    let lo, hi; if (st.mode === 'lt') { lo = x0; hi = st.a; } else if (st.mode === 'gt') { lo = st.a; hi = x1; } else if (st.mode === 'bt') { lo = Math.min(st.a, st.b); hi = Math.max(st.a, st.b); } else { lo = x0; hi = mu + invPhi(st.p) * s; }
    lo = Math.max(lo, x0); hi = Math.min(hi, x1);
    if (hi > lo) { ctx.fillStyle = 'rgba(255,138,31,.4)'; ctx.beginPath(); ctx.moveTo(F.X(lo), F.Y(0)); for (let i = 0; i <= 200; i++) { const x = lo + (hi - lo) * i / 200; ctx.lineTo(F.X(x), F.Y(phi((x - mu) / s) / s)); } ctx.lineTo(F.X(hi), F.Y(0)); ctx.fill(); }
    curve(ctx, F, x => phi((x - mu) / s) / s, x0, x1, OR, { n: 500 });
    ctx.fillStyle = MUT; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let k = -3; k <= 3; k++) { const x = mu + k * s; ctx.fillText(fm(x, 2), F.X(x), H - 36); ctx.fillStyle = CYD; ctx.fillText('z=' + k, F.X(x), H - 20); ctx.fillStyle = MUT; ctx.strokeStyle = '#2d2838'; ctx.beginPath(); ctx.moveTo(F.X(x), F.Y(0)); ctx.lineTo(F.X(x), F.Y(0) + 4); ctx.stroke(); }
  });
  const upd = () => {
    st.mu = gv(root, 'nm'); st.s = gv(root, 'ns'); st.a = gv(root, 'na'); st.b = gv(root, 'nb'); st.p = gv(root, 'np');
    const { mu, s } = st; if (!(s > 0)) { $('#nOut', root).innerHTML = '<span class="warnchip">σ must be positive</span>'; return; }
    const za = (st.a - mu) / s, zb = (st.b - mu) / s; let h;
    if (st.mode === 'lt') h = `z = (${st.a} − ${mu}) / ${s} = <span class="v">${f4(za)}</span><br>P(X < ${st.a}) = Φ(${f2(za)}) = <span class="v">${f4(Phi(za))}</span>`;
    else if (st.mode === 'gt') h = `z = <span class="v">${f4(za)}</span><br>P(X > ${st.a}) = 1 − Φ(${f2(za)}) = <span class="v">${f4(1 - Phi(za))}</span>`;
    else if (st.mode === 'bt') { const l = Math.min(za, zb), r = Math.max(za, zb); h = `z-values <span class="v">${f4(l)}</span> and <span class="v">${f4(r)}</span><br>P = Φ(${f2(r)}) − Φ(${f2(l)}) = ${f4(Phi(r))} − ${f4(Phi(l))} = <span class="v">${f4(Phi(r) - Phi(l))}</span>`; }
    else { const z = invPhi(st.p); h = `Φ(z) = ${st.p} gives z = <span class="v">${f4(z)}</span><br>x = μ + zσ = ${mu} + ${f4(z)} × ${s} = <span class="v">${f4(mu + z * s)}</span>`; }
    $('#nOut', root).innerHTML = h + `<br>Variance σ² = <span class="v">${f4(s * s)}</span>`; fit();
  };
  wireSeg(root, 'nMode', v => { st.mode = v; $('#nAB', root).hidden = v === 'inv'; $('#nP', root).hidden = v !== 'inv'; upd(); });
  onIn(root, ['nm', 'ns', 'na', 'nb', 'np'], upd);
  root.querySelectorAll('[data-n]').forEach(btn => btn.onclick = () => { const [m, s, md, a, b] = btn.dataset.n.split(','); $('#nm', root).value = m; $('#ns', root).value = s; $('#na', root).value = a; $('#nb', root).value = b; st.mode = md; root.querySelectorAll('#nMode button').forEach(x => { x.classList.toggle('on', x.dataset.v === md); x.setAttribute('aria-pressed', x.dataset.v === md); }); $('#nAB', root).hidden = false; $('#nP', root).hidden = true; upd(); });
  upd();
  return { fit: upd };
});

/* ---------- 8. Normal approximation to the binomial ---------- */
def('approx', 'Normal approx. & continuity correction', root => {
  const st = { n: 20, p: 0.2, k: 3, op: 'le' };
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="ac"></canvas><div class="cap">Bars: exact binomial probabilities (each bar spans k − 0.5 to k + 0.5). Curve: N(np, np(1−p)). Orange: the area the corrected approximation uses.</div></div><div class="panel"><h4>Bin(n, p) ≈ N(np, npq)</h4>
  ${slider('an', 'n', 5, 200, 1, st.n)}${slider('ap', 'p', 0.02, 0.98, 0.01, st.p)}${slider('ak', 'k', 0, 200, 1, st.k)}
  ${seg('aOp', [['le', 'P(X ≤ k)'], ['lt', 'P(X < k)'], ['ge', 'P(X ≥ k)'], ['eq', 'P(X = k)']], 'le')}
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><button class="btn sm" data-a="20,0.2,3,le">2022: Bin(20, 0.2), X ≤ 3</button><button class="btn sm" data-a="200,0.3,70,ge">Sample paper: X ≥ 70</button><button class="btn sm" data-a="100,0.25,20,le">Mock 3: X ≤ 20</button></div>
  <div class="readout" id="aOut" aria-live="polite"></div></div></div>
  <div class="simtext"><div class="note tip"><b>Why ±0.5?</b> Each whole number $k$ is represented by the bar from $k-0.5$ to $k+0.5$. "$X\\le3$" includes the whole bar at 3, so the curve must go up to 3.5. "$X\\ge70$" starts at the left edge of bar 70: 69.5.</div></div>`;
  const cv = $('#ac', root);
  const bounds = () => { const { k, op } = st; return op === 'le' ? [-Infinity, k + 0.5] : op === 'lt' ? [-Infinity, k - 0.5] : op === 'ge' ? [k - 0.5, Infinity] : [k - 0.5, k + 0.5]; };
  const inSet = x => { const { k, op } = st; return op === 'le' ? x <= k : op === 'lt' ? x < k : op === 'ge' ? x >= k : x === k; };
  const fit = canvasFit(cv, .58, (ctx, W, H) => {
    const { n, p } = st, m = n * p, s = Math.sqrt(n * p * (1 - p)), lo = Math.max(0, Math.floor(m - 4.5 * s)), hi = Math.min(n, Math.ceil(m + 4.5 * s)), mx = Math.max(binomP(Math.round(m), n, p), phi(0) / s) * 1.15;
    const F = frame(ctx, [44, 8, W - 54, H - 28], [lo - 1, hi + 1], [0, mx], { xl: 'x' });
    const [a, b] = bounds(); const aa = Math.max(a, lo - 1), bb = Math.min(b, hi + 1);
    if (bb > aa) { ctx.save(); F.clip(); ctx.fillStyle = 'rgba(255,138,31,.32)'; ctx.beginPath(); ctx.moveTo(F.X(aa), F.Y(0)); for (let i = 0; i <= 200; i++) { const x = aa + (bb - aa) * i / 200; ctx.lineTo(F.X(x), F.Y(phi((x - m) / s) / s)); } ctx.lineTo(F.X(bb), F.Y(0)); ctx.fill(); ctx.restore(); }
    for (let x = lo; x <= hi; x++) { const q = binomP(x, n, p); ctx.fillStyle = inSet(x) ? 'rgba(196,167,255,.55)' : 'rgba(196,167,255,.15)'; ctx.strokeStyle = CY; ctx.lineWidth = 1; ctx.fillRect(F.X(x - 0.5), F.Y(q), F.X(x + 0.5) - F.X(x - 0.5), F.Y(0) - F.Y(q)); ctx.strokeRect(F.X(x - 0.5), F.Y(q), F.X(x + 0.5) - F.X(x - 0.5), F.Y(0) - F.Y(q)); }
    curve(ctx, F, x => phi((x - m) / s) / s, lo - 1, hi + 1, OR, { n: 500 });
    [a, b].forEach(v => { if (isFinite(v) && v > lo - 1 && v < hi + 1) { ctx.strokeStyle = '#fff'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(F.X(v), F.Y(0)); ctx.lineTo(F.X(v), F.Y(mx)); ctx.stroke(); ctx.setLineDash([]); label(ctx, String(v), F.X(v) + 3, 12, '#fff', 'left', 'top'); } });
  });
  const upd = () => {
    const { n, p } = st, m = n * p, s = Math.sqrt(n * p * (1 - p)); let ex = 0; for (let x = 0; x <= n; x++) if (inSet(x)) ex += binomP(x, n, p);
    const [a, b] = bounds(), ap = (isFinite(b) ? Phi((b - m) / s) : 1) - (isFinite(a) ? Phi((a - m) / s) : 0);
    const { k, op } = st, nb = op === 'le' ? Phi((k - m) / s) : op === 'lt' ? Phi((k - m) / s) : op === 'ge' ? 1 - Phi((k - m) / s) : 0;
    const ok = m > 5 && n * (1 - p) > 5;
    $('#aOut', root).innerHTML = `μ = np = <span class="v">${f4(m)}</span>, σ² = npq = <span class="v">${f4(s * s)}</span><br>Exact binomial: <span class="v">${f4(ex)}</span><br>Normal with correction: <span class="v">${f4(ap)}</span> (error ${f4(Math.abs(ap - ex))})<br>Without correction: <span class="v">${op === 'eq' ? '0 (a curve gives 0 at a point)' : f4(nb)}</span><br>` + (ok ? '<span class="okchip">np > 5 and nq > 5</span>' : '<span class="warnchip">np or nq ≤ 5: expect a poor fit</span>');
    fit();
  };
  wireSl(root, 'an', v => { st.n = v; $('#ak', root).max = v; if (st.k > v) { st.k = v; setSl(root, 'ak', v); } upd(); }); wireSl(root, 'ap', v => { st.p = v; upd(); }); wireSl(root, 'ak', v => { st.k = v; upd(); });
  wireSeg(root, 'aOp', v => { st.op = v; upd(); });
  root.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const [n, p, k, op] = b.dataset.a.split(','); st.n = +n; st.p = +p; st.k = +k; st.op = op; $('#ak', root).max = n; setSl(root, 'an', st.n); setSl(root, 'ap', st.p); setSl(root, 'ak', st.k); root.querySelectorAll('#aOp button').forEach(x => { x.classList.toggle('on', x.dataset.v === op); x.setAttribute('aria-pressed', x.dataset.v === op); }); upd(); });
  $('#ak', root).max = st.n; upd();
  return { fit: upd };
});

/* ---------- 9. Linear combinations ---------- */
def('lincomb', 'Linear combinations', root => {
  const presets = [['Teabags 2018 (b)', [5, 4.1, 0.12, -4, 5.2, 0.15, 0, 0, 'gt'], 'Σ5 lemon − Σ4 turmeric > 0', 'sum'], ['Orange vs 3 lemons', [1, 205, 10, -3, 75, 3, 0, 0, 'gt'], 'O − 3L > 0', 'mult'], ['Shopping basket 2016', [3, 500, 20, 5, 200, 12, 350, 2900, 'lt'], '3 sugar + 5 coffee + 350 < 2900', 'sum'], ['Sample paper Z = 2X − Y', [2, 10, 2, -1, 8, 3, 0, 17, 'gt'], '2X − Y > 17', 'mult']];
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="lc"></canvas><div class="cap">Lilac: the histogram of 4000 simulated values. Orange: the normal curve predicted by the rules. They should agree.</div></div><div class="panel"><h4>T = a·X + b·Y + c</h4>
  ${seg('lMode', [['sum', 'a, b = number of independent items'], ['mult', 'a, b = multipliers']], 'sum')}
  <div class="nums" style="margin-top:8px">${nums('la', 'a', 5)}${nums('lb', 'b', -4)}${nums('lmx', 'μ_X', 4.1)}${nums('lmy', 'μ_Y', 5.2)}${nums('lsx', 'σ_X', 0.12, 'any', 0)}${nums('lsy', 'σ_Y', 0.15, 'any', 0)}${nums('lc0', 'c (constant)', 0)}${nums('lt', 'threshold t', 0)}</div>
  ${seg('lOp', [['gt', 'P(T > t)'], ['lt', 'P(T < t)']], 'gt')}
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${presets.map((p, i) => `<button class="btn sm" data-l="${i}">${p[0]}</button>`).join('')}</div>
  <div class="readout" id="lOut" aria-live="polite"></div></div></div>
  <div class="simtext"><div class="note tip"><b>Two different things.</b> "5 bags" means $X_1+\\dots+X_5$, variance $5\\sigma^2$. "5 times one bag" means $5X$, variance $25\\sigma^2$. Switch the mode with the same numbers and watch the spread change. A negative $b$ (a difference) still ADDS variance.</div></div>`;
  const cv = $('#lc', root); let mode = 'sum', op = 'gt', sims = [];
  const params = () => { const a = gv(root, 'la'), b = gv(root, 'lb'), mx = gv(root, 'lmx'), my = gv(root, 'lmy'), sx = gv(root, 'lsx'), sy = gv(root, 'lsy'), c = gv(root, 'lc0'), t = gv(root, 'lt'); const mean = a * mx + b * my + c; const v = mode === 'sum' ? Math.abs(a) * sx * sx + Math.abs(b) * sy * sy : a * a * sx * sx + b * b * sy * sy; return { a, b, mx, my, sx, sy, c, t, mean, v }; };
  const simulate = () => { const P = params(); sims = []; const na = Math.round(Math.abs(P.a)), nb = Math.round(Math.abs(P.b)); for (let i = 0; i < 4000; i++) { let T = P.c; if (mode === 'sum' && na <= 50 && nb <= 50) { for (let j = 0; j < na; j++) T += Math.sign(P.a) * (P.mx + P.sx * randN()); for (let j = 0; j < nb; j++) T += Math.sign(P.b) * (P.my + P.sy * randN()); } else { T += P.a * (P.mx + P.sx * randN()) + P.b * (P.my + P.sy * randN()); } sims.push(T); } };
  const fit = canvasFit(cv, .55, (ctx, W, H) => {
    const P = params(), s = Math.sqrt(P.v); if (!(s > 0)) return; const x0 = P.mean - 4.2 * s, x1 = P.mean + 4.2 * s, bins = 50, bw = (x1 - x0) / bins, cnt = new Array(bins).fill(0); sims.forEach(v => { const i = Math.floor((v - x0) / bw); if (i >= 0 && i < bins) cnt[i]++; }); const dens = cnt.map(c => c / (sims.length * bw)), top = Math.max(phi(0) / s, ...dens) * 1.15;
    const F = frame(ctx, [44, 8, W - 54, H - 26], [x0, x1], [0, top], { xl: 'T', noTicks: false, ys: top / 4 });
    dens.forEach((d, i) => { ctx.fillStyle = 'rgba(196,167,255,.35)'; ctx.fillRect(F.X(x0 + i * bw), F.Y(d), F.X(x0 + (i + 1) * bw) - F.X(x0 + i * bw) - 1, F.Y(0) - F.Y(d)); });
    const lo = op === 'gt' ? Math.max(P.t, x0) : x0, hi = op === 'gt' ? x1 : Math.min(P.t, x1);
    if (hi > lo) { ctx.fillStyle = 'rgba(255,138,31,.35)'; ctx.beginPath(); ctx.moveTo(F.X(lo), F.Y(0)); for (let i = 0; i <= 120; i++) { const x = lo + (hi - lo) * i / 120; ctx.lineTo(F.X(x), F.Y(phi((x - P.mean) / s) / s)); } ctx.lineTo(F.X(hi), F.Y(0)); ctx.fill(); }
    curve(ctx, F, x => phi((x - P.mean) / s) / s, x0, x1, OR, { n: 400 });
  });
  const upd = (resim) => {
    const P = params(), s = Math.sqrt(P.v); if (resim !== false) simulate();
    const z = (P.t - P.mean) / s, pr = op === 'gt' ? 1 - Phi(z) : Phi(z), emp = sims.filter(v => op === 'gt' ? v > P.t : v < P.t).length / sims.length;
    const vt = mode === 'sum' ? `|a|σ_X² + |b|σ_Y² = ${Math.abs(P.a)}(${P.sx}²) + ${Math.abs(P.b)}(${P.sy}²)` : `a²σ_X² + b²σ_Y² = ${P.a}²(${P.sx}²) + ${P.b}²(${P.sy}²)`;
    $('#lOut', root).innerHTML = `E(T) = <span class="v">${f4(P.mean)}</span><br>Var(T) = ${vt} = <span class="v">${f4(P.v)}</span>, SD <span class="v">${f4(s)}</span><br>z = (t − E(T)) / SD = <span class="v">${f4(z)}</span><br>P(T ${op === 'gt' ? '>' : '<'} ${P.t}) = <span class="v">${f4(pr)}</span> · simulated: <span class="v">${f4(emp)}</span>`;
    fit();
  };
  wireSeg(root, 'lMode', v => { mode = v; upd(); }); wireSeg(root, 'lOp', v => { op = v; upd(false); });
  onIn(root, ['la', 'lb', 'lmx', 'lmy', 'lsx', 'lsy', 'lc0', 'lt'], () => upd());
  root.querySelectorAll('[data-l]').forEach(btn => btn.onclick = () => { const p = presets[+btn.dataset.l]; ['la', 'lmx', 'lsx', 'lb', 'lmy', 'lsy', 'lc0', 'lt'].forEach((id, i) => $('#' + id, root).value = p[1][i]); op = p[1][8]; mode = p[3]; root.querySelectorAll('#lOp button').forEach(x => { x.classList.toggle('on', x.dataset.v === op); x.setAttribute('aria-pressed', x.dataset.v === op); }); root.querySelectorAll('#lMode button').forEach(x => { x.classList.toggle('on', x.dataset.v === mode); x.setAttribute('aria-pressed', x.dataset.v === mode); }); upd(); });
  upd();
  return { fit: () => upd(false) };
});

/* ---------- 10. Central limit theorem ---------- */
def('clt', 'Central limit theorem', root => {
  const pops = { unif: ['Uniform 0–10', () => Math.random() * 10, 5, 10 / Math.sqrt(12), x => x >= 0 && x <= 10 ? 0.1 : 0, [0, 10]], expo: ['Right-skewed (exponential, mean 2)', () => -2 * Math.log(1 - Math.random()), 2, 2, x => x >= 0 ? Math.exp(-x / 2) / 2 : 0, [0, 12]], bim: ['Bimodal', () => Math.random() < 0.5 ? 2 + randN() * 0.8 : 8 + randN() * 0.8, 5, Math.sqrt(9 + 0.64), x => 0.5 * phi((x - 2) / 0.8) / 0.8 + 0.5 * phi((x - 8) / 0.8) / 0.8, [-1, 11]], left: ['Left-skewed', () => 10 + 2 * Math.log(1 - Math.random()), 8, 2, x => x <= 10 ? Math.exp((x - 10) / 2) / 2 : 0, [-2, 10]] };
  let pop = 'expo', n = 2, means = [], last = [];
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="cp"></canvas><canvas id="cm" style="margin-top:8px"></canvas><div class="cap">Top: the population (curve) and your latest sample (dots). Bottom: the sample means collected so far, with the CLT prediction N(μ, σ²/n).</div></div><div class="panel"><h4>Sampling distribution of x̄</h4>
  <div style="display:flex;flex-direction:column;gap:6px">${seg('cPop', Object.entries(pops).map(([k, v]) => [k, v[0]]), pop)}</div>
  ${slider('cn', 'sample size n', 1, 100, 1, n)}
  <div style="display:flex;flex-wrap:wrap;gap:6px"><button class="btn sm pri" data-d="1">Draw 1 sample</button><button class="btn sm" data-d="100">Draw 100</button><button class="btn sm" data-d="1000">Draw 1000</button><button class="btn sm" data-d="0">Reset</button></div>
  <div class="readout" id="cOut" aria-live="polite"></div></div></div>
  <div class="simtext"><div class="note tip"><b>What to notice.</b> Whatever the population's shape, the sample means pile up in a bell shape centred on $\\mu$ with spread $\\frac{\\sigma}{\\sqrt n}$. With a skewed population and small $n$ (try $n=2$ or 5) they are still skewed; by $n=30$ the bell is clear. That is why the notes use $n\\ge30$ as the rule of thumb.</div></div>`;
  const cp = $('#cp', root), cm = $('#cm', root);
  const fitP = canvasFit(cp, .3, (ctx, W, H) => { const P = pops[pop], [x0, x1] = P[5]; let mx = 0; for (let i = 0; i <= 200; i++) mx = Math.max(mx, P[4](x0 + (x1 - x0) * i / 200)); const F = frame(ctx, [36, 6, W - 46, H - 22], [x0, x1], [0, mx * 1.3], { noTicks: false, ys: mx }); curve(ctx, F, P[4], x0, x1, OR, { n: 400, jump: mx * 0.5 }); last.forEach((v, i) => dot(ctx, F.X(v), F.Y(mx * 1.1 - (i % 5) * mx * 0.04), 3, CY)); ctx.strokeStyle = '#fff'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(F.X(P[2]), F.Y(0)); ctx.lineTo(F.X(P[2]), F.Y(mx * 1.3)); ctx.stroke(); ctx.setLineDash([]); label(ctx, 'μ', F.X(P[2]) + 4, 8, '#fff', 'left', 'top'); });
  const fitM = canvasFit(cm, .42, (ctx, W, H) => { const P = pops[pop], se = P[3] / Math.sqrt(n), [x0, x1] = P[5], bins = 60, bw = (x1 - x0) / bins, cnt = new Array(bins).fill(0); means.forEach(v => { const i = Math.floor((v - x0) / bw); if (i >= 0 && i < bins) cnt[i]++; }); const dens = cnt.map(c => means.length ? c / (means.length * bw) : 0), top = Math.max(phi(0) / se, ...dens) * 1.12; const F = frame(ctx, [36, 6, W - 46, H - 22], [x0, x1], [0, top], { ys: top / 3 }); dens.forEach((d, i) => { ctx.fillStyle = 'rgba(196,167,255,.5)'; ctx.fillRect(F.X(x0 + i * bw), F.Y(d), Math.max(1, F.X(x0 + (i + 1) * bw) - F.X(x0 + i * bw) - 1), F.Y(0) - F.Y(d)); }); curve(ctx, F, x => phi((x - P[2]) / se) / se, x0, x1, OR, { n: 500 }); });
  const report = () => { const P = pops[pop], k = means.length, m = k ? means.reduce((a, b) => a + b, 0) / k : NaN, sd = k > 1 ? Math.sqrt(means.reduce((a, b) => a + (b - m) ** 2, 0) / (k - 1)) : NaN; $('#cOut', root).innerHTML = `Population: μ = <span class="v">${f4(P[2])}</span>, σ = <span class="v">${f4(P[3])}</span><br>Theory: E(x̄) = μ, SE = σ/√n = <span class="v">${f4(P[3] / Math.sqrt(n))}</span><br>Samples drawn: <span class="v">${k}</span>${last.length ? ', latest x̄ = <span class="v">' + f4(means[k - 1]) + '</span>' : ''}<br>Mean of x̄s <span class="v">${f4(m)}</span>, SD of x̄s <span class="v">${f4(sd)}</span>`; fitP(); fitM(); };
  const draw = k => { const P = pops[pop]; for (let j = 0; j < k; j++) { const smp = []; for (let i = 0; i < n; i++) smp.push(P[1]()); means.push(smp.reduce((a, b) => a + b, 0) / n); last = smp; } report(); };
  wireSeg(root, 'cPop', v => { pop = v; means = []; last = []; report(); }); wireSl(root, 'cn', v => { n = v; means = []; last = []; report(); });
  root.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const k = +b.dataset.d; if (!k) { means = []; last = []; report(); } else draw(k); });
  report();
  return { fit: report };
});

/* ---------- 11. Confidence-interval coverage ---------- */
def('ci', 'Confidence intervals', root => {
  let mu = 11.63, sig = Math.sqrt(5), n = 20, conf = 0.9, ivs = [];
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="ic"></canvas><div class="cap">Each horizontal line is one interval x̄ ± z·σ/√n from a fresh sample. Lilac: it captured μ (dashed line). Red: it missed.</div></div><div class="panel"><h4>Repeated sampling</h4>
  <div class="nums">${nums('im', 'true μ', mu)}${nums('is', 'σ', 2.2361, 'any', 0)}</div>${slider('in', 'n', 2, 200, 1, n)}
  ${seg('iC', [['0.9', '90%'], ['0.95', '95%'], ['0.99', '99%']], '0.9')}
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><button class="btn sm pri" data-i="1">1 interval</button><button class="btn sm" data-i="20">20 intervals</button><button class="btn sm" data-i="100">100</button><button class="btn sm" data-i="0">Clear</button></div>
  <div class="readout" id="iOut" aria-live="polite"></div></div></div>
  <div class="simtext"><div class="note tip"><b>What "90% confident" means.</b> Before sampling, the method has a 90% chance of producing an interval that contains $\\mu$. In the long run about 90 in every 100 intervals capture it; any single interval either does or does not. Higher confidence or a smaller $n$ makes the intervals wider.</div></div>`;
  const cv = $('#ic', root);
  const z = () => invPhi(1 - (1 - conf) / 2);
  const fit = canvasFit(cv, .66, (ctx, W, H) => { const se = sig / Math.sqrt(n), hw = z() * se, show = ivs.slice(-60), x0 = mu - 4 * se - hw * 0.3, x1 = mu + 4 * se + hw * 0.3; const F = frame(ctx, [40, 8, W - 50, H - 26], [x0, x1], [0, Math.max(20, show.length) + 1], { noTicks: false, ys: 10, xl: 'value' }); ctx.strokeStyle = '#fff'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(F.X(mu), F.Y(0)); ctx.lineTo(F.X(mu), F.Y(Math.max(20, show.length) + 1)); ctx.stroke(); ctx.setLineDash([]); show.forEach((iv, i) => { const hit = iv[0] <= mu && mu <= iv[1], y = F.Y(i + 1); ctx.strokeStyle = hit ? CY : BAD; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(F.X(iv[0]), y); ctx.lineTo(F.X(iv[1]), y); ctx.stroke(); dot(ctx, F.X(iv[2]), y, 2.5, hit ? CY : BAD); }); });
  const report = () => { const hits = ivs.filter(iv => iv[0] <= mu && mu <= iv[1]).length, se = sig / Math.sqrt(n); $('#iOut', root).innerHTML = `z = <span class="v">${f4(z())}</span>, SE = σ/√n = <span class="v">${f4(se)}</span>, half-width <span class="v">${f4(z() * se)}</span><br>Intervals: <span class="v">${ivs.length}</span>, captured μ: <span class="v">${hits}</span> (${ivs.length ? (100 * hits / ivs.length).toFixed(1) : '—'}%) · target ${Math.round(conf * 100)}%` + (ivs.length ? `<br>Latest: (<span class="v">${f4(ivs[ivs.length - 1][0])}</span>, <span class="v">${f4(ivs[ivs.length - 1][1])}</span>)` : ''); fit(); };
  const add = k => { const se = sig / Math.sqrt(n), hw = z() * se; for (let j = 0; j < k; j++) { let s = 0; for (let i = 0; i < n; i++) s += mu + sig * randN(); const xb = s / n; ivs.push([xb - hw, xb + hw, xb]); } report(); };
  const reset = () => { mu = gv(root, 'im'); sig = gv(root, 'is'); ivs = []; report(); };
  onIn(root, ['im', 'is'], reset); wireSl(root, 'in', v => { n = v; ivs = []; report(); }); wireSeg(root, 'iC', v => { conf = +v; ivs = []; report(); });
  root.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const k = +b.dataset.i; k ? add(k) : reset(); });
  report();
  return { fit: report };
});

/* ---------- 12. Hypothesis test ---------- */
def('test', 'Hypothesis test', root => {
  const presets = [['Dec 2025 oil claim', 'prop', { p0: 0.2, n: 200, x: 22 }, 'lt', 0.01], ['Apr 2024 seeds', 'prop', { p0: 0.55, n: 220, x: 135 }, 'ne', 0.05], ['Apr 2022 chickens', 'mean', { m0: 1.75, s: 0.71, n: 100, xb: 1.891 }, 'gt', 0.01], ['Mock 3 batteries', 'mean', { m0: 107, s: 6.775, n: 40, xb: 104.5 }, 'lt', 0.01], ['Machine (notes)', 'mean', { m0: 50, s: 2.5, n: 50, xb: 51 }, 'gt', 0.05]];
  let kind = 'prop', tail = 'lt', alpha = 0.01;
  root.innerHTML = `<div class="sim"><div class="scope"><canvas id="hc"></canvas><div class="cap">Standard normal curve under H₀. Red: the rejection region (area α). White line: your test statistic. Lilac: the p-value area.</div></div><div class="panel"><h4>z-test</h4>
  ${seg('hK', [['mean', 'Mean (σ known / n ≥ 30)'], ['prop', 'Proportion']], kind)}
  <div class="nums" id="hM" style="margin-top:8px" hidden>${nums('hm0', 'μ₀ (H₀ value)', 50)}${nums('hs', 'σ (or s, large n)', 2.5, 'any', 0)}${nums('hn', 'n', 50, 1, 1)}${nums('hxb', 'sample mean x̄', 51)}</div>
  <div class="nums" id="hP" style="margin-top:8px">${nums('hp0', 'p₀ (H₀ value)', 0.2, 'any', 0)}${nums('hn2', 'n', 200, 1, 1)}${nums('hx', 'successes x', 22, 1, 0)}</div>
  <div style="margin-top:8px">${seg('hT', [['lt', 'H₁: <'], ['gt', 'H₁: >'], ['ne', 'H₁: ≠']], tail)}</div>
  <div style="margin-top:6px">${seg('hA', [['0.1', 'α = 10%'], ['0.05', '5%'], ['0.02', '2%'], ['0.01', '1%']], '0.01')}</div>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${presets.map((p, i) => `<button class="btn sm" data-h="${i}">${p[0]}</button>`).join('')}</div>
  <div class="readout" id="hOut" aria-live="polite"></div></div></div>
  <div class="simtext"><div class="note tip"><b>The five elements.</b> $H_0$ (with =), $H_1$ from the wording, the test statistic, the rejection region from $\\alpha$, and a conclusion in context. Rejecting a true $H_0$ is a Type I error, which happens with probability $\\alpha$: the red area.</div></div>`;
  const cv = $('#hc', root); let zst = 0;
  const crit = () => tail === 'ne' ? invPhi(1 - alpha / 2) : invPhi(1 - alpha);
  const fit = canvasFit(cv, .5, (ctx, W, H) => {
    const F = frame(ctx, [36, 8, W - 46, H - 28], [-4.2, 4.2], [0, 0.46], { xs: 1, xl: 'z' });
    const c = crit(), shade = (a, b, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(F.X(a), F.Y(0)); for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120; ctx.lineTo(F.X(x), F.Y(phi(x))); } ctx.lineTo(F.X(b), F.Y(0)); ctx.fill(); };
    if (tail === 'lt') shade(-4.2, -c, 'rgba(255,123,107,.45)'); else if (tail === 'gt') shade(c, 4.2, 'rgba(255,123,107,.45)'); else { shade(-4.2, -c, 'rgba(255,123,107,.45)'); shade(c, 4.2, 'rgba(255,123,107,.45)'); }
    const zc = Math.max(-4.2, Math.min(4.2, zst)); if (tail === 'lt') shade(-4.2, zc, 'rgba(196,167,255,.35)'); else if (tail === 'gt') shade(zc, 4.2, 'rgba(196,167,255,.35)'); else { shade(-4.2, -Math.abs(zc), 'rgba(196,167,255,.35)'); shade(Math.abs(zc), 4.2, 'rgba(196,167,255,.35)'); }
    curve(ctx, F, phi, -4.2, 4.2, OR, { n: 400 });
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(F.X(zc), F.Y(0)); ctx.lineTo(F.X(zc), F.Y(0.42)); ctx.stroke(); label(ctx, 'z = ' + zst.toFixed(2) + (Math.abs(zst) > 4.2 ? ' (off scale)' : ''), F.X(zc) + (zc > 2 ? -6 : 6), 14, '#fff', zc > 2 ? 'right' : 'left', 'top', true);
    [tail === 'lt' ? -c : c].concat(tail === 'ne' ? [-c] : []).forEach(v => label(ctx, (v > 0 ? '' : '−') + Math.abs(v).toFixed(3), F.X(v), F.Y(0.03), BAD, 'center', 'bottom'));
  });
  const upd = () => {
    let est, se, h0, txt;
    if (kind === 'mean') { const m0 = gv(root, 'hm0'), s = gv(root, 'hs'), n = gv(root, 'hn'), xb = gv(root, 'hxb'); se = s / Math.sqrt(n); zst = (xb - m0) / se; h0 = `μ = ${m0}`; txt = `z = (x̄ − μ₀)/(σ/√n) = (${xb} − ${m0}) / ${f4(se)}`; }
    else { const p0 = gv(root, 'hp0'), n = gv(root, 'hn2'), x = gv(root, 'hx'); const ph = x / n; se = Math.sqrt(p0 * (1 - p0) / n); zst = (ph - p0) / se; h0 = `p = ${p0}`; txt = `p̂ = ${x}/${n} = ${f4(ph)}; z = (p̂ − p₀)/√(p₀q₀/n) = (${f4(ph)} − ${p0}) / ${f4(se)}`; }
    const c = crit(), pv = tail === 'lt' ? Phi(zst) : tail === 'gt' ? 1 - Phi(zst) : 2 * (1 - Phi(Math.abs(zst))), rej = pv < alpha;
    const sym = { lt: '<', gt: '>', ne: '≠' }[tail];
    $('#hOut', root).innerHTML = `H₀: ${h0} &nbsp; H₁: ${h0.replace('=', sym)}<br>${txt} = <span class="v">${f4(zst)}</span><br>Critical value${tail === 'ne' ? 's' : ''}: <span class="v">${tail === 'ne' ? '±' : tail === 'lt' ? '−' : ''}${f4(c)}</span> · p-value <span class="v">${f4(pv)}</span><br>` + (rej ? `<span class="okchip">Reject H₀ at ${alpha * 100}%: evidence for H₁</span>` : `<span class="warnchip">Do not reject H₀ at ${alpha * 100}%: insufficient evidence</span>`);
    fit();
  };
  const vis = () => { $('#hM', root).hidden = kind !== 'mean'; $('#hP', root).hidden = kind !== 'prop'; };
  wireSeg(root, 'hK', v => { kind = v; vis(); upd(); }); wireSeg(root, 'hT', v => { tail = v; upd(); }); wireSeg(root, 'hA', v => { alpha = +v; upd(); });
  onIn(root, ['hm0', 'hs', 'hn', 'hxb', 'hp0', 'hn2', 'hx'], upd);
  const setSeg = (id, v) => root.querySelectorAll('#' + id + ' button').forEach(x => { x.classList.toggle('on', x.dataset.v === String(v)); x.setAttribute('aria-pressed', x.dataset.v === String(v)); });
  root.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { const [, k, d, t, a] = presets[+b.dataset.h]; kind = k; tail = t; alpha = a; if (k === 'mean') { $('#hm0', root).value = d.m0; $('#hs', root).value = d.s; $('#hn', root).value = d.n; $('#hxb', root).value = d.xb; } else { $('#hp0', root).value = d.p0; $('#hn2', root).value = d.n; $('#hx', root).value = d.x; } setSeg('hK', k); setSeg('hT', t); setSeg('hA', a); vis(); upd(); });
  vis(); upd();
  return { fit: upd };
});


const tutMd = t => String(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
function tutorial(view, id) {
  const T = (window.SIMTUT || {})[id]; if (!T) return;
  let open = true; try { open = localStorage.getItem('engm2280-tut-' + id) !== 'closed'; } catch (e) {}
  const html = `<details class="tut" ${open ? 'open' : ''}><summary><span>How to use this simulator</span><small>what it shows · what each control does · experiments to try</small></summary>
  <div class="tutb"><p class="tutw">${tutMd(T.what)}</p>
  <div class="tutg"><div><h5>The controls, and why you would change them</h5><ul>${T.controls.map(([a, b]) => `<li>${tutMd(a)}: ${tutMd(b)}</li>`).join('')}</ul></div>
  <div><h5>Try this, step by step</h5><ol>${T.tries.map(x => `<li>${tutMd(x)}</li>`).join('')}</ol></div></div>
  <button type="button" class="btn sm" id="tutSay">Read this aloud</button></div></details>`;
  view.insertAdjacentHTML('afterbegin', html);
  const d = view.querySelector('details.tut'); d.addEventListener('toggle', () => { try { localStorage.setItem('engm2280-tut-' + id, d.open ? 'open' : 'closed'); } catch (e) {} });
  const b = view.querySelector('#tutSay'); if (b) b.onclick = () => { if (typeof speak === 'function') speak('How to use this simulator. ' + T.what + ' The controls. ' + T.controls.map(([a, c]) => a + ': ' + c).join(' ') + ' Try this. ' + T.tries.join(' '), 'Simulator tutorial'); };
}
/* ================= controller ================= */
let built = null, inst = null;
const onResize = () => { if (inst && inst.fit) inst.fit(); };
const SIMS = window.SIMS = {
  list: DEFS.map(d => ({ id: d.id, name: d.name })), cur: 'desc',
  show() {
    const nav = document.getElementById('simNav'), view = document.getElementById('simView'); if (!nav || !view) return;
    if (!DEFS.some(d => d.id === SIMS.cur)) SIMS.cur = DEFS[0].id;
    nav.innerHTML = DEFS.map(d => `<button type="button" data-simgo="${d.id}" class="${d.id === SIMS.cur ? 'on' : ''}" aria-pressed="${d.id === SIMS.cur}">${d.name}</button>`).join('');
    nav.onclick = e => { const b = e.target.closest('[data-simgo]'); if (!b) return; SIMS.cur = b.dataset.simgo; SIMS.show(); };
    if (built !== SIMS.cur) { SIMS.hide(); built = SIMS.cur; view.innerHTML = ''; inst = DEFS.find(d => d.id === SIMS.cur).build(view); window.addEventListener('resize', onResize); tutorial(view, SIMS.cur); }
    requestAnimationFrame(onResize);
  },
  hide() { if (inst && inst.stop) inst.stop(); window.removeEventListener('resize', onResize); inst = null; built = null; }
};
})();

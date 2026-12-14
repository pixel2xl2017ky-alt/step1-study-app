// Draws question exhibits (graphs, EKG strips, patient charts, tables) as plain HTML and SVG.
// Everything is generated here, so there are no image files to license.
//
// A question can have  ex: [ ...exhibits ]  and each exhibit is one of:
//   {t:'table',  title, head:['Col 1','Col 2'], rows:[['a','b'], ...]}
//   {t:'record', title, sections:[{h:'Vital signs', rows:[['Pulse','88/min'], ...]}, ...]}   a patient chart
//   {t:'line',   title, x:{label,min,max,step?}, y:{label,min,max,step?},
//                series:[{name, pts:[[x,y], ...], dash?:true, dots?:true}], marks?:[{x,y,label}]}
//   {t:'bar',    title, cats:['A','B'], series:[{name, vals:[1,2]}], y:{label,min?,max,step?}}
//   {t:'ecg',    title?, rhythm, rate?, lead?, seed?}
//        rhythm: 'sinus','afib','flutter','av1','mobitz1','mobitz2','av3','vtach','vfib','torsades',
//                'stemi','peakedT','wpw','longqt','lbbb'
//   {t:'pedigree', title, people:[{id, g, x, sex:'m'|'f'|'u', a?:affected, c?:carrier dot, d?:deceased,
//                p?:proband arrow, note?:'text under symbol'}],
//                couples:[{m:id, f:id, kids:[ids], consang?:true}]}
//        g is the generation (1 = top) and x the column; partners sit in neighboring columns.
//   {t:'img', title, src:'images/file.jpg', alt, credit:'Author, licence, source link'}
//        Only openly licensed images (for example CC BY or CC BY-SA from Wikimedia Commons), always with credit.
//        Every image is listed in images/CREDITS.md too. Tap an image to see it full screen.
//   {t:'audio', title, src:'audio/file.mp3', where?:'Heard best at ...', credit}
//        A heart or lung sound with a play button. The clips in audio/ are simulated (made by
//        tools/make_sounds.py), so they have no licence limits; any real recording needs an open licence and credit.
window.renderExhibit = (function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fig = (title, body, cls = '') =>
    `<figure class="exh ${cls}">${title ? `<figcaption>${title}</figcaption>` : ''}${body}</figure>`;
  const INK = 'currentColor';
  const LINE = ['var(--blue)', 'var(--red)', 'var(--amber)', 'var(--ok)'];

  function ticks(min, max, step) {
    if (!step) {
      const raw = (max - min) / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / p;
      step = (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * p;
    }
    const out = [];
    for (let v = Math.ceil(min / step) * step; v <= max + step * 1e-6; v += step) out.push(+v.toFixed(6));
    return out;
  }
  const num = v => (Math.abs(v) >= 1000 ? v.toLocaleString('en-US') : String(v));

  function axes(W, H, m, x, y, sx, sy, xCats) {
    let s = '';
    for (const v of ticks(y.min ?? 0, y.max, y.step)) {
      const py = sy(v);
      s += `<line x1="${m.l}" x2="${W - m.r}" y1="${py}" y2="${py}" class="gl"/>` +
        `<text x="${m.l - 8}" y="${py + 4}" text-anchor="end">${num(v)}</text>`;
    }
    if (!xCats) for (const v of ticks(x.min, x.max, x.step)) {
      const px = sx(v);
      s += `<line x1="${px}" x2="${px}" y1="${H - m.b}" y2="${H - m.b + 5}" stroke="${INK}"/>` +
        `<text x="${px}" y="${H - m.b + 20}" text-anchor="middle">${num(v)}</text>`;
    }
    s += `<line x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}" stroke="${INK}"/>` +
      `<line x1="${m.l}" x2="${m.l}" y1="${m.t}" y2="${H - m.b}" stroke="${INK}"/>`;
    if (x.label) s += `<text x="${(m.l + W - m.r) / 2}" y="${H - 6}" text-anchor="middle" class="al">${esc(x.label)}</text>`;
    if (y.label) s += `<text transform="translate(16 ${(m.t + H - m.b) / 2}) rotate(-90)" text-anchor="middle" class="al">${esc(y.label)}</text>`;
    return s;
  }
  function legend(series, W) {
    if (series.length < 2) return '';
    return `<div class="leg">${series.map((s, i) =>
      `<span><svg width="28" height="10" aria-hidden="true"><line x1="0" x2="28" y1="5" y2="5" stroke="${LINE[i % 4]}" stroke-width="3" ${s.dash ? 'stroke-dasharray="6 4"' : ''}/></svg>${esc(s.name)}</span>`).join('')}</div>`;
  }

  function line(e) {
    const W = 560, H = 320, m = { l: 62, r: 18, t: 14, b: 50 };
    const ymin = e.y.min ?? 0;
    const sx = v => m.l + (v - e.x.min) / (e.x.max - e.x.min) * (W - m.l - m.r);
    const sy = v => H - m.b - (v - ymin) / (e.y.max - ymin) * (H - m.t - m.b);
    let s = axes(W, H, m, e.x, { ...e.y, min: ymin }, sx, sy);
    e.series.forEach((sr, i) => {
      const d = sr.pts.map((p, j) => (j ? 'L' : 'M') + sx(p[0]).toFixed(1) + ' ' + sy(p[1]).toFixed(1)).join(' ');
      s += `<path d="${d}" fill="none" stroke="${LINE[i % 4]}" stroke-width="2.5" stroke-linejoin="round" ${sr.dash ? 'stroke-dasharray="7 5"' : ''}/>`;
      if (sr.dots) for (const p of sr.pts) s += `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="3.5" fill="${LINE[i % 4]}"/>`;
    });
    for (const mk of e.marks || []) {
      s += `<circle cx="${sx(mk.x)}" cy="${sy(mk.y)}" r="5" fill="var(--bg)" stroke="${INK}" stroke-width="2"/>` +
        `<text x="${sx(mk.x) + 9}" y="${sy(mk.y) - 8}" class="mk">${esc(mk.label)}</text>`;
    }
    return fig(e.title, `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(e.title || 'Graph')}">${s}</svg>${legend(e.series)}`);
  }

  function bar(e) {
    const W = 560, H = 320, m = { l: 62, r: 18, t: 14, b: 56 };
    const ymin = e.y.min ?? 0, n = e.cats.length, k = e.series.length;
    const sy = v => H - m.b - (v - ymin) / (e.y.max - ymin) * (H - m.t - m.b);
    const gw = (W - m.l - m.r) / n, bw = Math.min(46, gw * 0.7 / k);
    let s = axes(W, H, m, { label: e.x?.label }, { ...e.y, min: ymin }, null, sy, true);
    e.cats.forEach((c, ci) => {
      const cx = m.l + gw * (ci + 0.5);
      e.series.forEach((sr, si) => {
        const v = sr.vals[ci], x = cx - (k * bw) / 2 + si * bw, y = sy(Math.max(v, ymin));
        s += `<rect x="${x + 1}" y="${y}" width="${bw - 2}" height="${sy(ymin) - y}" fill="${LINE[si % 4]}" rx="2"/>` +
          `<text x="${x + bw / 2}" y="${y - 5}" text-anchor="middle" class="vl">${num(v)}</text>`;
      });
      s += `<text x="${cx}" y="${H - m.b + 20}" text-anchor="middle">${esc(c)}</text>`;
    });
    const leg = k > 1 ? `<div class="leg">${e.series.map((sr, i) => `<span><i style="background:${LINE[i % 4]}"></i>${esc(sr.name)}</span>`).join('')}</div>` : '';
    return fig(e.title, `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(e.title || 'Bar graph')}">${s}</svg>${leg}`);
  }

  function table(e) {
    return fig(e.title, `<div class="tw"><table class="labs exh-t">${e.head ? `<thead><tr>${e.head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${e.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`);
  }

  function record(e) {
    return fig(e.title || 'Patient chart', e.sections.map(sc =>
      `<div class="rs"><h4>${sc.h}</h4>${sc.rows ? `<dl>${sc.rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>` : ''}${sc.text ? `<p>${sc.text}</p>` : ''}</div>`).join(''), 'rec');
  }

  // ---- EKG ----
  function rng(seed) { let a = seed >>> 0 || 1; return () => { a ^= a << 13; a ^= a >>> 17; a ^= a << 5; return ((a >>> 0) % 10000) / 10000 } }
  const g = (t, c, s) => Math.exp(-((t - c) * (t - c)) / (2 * s * s));
  function ecg(e) {
    const T = 6, FS = 400, r = rng(e.seed || 7), rate = e.rate || 75, rh = e.rhythm || 'sinus';
    const beats = [], ps = [];   // beats: {t, wide, pr, st, tAmp, tLate, delta}; ps: P-wave times without QRS
    const base = { wide: false, st: 0, tAmp: 0.3, tLate: 0, delta: false, invT: false };
    let wave = null;              // extra baseline function
    const sinus = (rr, pr, opt = {}) => { for (let t = 0.35; t < T; t += rr) beats.push({ ...base, t, pr, ...opt }) };
    switch (rh) {
      case 'afib': {
        let t = 0.2; while (t < T) { beats.push({ ...base, t, pr: null }); t += 0.38 + r() * 0.55 }
        const ph = [r() * 6, r() * 6, r() * 6];
        wave = t => 0.045 * Math.sin(2 * Math.PI * 6.3 * t + ph[0]) + 0.03 * Math.sin(2 * Math.PI * 8.9 * t + ph[1]) + 0.02 * Math.sin(2 * Math.PI * 4.1 * t + ph[2]);
        break;
      }
      case 'flutter': {
        const f = 0.2, ratio = e.ratio || 4;
        wave = t => -0.22 * (((t / f) % 1) < 0.75 ? ((t / f) % 1) / 0.75 : (1 - ((t / f) % 1)) / 0.25) + 0.11;
        for (let t = 0.3; t < T; t += f * ratio) beats.push({ ...base, t, pr: null });
        break;
      }
      case 'av1': sinus(60 / rate, 0.34); break;
      case 'mobitz1': {
        const rr = 60 / rate, prs = [0.18, 0.28, 0.34]; let i = 0;
        for (let p = 0.15; p < T; p += rr, i++) { const k = i % 4; if (k === 3) ps.push(p); else beats.push({ ...base, t: p + prs[k], pr: prs[k] }) }
        break;
      }
      case 'mobitz2': {
        const rr = 60 / rate; let i = 0;
        for (let p = 0.15; p < T; p += rr, i++) { if (i % 3 === 2) ps.push(p); else beats.push({ ...base, t: p + 0.18, pr: 0.18, wide: true, tAmp: -0.25 }) }
        break;
      }
      case 'av3': {
        for (let p = 0.1; p < T; p += 60 / 85) ps.push(p);
        for (let t = 0.6; t < T; t += 60 / 36) beats.push({ ...base, t, pr: null, wide: true, tAmp: -0.35 });
        break;
      }
      case 'vtach': for (let t = 0.2; t < T; t += 60 / (e.rate || 170)) beats.push({ ...base, t, pr: null, wide: true, vt: true, tAmp: -0.5 }); break;
      case 'lbbb': sinus(60 / rate, 0.16, { wide: true, tAmp: -0.3 }); break;
      case 'stemi': sinus(60 / rate, 0.16, { st: 0.32, tAmp: 0.45 }); break;
      case 'peakedT': sinus(60 / rate, 0.16, { tAmp: 0.95, tNarrow: true }); break;
      case 'wpw': sinus(60 / rate, 0.09, { delta: true }); break;
      case 'longqt': sinus(60 / rate, 0.16, { tLate: 0.2 }); break;
      case 'vfib': case 'torsades': break;
      default: sinus(60 / rate, 0.16);
    }
    const y = new Float32Array(T * FS);
    for (let i = 0; i < y.length; i++) {
      const t = i / FS; let v = wave ? wave(t) : 0;
      if (rh === 'vfib') v = 0.5 * Math.sin(2 * Math.PI * 5.1 * t) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 0.7 * t)) + 0.25 * Math.sin(2 * Math.PI * 7.7 * t + 1);
      if (rh === 'torsades') v = 1.1 * Math.sin(2 * Math.PI * 4 * t) * Math.sin(Math.PI * t / 1.6);
      for (const p of ps) v += 0.15 * g(t, p, 0.025);
      for (const b of beats) {
        const d = t - b.t; if (d < -0.5 || d > 0.8) continue;
        if (b.pr != null) v += 0.15 * g(t, b.t - b.pr, 0.025);
        if (b.vt) { v += 1.3 * g(d, 0, 0.045) - 0.5 * g(d, 0.09, 0.05) + b.tAmp * g(d, 0.24, 0.06); continue }
        if (b.wide) v += -0.08 * g(d, -0.04, 0.012) + 1.0 * g(d, 0, 0.03) + 0.4 * g(d, 0.06, 0.03);
        else v += (b.delta ? 0 : -0.1 * g(d, -0.022, 0.008)) + 1.25 * g(d, 0, 0.011) - (b.st ? 0 : 0.28 * g(d, 0.026, 0.01));
        if (b.delta) v += 0.45 * (d > -0.08 && d < 0.01 ? Math.min(1, (d + 0.08) / 0.08) : 0) * (d < 0.01 ? 1 : 0);
        if (b.st) v += b.st * (d > 0.012 && d < 0.22 ? 1 : d >= 0.22 && d < 0.34 ? 1 - (d - 0.22) / 0.12 : 0);
        v += b.tAmp * g(d, 0.28 + (b.tLate || 0) + (b.wide ? 0.04 : 0), b.tNarrow ? 0.03 : 0.045);
      }
      y[i] = v;
    }
    // 25 mm/s, 10 mm/mV, 5 px per mm
    const PX = 5, W = T * 25 * PX, H = 4 * 10 * PX, mid = H * 0.62;
    let grid = '';
    for (let x = 0; x <= W; x += PX) grid += `<line x1="${x}" x2="${x}" y1="0" y2="${H}" class="${x % (5 * PX) ? 'g1' : 'g5'}"/>`;
    for (let yy = 0; yy <= H; yy += PX) grid += `<line x1="0" x2="${W}" y1="${yy}" y2="${yy}" class="${yy % (5 * PX) ? 'g1' : 'g5'}"/>`;
    let d = '';
    for (let i = 0; i < y.length; i += 2) d += (i ? 'L' : 'M') + (i / FS * 25 * PX).toFixed(1) + ' ' + (mid - y[i] * 10 * PX).toFixed(1);
    const svg = `<svg viewBox="0 0 ${W} ${H}" class="ecg" role="img" aria-label="Rhythm strip, lead ${esc(e.lead || 'II')}">${grid}<path d="${d}" fill="none" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/><text x="8" y="18" class="ld">${esc(e.lead || 'II')}</text></svg>`;
    return fig(e.title || `Rhythm strip (lead ${esc(e.lead || 'II')}, 25 mm/s)`, `<div class="tw">${svg}</div>`, 'ecgf');
  }

  // ---- Pedigree ----
  function pedigree(e) {
    const DX = 64, DY = 96, S = 30, h = S / 2, ml = 44, mt = 30;
    const P = {}; e.people.forEach(p => P[p.id] = p);
    const maxX = Math.max(...e.people.map(p => p.x)), maxG = Math.max(...e.people.map(p => p.g));
    const W = ml + maxX * DX + 40, H = mt + (maxG - 1) * DY + S + 40;
    const cx = p => ml + (p.x - 0.5) * DX, cy = p => mt + (p.g - 1) * DY + h;
    let s = '';
    for (const c of e.couples || []) {
      const m = P[c.m], f = P[c.f], y = cy(m), x1 = Math.min(cx(m), cx(f)) + h, x2 = Math.max(cx(m), cx(f)) - h;
      s += c.consang ? `<line x1="${x1}" x2="${x2}" y1="${y - 3}" y2="${y - 3}" class="pl"/><line x1="${x1}" x2="${x2}" y1="${y + 3}" y2="${y + 3}" class="pl"/>`
        : `<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" class="pl"/>`;
      const kids = (c.kids || []).map(k => P[k]);
      if (!kids.length) continue;
      const mx = (cx(m) + cx(f)) / 2, sy = cy(kids[0]) - h - 26;
      const xs = kids.map(cx).concat(mx);
      s += `<line x1="${mx}" x2="${mx}" y1="${y}" y2="${sy}" class="pl"/><line x1="${Math.min(...xs)}" x2="${Math.max(...xs)}" y1="${sy}" y2="${sy}" class="pl"/>`;
      for (const k of kids) s += `<line x1="${cx(k)}" x2="${cx(k)}" y1="${sy}" y2="${cy(k) - h}" class="pl"/>`;
    }
    const gens = [...new Set(e.people.map(p => p.g))].sort();
    const ROM = ['I', 'II', 'III', 'IV', 'V'];
    for (const g of gens) s += `<text x="8" y="${mt + (g - 1) * DY + h + 5}" class="al">${ROM[g - 1]}</text>`;
    for (const p of e.people) {
      const x = cx(p), y = cy(p), fill = p.a ? 'var(--ink)' : 'var(--bg)';
      s += p.sex === 'm' ? `<rect x="${x - h}" y="${y - h}" width="${S}" height="${S}" fill="${fill}" class="ps"/>`
        : p.sex === 'f' ? `<circle cx="${x}" cy="${y}" r="${h}" fill="${fill}" class="ps"/>`
        : `<path d="M${x} ${y - h - 2}L${x + h + 2} ${y}L${x} ${y + h + 2}L${x - h - 2} ${y}Z" fill="${fill}" class="ps"/>`;
      if (p.c) s += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--ink)"/>`;
      if (p.d) s += `<line x1="${x - h - 4}" y1="${y + h + 4}" x2="${x + h + 4}" y2="${y - h - 4}" class="pl"/>`;
      if (p.p) s += `<path d="M${x - h - 22} ${y + h + 14}L${x - h - 4} ${y + h - 2}" class="pl"/><path d="M${x - h - 4} ${y + h - 2}l-9 2l5 5z" fill="var(--ink)"/>`;
      if (p.note) s += `<text x="${x}" y="${y + h + 22}" text-anchor="middle" class="pn">${esc(p.note)}</text>`;
    }
    const used = { a: e.people.some(p => p.a), c: e.people.some(p => p.c), d: e.people.some(p => p.d), p: e.people.some(p => p.p) };
    const key = [used.a && 'Filled: affected', used.c && 'Dot: carrier', used.d && 'Slash: deceased', used.p && 'Arrow: the patient', 'Square: male', 'Circle: female', e.people.some(p => p.sex === 'u') && 'Diamond: sex not stated'].filter(Boolean).join(' · ');
    return fig(e.title || 'Family pedigree', `<div class="tw"><svg viewBox="0 0 ${W} ${H}" style="max-width:${W}px" class="ped" role="img" aria-label="${esc(e.title || 'Family pedigree')}">${s}</svg></div><p class="small pk">${key}</p>`);
  }

  // ---- Image (openly licensed only) ----
  function img(e) {
    return fig(e.title, `<img class="exh-img" src="${esc(e.src)}" alt="${esc(e.alt || e.title || '')}" loading="lazy" title="Tap to enlarge"><p class="small pk">Image: ${e.credit}</p>`);
  }

  // ---- Heart and lung sounds ----
  function audio(e) {
    return fig(e.title, `<div class="aud"><button type="button" class="btn aud-play" data-src="${esc(e.src)}" aria-label="Play sound: ${esc(e.title || '')}"><span class="aud-ic" aria-hidden="true">▶</span> <span class="aud-tx">Play sound</span></button>` +
      `<span class="aud-bar" aria-hidden="true"><i></i></span></div>` +
      `${e.where ? `<p class="small pk">${esc(e.where)}</p>` : ''}<p class="small pk">Headphones help${/heart/i.test(e.title || '') ? ': heart sounds are low-pitched' : ''}. Sound: ${e.credit}</p>`, 'audio');
  }

  // One shared player. The clip is loaded as a blob so it plays offline from the saved copy on every browser.
  let player = null, playing = null;
  const blobs = {};
  function setBtn(b, on) {
    b.querySelector('.aud-ic').textContent = on ? '❚❚' : '▶';
    b.querySelector('.aud-tx').textContent = on ? 'Pause' : 'Play sound';
  }
  function stop() {
    if (player) player.pause();
    if (playing) { setBtn(playing, false); playing.parentNode.querySelector('.aud-bar i').style.width = '0'; }
    playing = null;
  }
  async function toggle(b) {
    if (playing === b) { stop(); return; }
    stop();
    const src = b.dataset.src;
    playing = b; setBtn(b, true);
    try {
      if (!blobs[src]) {
        const r = await fetch(src);
        if (!r.ok) throw new Error(r.status);
        blobs[src] = URL.createObjectURL(await r.blob());
      }
      if (playing !== b) return;
      if (!player) {
        player = new Audio();
        player.addEventListener('timeupdate', () => {
          if (!playing) return;
          if (!playing.isConnected) { stop(); return; }   // the question changed
          const bar = playing.parentNode.querySelector('.aud-bar i');
          bar.style.width = (100 * player.currentTime / (player.duration || 1)) + '%';
        });
        player.addEventListener('ended', stop);
      }
      player.src = blobs[src];
      player.currentTime = 0;
      await player.play();
    } catch (err) {
      stop();
      b.querySelector('.aud-tx').textContent = 'Sound unavailable';
    }
  }

  // Full-screen view for images.
  function zoom(im) {
    const d = document.createElement('div');
    d.className = 'zoom';
    d.innerHTML = `<img src="${esc(im.getAttribute('src'))}" alt="${esc(im.alt)}"><p>Tap anywhere to close</p>`;
    d.addEventListener('click', () => d.remove());
    document.body.appendChild(d);
  }

  // Capture phase, so the question screen's own button handler never sees these clicks.
  document.addEventListener('click', ev => {
    const b = ev.target.closest && ev.target.closest('.aud-play');
    if (b) { ev.stopPropagation(); ev.preventDefault(); toggle(b); return; }
    const im = ev.target.closest && ev.target.closest('img.exh-img');
    if (im) { ev.stopPropagation(); zoom(im); }
  }, true);
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') document.querySelectorAll('.zoom').forEach(z => z.remove()); });

  const R = { line, bar, table, record, ecg, pedigree, img, audio };
  return e => (R[e.t] ? R[e.t](e) : '');
})();

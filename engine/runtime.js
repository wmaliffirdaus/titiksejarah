// Titik Sejarah – deterministic doodle animation runtime.
// The page is driven frame by frame: TS.seek(t) puts every element in its exact state for time t.
import { D, C, setSeed } from './doodles.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const easeOut = (p) => 1 - Math.pow(1 - p, 3);
const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const backOut = (p) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };

const DEFAULT_DUR = { fade: 0.45, pop: 0.5, slideL: 0.55, slideR: 0.55, slideU: 0.55, slideD: 0.55, draw: 1.3, wipe: 0.9, wipeD: 0.8, stamp: 0.35, zoom: 0.6, none: 0.01 };
const DEFAULT_SFX = { draw: 'pencil', pop: 'pop', stamp: 'stamp', wipe: 'scribble', slideL: 'swish', slideR: 'swish', slideU: 'swish', slideD: 'swish' };
const TR = 0.55; // scene transition length (s)

export function fmt(s) {
  return String(s)
    .replace(/\*\*(.+?)\*\*/g, '<span class="hl">$1</span>')
    .replace(/~~(.+?)~~/g, '<span class="red">$1</span>')
    .replace(/\n/g, '<br>');
}

const state = { scenes: [], subs: [], caps: [], duration: 0, events: [], header: null, stage: null, chrome: null, land: null, yt: false, W: 1080, H: 1920, hdrKey: null };

function makeSceneAPI(sc, tl) {
  const recs = sc.recs;
  const cue = (o) => {
    let at = o.at ?? 0;
    let base;
    if (at === 'start') base = tl.start + 0.35;
    else if (at === 'end') base = tl.end - 0.05;
    else {
      const k = Math.min(Math.floor(at), tl.lineStarts.length - 1);
      const frac = at - Math.floor(at); // 2.5 = halfway through line 2
      base = tl.lineStarts[k] + frac * (tl.lineEnds[k] - tl.lineStarts[k]);
    }
    return base + (o.d || 0);
  };
  const cueOf = (v) => (v == null ? null : typeof v === 'object' ? cue(v) : cue({ at: v }));
  const S = {
    tl,
    cue: cueOf,
    bg(name) { sc.div.className = 'scene bg-' + name; },
    add(html, o = {}) {
      const el = document.createElement('div');
      el.className = 'el' + (o.cls ? ' ' + o.cls : '');
      el.innerHTML = html;
      const w = o.w ?? null;
      if (w != null) el.style.width = w + 'px';
      if (o.h != null) el.style.height = o.h + 'px';
      let x = o.x ?? 0;
      if (o.cx != null && w != null) x = o.cx - w / 2;
      el.style.left = x + 'px';
      el.style.top = (o.y ?? 0) + 'px';
      if (o.z) el.style.zIndex = o.z;
      if (o.align) el.style.textAlign = o.align;
      if (o.style) el.setAttribute('style', el.getAttribute('style') + ';' + o.style);
      sc.div.appendChild(el);
      const anim = o.anim || 'fade';
      const r = {
        el, anim, t0: cue(o), dur: o.dur ?? DEFAULT_DUR[anim] ?? 0.5,
        rot: o.rot || 0, tOut: cueOf(o.out), pulses: (o.pulse || []).map(cueOf),
        sfx: o.sfx === undefined ? DEFAULT_SFX[anim] : o.sfx, origin: o.origin,
        label: o.label || null, paths: null, fills: null,
      };
      if (o.origin) el.style.transformOrigin = o.origin;
      if (anim === 'draw') {
        r.paths = []; r.fills = [];
        el.querySelectorAll('path,line,polyline,circle,ellipse,rect,polygon').forEach((p) => {
          const stroke = p.getAttribute('stroke');
          const fill = p.getAttribute('fill');
          if (stroke && stroke !== 'none' && p.getAttribute('data-nodraw') == null) {
            let len = 0;
            try { len = p.getTotalLength(); } catch (e) { len = 0; }
            if (len > 0) { r.paths.push({ p, len }); p.style.strokeDasharray = len + ' ' + len; }
          }
          if (fill && fill !== 'none' && (!stroke || stroke === 'none')) r.fills.push(p);
        });
        el.querySelectorAll('text,image,.fadein').forEach((p) => r.fills.push(p));
      }
      recs.push(r);
      return el;
    },
    text(str, o = {}) {
      return S.add(`<div class="t-${o.size || 'body'}">${fmt(str)}</div>`, { anim: 'wipe', ...o });
    },
    svg(markup, o = {}) { return S.add(markup, { anim: 'draw', ...o }); },
    card(html, o = {}) {
      const cls = ['card', o.color || '', o.tear ? 'tear' : '', o.notape ? 'notape' : ''].join(' ');
      const wrap = o.tear ? 'filter:drop-shadow(6px 7px 0 rgba(23,44,99,.85));' : '';
      return S.add(`<div class="${cls}" style="${o.pad ? 'padding:' + o.pad : ''}">${html}</div>`, { anim: 'pop', ...o, style: wrap + (o.style || '') });
    },
    img(src, o = {}) {
      return S.add(`<div class="sticker"><img src="${src}"></div>`, { anim: 'pop', ...o });
    },
    mascot(o = {}) {
      const w = o.w || 300;
      const el = S.add(`<div class="sticker" style="border-radius:0"><img src="../assets/brand/titik-sejarah-dp-square.jpg"></div>`, { anim: 'pop', sfx: 'pop', ...o, w });
      if (o.say) {
        const bw = o.bw || 520;
        const bx = o.bx ?? ((o.x ?? 0) + w + 20);
        const by = o.by ?? ((o.y ?? 0) + 30);
        S.add(`<div class="bubble">${fmt(o.say)}</div>`, { anim: 'pop', x: bx, y: by, w: bw, at: o.at, d: (o.d || 0) + 0.35, out: o.out, sfx: false });
      }
      return el;
    },
    map(opts, o = {}) {
      const m = D.map({ ...opts, land: state.land });
      const x0 = o.x ?? 60, y0 = o.y ?? 300, w = o.w ?? 960;
      S.svg(m.svg, { anim: 'draw', dur: 1.6, sfx: 'pencil', ...o, x: x0, y: y0, w });
      const k = w / m.w;
      const at = (lon, lat) => { const [px, py] = m.proj([lon, lat]); return [x0 + px * k, y0 + py * k]; };
      return at;
    },
    pin(at, lon, lat, label, o = {}) {
      const [px, py] = at(lon, lat);
      const color = o.color || C.red;
      const s = o.size || 1;
      const lab = label ? `<div class="t-label" style="position:absolute;left:${o.left ? 'auto' : 46 * s + 'px'};right:${o.left ? 46 * s + 'px' : 'auto'};top:${-6 * s}px;white-space:nowrap;font-size:${o.fs || 44}px;text-shadow:0 0 6px #fff,0 0 6px #fff,0 0 10px #fff,0 0 10px #fff">${fmt(label)}</div>` : '';
      return S.add(`<div style="position:relative;width:${48 * s}px;height:${64 * s}px">${D.pinSVG(color, s)}${lab}</div>`, { anim: 'pop', x: px - 24 * s, y: py - 62 * s, w: 48 * s, ...o, origin: '50% 100%' });
    },
    arrow(x1, y1, x2, y2, o = {}) {
      const minx = Math.min(x1, x2) - 40, miny = Math.min(y1, y2) - 40;
      const w = Math.abs(x2 - x1) + 80, h = Math.abs(y2 - y1) + 80;
      const svg = D.arrow(x1 - minx, y1 - miny, x2 - minx, y2 - miny, { w, h, ...o });
      const ael = S.svg(svg, { x: minx, y: miny, w, dur: 0.6, sfx: o.sfx === undefined ? false : o.sfx, ...o });
      ael.dataset.kind = 'arrow';
      return ael;
    },
    endCard(o = {}) { (state.yt ? buildEndCardYT : buildEndCard)(S, o); },
    illus(o = {}) { return S.add('<span class="twtag">ILUSTRASI</span>', { anim: 'fade', sfx: false, ...o }); },
    tag(name, sub, o = {}) { return S.add(`<div class="ntag"><div class="n">${name}</div>${sub ? `<div class="s">${sub}</div>` : ''}</div>`, { anim: 'pop', sfx: false, ...o }); },
    stamp(txt, o = {}) { return S.add(`<span class="rstamp" style="${o.fs ? 'font-size:' + o.fs + 'px' : ''}">${txt}</span>`, { anim: 'stamp', sfx: 'stamp', rot: -5, ...o }); },
  };
  return S;
}

function buildEndCard(S, o) {
  S.bg('lined');
  // sunburst
  S.add(D.burst(), { anim: 'fade', at: 'start', d: -0.3, x: -460, y: -60, w: 2000, dur: 0.8, sfx: false, cls: 'burst' });
  // exact official profile picture, unaltered, centred
  S.add(`<div style="background:#fff;border:6px solid #172C63;box-shadow:12px 14px 0 #172C63;width:640px"><img src="../assets/brand/titik-sejarah-dp-square.jpg" style="display:block;width:640px;height:auto"></div>`,
    { anim: 'zoom', at: 'start', d: -0.2, dur: 0.9, x: 214, y: 280, w: 652, sfx: false });
  S.add(`<div class="t-title" style="font-size:112px;text-align:center;letter-spacing:2px">TITIK <span class="red">SEJARAH</span></div>`,
    { anim: 'pop', at: 'start', d: 0.35, x: 40, y: 1000, w: 1000, sfx: 'pop' });
  S.add(`<div style="font-family:Caveat;font-weight:700;font-size:62px;text-align:center;color:#172C63">“Kenali sejarah, fahami masa kini.”</div>`,
    { anim: 'wipe', at: 'start', d: 0.75, x: 40, y: 1135, w: 1000, sfx: false });
  S.add(`<div style="text-align:center"><span style="display:inline-block;background:#C93436;color:#FFFDF7;border:4px solid #172C63;border-radius:999px;padding:12px 30px;font-family:Marker;font-size:33px;white-space:nowrap;box-shadow:6px 7px 0 #172C63">＋ Follow untuk lebih banyak ilmu sejarah.</span></div>`,
    { anim: 'pop', at: 'start', d: 1.15, x: 40, y: 1245, w: 1000, sfx: false });
}

function buildEndCardYT(S) {
  S.bg('lined');
  S.add(D.burst(), { anim: 'fade', at: 'start', d: -0.3, x: -40, y: -460, w: 2000, dur: 0.8, sfx: false, cls: 'burst' });
  S.add(`<div style="background:#fff;border:6px solid #172C63;box-shadow:12px 14px 0 #172C63;width:560px"><img src="../assets/brand/titik-sejarah-dp-square.jpg" style="display:block;width:560px;height:auto"></div>`,
    { anim: 'zoom', at: 'start', d: -0.2, dur: 0.9, x: 200, y: 250, w: 572, sfx: false });
  S.add(`<div class="t-title" style="font-size:104px;letter-spacing:2px;white-space:nowrap">TITIK <span class="red">SEJARAH</span></div>`, { anim: 'pop', at: 'start', d: 0.35, x: 880, y: 340, w: 980, sfx: 'pop' });
  S.add(`<div style="font-family:Caveat;font-weight:700;font-size:68px;color:#172C63">“Kenali sejarah, fahami masa kini.”</div>`, { anim: 'wipe', at: 'start', d: 0.75, x: 890, y: 500, w: 980, sfx: false });
  S.add(`<span style="display:inline-block;background:#C93436;color:#FFFDF7;border:4px solid #172C63;border-radius:999px;padding:14px 34px;font-family:Marker;font-size:38px;white-space:nowrap;box-shadow:6px 7px 0 #172C63">＋ Subscribe untuk lebih banyak ilmu sejarah.</span>`, { anim: 'pop', at: 'start', d: 1.15, x: 890, y: 640, w: 980, sfx: false });
}

// ---------- widescreen (16:9) layout: fold a 9:16 scene into two balanced panels ----------
const YT = { top: 150, bottom: 925, left: 70, right: 1850, gap: 60, maxScale: 1.15 };
function foldLayout(sc) {
  const div = sc.div;
  div.style.display = 'block';
  const items = sc.recs.map((r) => ({ r, el: r.el, x: r.el.offsetLeft, y: r.el.offsetTop, w: r.el.offsetWidth, h: r.el.offsetHeight }))
    .filter((i) => i.w > 0 && i.h > 0);
  div.style.display = 'none';
  if (!items.length) return;
  const bbox = (arr) => { const x0 = Math.min(...arr.map((i) => i.x)), y0 = Math.min(...arr.map((i) => i.y)), x1 = Math.max(...arr.map((i) => i.x + i.w)), y1 = Math.max(...arr.map((i) => i.y + i.h)); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
  const all = bbox(items);
  const PH = YT.bottom - YT.top, FULLW = YT.right - YT.left, PW = (FULLW - YT.gap) / 2;
  const wrap = (arr, cx, cy, s) => {
    const b = bbox(arr);
    const g = document.createElement('div');
    g.style.cssText = `position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0;transform:translate(${(cx - s * (b.x + b.w / 2)).toFixed(1)}px,${(cy - s * (b.y + b.h / 2)).toFixed(1)}px) scale(${s.toFixed(4)})`;
    div.appendChild(g);
    for (const i of arr) g.appendChild(i.el);
  };
  const cy = (YT.top + YT.bottom) / 2;
  // short scenes: one centred column, enlarged
  const s1 = Math.min(YT.maxScale, PH / all.h, FULLW / all.w);
  if (all.h * Math.min(YT.maxScale, FULLW / all.w) <= PH || sc.fold === false) { wrap(items, 960, cy, s1); return; }
  // choose the split line that cuts through the fewest / smallest elements and balances the two halves
  let best = null;
  for (let y = all.y + all.h * 0.28; y <= all.y + all.h * 0.72; y += 8) {
    let cross = 0;
    for (const i of items) if (i.y < y - 4 && i.y + i.h > y + 4 && i.el.dataset.kind !== 'arrow') cross += Math.sqrt(i.w * i.h);
    const L = items.filter((i) => i.y + i.h / 2 < y), R = items.filter((i) => i.y + i.h / 2 >= y);
    if (!L.length || !R.length) continue;
    const hl = bbox(L).h, hr = bbox(R).h;
    const cost = cross * 6 + Math.abs(hl - hr) + Math.max(hl, hr) * 0.5;
    if (!best || cost < best.cost) best = { y, cost, L, R };
  }
  if (!best) { wrap(items, 960, cy, s1); return; }
  // arrows that would point from one panel into the other are dropped
  for (const i of items) if (i.el.dataset.kind === 'arrow' && i.y < best.y - 10 && i.y + i.h > best.y + 10) i.el.style.display = 'none';
  const bl = bbox(best.L), br = bbox(best.R);
  const s = Math.min(YT.maxScale, PW / Math.max(bl.w, br.w), PH / Math.max(bl.h, br.h));
  wrap(best.L, YT.left + PW / 2, cy, s);
  wrap(best.R, YT.right - PW / 2, cy, s);
}

async function loadLand() {
  const topo = await (await fetch('../node_modules/world-atlas/land-50m.json')).json();
  state.land = window.topojson.feature(topo, topo.objects.land);
}

function setHeader(h) {
  const key = h.chip + '|' + h.sub;
  if (state.hdrKey === key) return;
  state.hdrKey = key;
  state.chrome.querySelector('#hdr .chip').textContent = h.chip;
  state.chrome.querySelector('#hdr .sub').textContent = h.sub;
}
function buildChrome() {
  const c = document.createElement('div');
  c.id = 'chrome';
  c.innerHTML = `<div id="hdr"><div class="chip"></div><div class="sub"></div></div>
  <div id="brand"><div class="dot"></div><div>TITIK<br><span style="color:#C93436">SEJARAH</span></div></div>
  <div id="prog"><i></i></div>
  <div id="subs"></div><div id="src"></div>`;
  state.stage.appendChild(c);
  state.chrome = c;
  setHeader(state.header);
  c.querySelector('#brand div:last-child').style.lineHeight = '0.95';
}

function applyRec(r, t) {
  const el = r.el;
  if (t < r.t0) {
    if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden';
    return 'h';
  }
  el.style.visibility = 'visible';
  const p = clamp((t - r.t0) / r.dur);
  const e = easeOut(p);
  let op = 1, tx = 0, ty = 0, sc = 1, rot = r.rot, clip = null;
  switch (r.anim) {
    case 'fade': op = e; break;
    case 'pop': sc = 0.35 + 0.65 * backOut(p); op = clamp(p * 3); break;
    case 'slideL': tx = -140 * (1 - e); op = clamp(p * 2); break;
    case 'slideR': tx = 140 * (1 - e); op = clamp(p * 2); break;
    case 'slideU': ty = 120 * (1 - e); op = clamp(p * 2); break;
    case 'slideD': ty = -120 * (1 - e); op = clamp(p * 2); break;
    case 'stamp': sc = 1.9 - 0.9 * e; op = clamp(p * 4); rot += -12 * (1 - e); break;
    case 'zoom': sc = 0.82 + 0.18 * e; op = clamp(p * 1.6); break;
    case 'wipe': clip = `inset(-20px ${((1 - easeInOut(p)) * 100).toFixed(2)}% -20px -20px)`; break;
    case 'wipeD': clip = `inset(-20px -20px ${((1 - easeInOut(p)) * 100).toFixed(2)}% -20px)`; break;
    case 'draw': {
      const pd = easeInOut(clamp(p / 0.78));
      for (const { p: path, len } of r.paths) path.style.strokeDashoffset = (len * (1 - pd)).toFixed(1);
      const pf = clamp((p - 0.45) / 0.55);
      for (const f of r.fills) f.style.opacity = pf.toFixed(3);
      break;
    }
    default: break;
  }
  let pulsing = false;
  for (const pt of r.pulses) {
    if (t >= pt && t <= pt + 0.7) { const q = (t - pt) / 0.7; sc *= 1 + 0.12 * Math.sin(Math.PI * q); pulsing = true; }
  }
  let exiting = false;
  if (r.tOut != null && t >= r.tOut) {
    const q = clamp((t - r.tOut) / 0.35);
    op *= 1 - q; sc *= 1 - 0.08 * q; exiting = q < 1;
    if (q >= 1) { el.style.visibility = 'hidden'; return 'x'; }
  }
  el.style.opacity = op.toFixed(3);
  el.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
  el.style.clipPath = clip || '';
  if (p >= 1 && !pulsing && !exiting) return 'D';
  return p.toFixed(3) + (pulsing ? 'p' + sc.toFixed(3) : '') + (exiting ? 'e' + op.toFixed(3) : '');
}

function applyTransition(cur, prev, p, kind) {
  const e = easeInOut(p);
  const reset = (d) => { d.style.transform = ''; d.style.opacity = ''; d.style.clipPath = ''; d.style.zIndex = ''; d.style.boxShadow = ''; };
  reset(cur.div); if (prev) reset(prev.div);
  if (!prev || p >= 1) return;
  switch (kind) {
    case 'flip':
      prev.div.style.zIndex = 2; cur.div.style.zIndex = 1;
      prev.div.style.transform = `translateX(${(-e * (state.W + 100)).toFixed(1)}px) rotate(${(-e * 9).toFixed(2)}deg)`;
      prev.div.style.boxShadow = '20px 0 40px rgba(0,0,0,.25)';
      break;
    case 'slideUp':
      cur.div.style.zIndex = 2; prev.div.style.zIndex = 1;
      cur.div.style.transform = `translateY(${((1 - e) * state.H).toFixed(1)}px)`;
      prev.div.style.transform = `translateY(${(-e * 300).toFixed(1)}px)`;
      break;
    case 'zoom':
      cur.div.style.zIndex = 2; prev.div.style.zIndex = 1;
      cur.div.style.transform = `scale(${(1.18 - 0.18 * e).toFixed(4)})`;
      cur.div.style.opacity = e.toFixed(3);
      break;
    case 'wipe':
      cur.div.style.zIndex = 2; prev.div.style.zIndex = 1;
      cur.div.style.clipPath = `inset(0 ${((1 - e) * 100).toFixed(2)}% 0 0)`;
      break;
    case 'paper':
    default:
      cur.div.style.zIndex = 2; prev.div.style.zIndex = 1;
      cur.div.style.transform = `translateX(${((1 - e) * (state.W + 70)).toFixed(1)}px) rotate(${((1 - e) * 7).toFixed(2)}deg)`;
      cur.div.style.boxShadow = '-18px 0 40px rgba(0,0,0,.22)';
      break;
  }
}

let wipeBand = null;

export const TS = {
  fmt, D, C,
  async load(tl) {
    state.stage = document.getElementById('stage');
    state.duration = tl.duration;
    state.subs = tl.subs;
    state.caps = tl.caps || [];
    state.header = tl.header;
    state.yt = tl.layout === 'yt';
    if (state.yt) { state.W = 1920; state.H = 1080; document.body.classList.add('yt'); window.TS_MODE = 'yt'; }
    await document.fonts.ready;
    await loadLand();
    const mod = await import(tl.episodeUrl + '?v=' + Date.now());
    const ep = mod.default;
    setSeed(1);
    const toFold = [];
    tl.scenes.forEach((stl, i) => {
      const def = ep.scenes[i];
      const div = document.createElement('div');
      div.className = 'scene bg-' + (def.bg || 'lined');
      div.style.display = 'none';
      state.stage.appendChild(div);
      const sc = { div, recs: [], src: stl.src, start: stl.start, end: stl.end, tr: def.transition || (i === 0 ? 'none' : 'paper'), chrome: def.chrome !== false, id: def.id, header: def.header || tl.header, fold: def.fold };
      state.scenes.push(sc);
      const S = makeSceneAPI(sc, stl);
      def.draw(S, TS);
      if (state.yt && !def.native && def.id !== 'akhir') toFold.push(sc);
    });
    buildChrome();
    wipeBand = document.createElement('div');
    wipeBand.style.cssText = `position:absolute;top:-100px;width:150px;height:${state.H + 200}px;background:#F5C928;border-left:6px solid #172C63;border-right:6px solid #172C63;z-index:5;visibility:hidden;transform:skewX(-8deg)`;
    state.stage.appendChild(wipeBand);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const imgs = [...document.images];
    await Promise.all(imgs.map((im) => (im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; }))));
    // widescreen layout runs after images load, so the mascot sticker is measured at its real size
    for (const sc of toFold) foldLayout(sc);
    return true;
  },
  events() {
    const ev = [];
    state.scenes.forEach((sc, i) => {
      if (i > 0 && sc.tr !== 'none') ev.push({ t: sc.start, sfx: sc.tr === 'flip' ? 'page' : sc.tr === 'wipe' ? 'whoosh' : sc.tr === 'zoom' ? 'whoosh' : 'paper' });
      for (const r of sc.recs) if (r.sfx) ev.push({ t: r.t0, sfx: r.sfx, scene: sc.id });
      for (const r of sc.recs) for (const pt of r.pulses) ev.push({ t: pt, sfx: 'ding', scene: sc.id });
    });
    return ev.sort((a, b) => a.t - b.t);
  },
  seek(t) {
    let i = 0;
    for (let k = 0; k < state.scenes.length; k++) if (state.scenes[k].start <= t + 1e-6) i = k;
    const cur = state.scenes[i];
    const prev = i > 0 ? state.scenes[i - 1] : null;
    const pTr = prev && cur.tr !== 'none' ? clamp((t - cur.start) / TR) : 1;
    const showPrev = prev && pTr < 1;
    const sig = [i, pTr.toFixed(3)];
    state.scenes.forEach((sc, k) => {
      const vis = k === i || (showPrev && k === i - 1);
      const v = vis ? 'block' : 'none';
      if (sc.div.style.display !== v) sc.div.style.display = v;
    });
    applyTransition(cur, showPrev ? prev : null, pTr, cur.tr);
    if (showPrev) for (const r of prev.recs) sig.push(applyRec(r, Math.min(t, prev.end - 0.001)));
    for (const r of cur.recs) sig.push(applyRec(r, t));
    // yellow band for the wipe transition
    if (showPrev && cur.tr === 'wipe') {
      wipeBand.style.visibility = 'visible';
      wipeBand.style.left = (easeInOut(pTr) * state.W - 75).toFixed(1) + 'px';
    } else wipeBand.style.visibility = 'hidden';
    // chrome
    const hdrOn = cur.chrome;
    if (hdrOn) setHeader(cur.header);
    const hdr = state.chrome.querySelector('#hdr'), brand = state.chrome.querySelector('#brand'), prog = state.chrome.querySelector('#prog');
    for (const n of [hdr, brand, prog]) n.style.visibility = hdrOn ? 'visible' : 'hidden';
    const q = Math.floor(t * 2) / 2;
    prog.firstElementChild.style.width = ((q / state.duration) * 100).toFixed(2) + '%';
    sig.push(hdrOn ? 'H' + q : 'h');
    let si = -1;
    for (let k = 0; k < state.caps.length; k++) if (state.caps[k].start <= t && t < state.caps[k].end) { si = k; break; }
    const subsEl = state.chrome.querySelector('#subs');
    if (subsEl.dataset.si !== String(si)) {
      subsEl.dataset.si = String(si);
      subsEl.innerHTML = si >= 0 ? `<div class="cap">${state.caps[si].html}</div>` : '';
    }
    if (si >= 0) {
      const q = clamp((t - state.caps[si].start) / 0.12);
      const sc = 0.82 + 0.18 * backOut(q);
      subsEl.firstElementChild.style.transform = `scale(${sc.toFixed(3)})`;
      sig.push('s' + si + (q < 1 ? ':' + q.toFixed(2) : ''));
    } else sig.push('s-');
    const srcEl = state.chrome.querySelector('#src');
    const srcTxt = hdrOn ? (cur.src || '') : '';
    if (srcEl.textContent !== srcTxt) srcEl.textContent = srcTxt;
    srcEl.style.visibility = srcTxt ? 'visible' : 'hidden';
    return sig.join('|');
  },
};

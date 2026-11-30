// iCube month greeting poster — "HELLO DECEMBER"
//
// Inspired by a bold cut-out typographic poster (giant word crammed edge to
// edge + a subject sitting in front of it + sticker badges + scattered
// doodles). Rebuilt in iCube's brand system:
//   • the "subject" breaking the word is the iCube mark itself
//   • hand-drawn confetti becomes technical marks (+ / spark / ring / node)
//   • the inspo's website slot becomes a month/year stamp (iCube has no URL)
//
// Brand rules honoured:
//   • palette only  #03050a ink · #06195b navy · #3c6bff blue · #08deaa mint
//   • logo used from the official source path — never re-traced or reshaped
//   • standing CTA is the "SEND US A DM" pill + social row with the handle
//
// Editable SVG sources -> PNG exports via @resvg/resvg-js
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ASSETS = path.join(ROOT, 'assets');
const OUT_SVG = path.join(ROOT, 'src', 'seasonal');
const OUT_PNG = path.join(ROOT, 'exports', 'seasonal');
fs.mkdirSync(OUT_SVG, { recursive: true });
fs.mkdirSync(OUT_PNG, { recursive: true });

/* ─────────────────────────── tokens ─────────────────────────── */
const C = { ink: '#03050a', navy: '#06195b', blue: '#3c6bff', mint: '#08deaa', white: '#ffffff' };
const F = { head: 'Poppins', body: 'Space Grotesk', mono: 'JetBrains Mono' };
const HANDLE = '@icubeinnovationslab';
const FULLNAME = 'ICUBE INNOVATIONS LAB LTD.';

const GREETING = 'HELLO';
const MONTH = 'DECEMBER';
const STAMP = '12 · 2026';
const PROMISE = 'NEW MONTH · NEW BUILD';

// Measured: "DECEMBER" in Poppins 800 has an ink width of 5.325 x font-size
// (verified by scripts/measure.mjs). Used to fit the word edge to edge.
const MONTH_W_RATIO = 5.325;

/* ─────────────────────────── assets ─────────────────────────── */
const MARK_D = fs.readFileSync(path.join(ASSETS, 'mark.path.txt'), 'utf8').trim();
const MARK_VB = { w: 3693, h: 4251 };
const MARK_RATIO = MARK_VB.w / MARK_VB.h;

function lockupPaths(file) {
  const s = fs.readFileSync(path.join(ASSETS, file), 'utf8');
  return [...s.matchAll(/<path fill="([^"]+)"[^>]*d="([^"]+)"/g)].map((m) => ({ fill: m[1], d: m[2] }));
}
const LOCKUP_WHITE = lockupPaths('lockup-white.svg');
const LOCKUP_VB = { w: 5664, h: 1944 };

/* ─────────────────────────── helpers ─────────────────────────── */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function text({ x, y, s, size = 24, ff = F.body, w = 400, fill = C.white, ls = 0, anchor = 'start', op = 1 }) {
  const lsA = ls ? ` letter-spacing="${ls}"` : '';
  const opA = op !== 1 ? ` opacity="${op}"` : '';
  return `<text x="${x}" y="${y}" font-family="${ff}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}"${lsA}${opA}>${esc(s)}</text>`;
}
const rect = (x, y, w, h, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 0}" fill="${o.fill ?? 'none'}"` +
  (o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw ?? 1}"` : '') +
  (o.op !== undefined ? ` opacity="${o.op}"` : '') + '/>';
const line = (x1, y1, x2, y2, stroke, sw = 1, op = 1) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" opacity="${op}"/>`;
const circle = (cx, cy, r, o = {}) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill ?? 'none'}"` +
  (o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw ?? 1}"` : '') +
  (o.op !== undefined ? ` opacity="${o.op}"` : '') + '/>';

function markSvg({ x, y, h, fill, op = 1 }) {
  const s = h / MARK_VB.h;
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path fill="${fill}" fill-rule="evenodd" d="${MARK_D}"/></g>`;
}
function lockupSvg({ x, y, h, op = 1 }) {
  const s = h / LOCKUP_VB.h;
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}">` +
    LOCKUP_WHITE.map((p) => `<path fill="${p.fill}" fill-rule="evenodd" d="${p.d}"/>`).join('') + '</g>';
}

/* ─────────────────────── social marks ─────────────────────── */
function social(kind, x, y, col = C.white, s = 1) {
  const st = `stroke="${col}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  const p = {
    instagram:
      `<rect x="3" y="3" width="18" height="18" rx="5.2" ${st}/>` +
      `<circle cx="12" cy="12" r="4.1" ${st}/>` +
      `<circle cx="17.2" cy="6.8" r="1.25" fill="${col}" stroke="none"/>`,
    linkedin:
      `<rect x="3" y="3" width="18" height="18" rx="4" ${st}/>` +
      `<path d="M7.6 10.4v6.1" ${st}/>` +
      `<circle cx="7.6" cy="7.5" r="1.15" fill="${col}" stroke="none"/>` +
      `<path d="M11.6 16.5v-3.3a2.4 2.4 0 0 1 4.8 0v3.3" ${st}/>` +
      `<path d="M11.6 10.4v6.1" ${st}/>`,
    x:
      `<path d="M4.2 3.6h3.1l12.5 16.8h-3.1z" ${st}/>` +
      `<path d="M20.1 3.6 13.2 11.4M10.9 14 3.9 20.4" ${st}/>`,
  }[kind];
  return `<g transform="translate(${x} ${y}) scale(${s})">${p}</g>`;
}
function socialRow(x, y, { size = 26, col = C.white, gap = 30, handleSize = 23, handleCol } = {}) {
  const icons = ['instagram', 'linkedin', 'x'];
  let out = '';
  let cx = x;
  for (const i of icons) {
    out += social(i, cx, y, col, size / 24);
    cx += size + gap * 0.42;
  }
  out += text({
    x: cx + gap * 0.9, y: y + size * 0.74, s: HANDLE,
    size: handleSize, ff: F.mono, w: 500, fill: handleCol || col, ls: 1, op: 0.9,
  });
  return { svg: out, width: cx - x + gap * 0.9 + HANDLE.length * handleSize * 0.6 };
}

/* ──────────────────── flat-graphic furniture ──────────────────── */
function grid(W, H) {
  const step = 135;
  let out = `<g opacity="0.055">`;
  for (let x = step; x < W; x += step) out += line(x, 0, x, H, C.white, 1);
  for (let y = step; y < H; y += step) out += line(0, y, W, y, C.white, 1);
  out += '</g>';
  out += circle(step * 2, step * 2, 5, { fill: C.mint, op: 0.8 });
  out += circle(step * 7, H - step * 2, 5, { fill: C.white, op: 0.5 });
  return out;
}
function ticks(W, H, M) {
  const L = 26, a = 0.34;
  const t = (x, y, sx, sy) =>
    line(x, y, x + sx * L, y, C.white, 2, a) + line(x, y, x, y + sy * L, C.white, 2, a);
  return t(M - 22, M - 22, 1, 1) + t(W - M + 22, H - M + 22, -1, -1);
}
// Technical "confetti" — the geometric translation of the inspo's doodles.
function doodle(kind, cx, cy, s, col, op = 1) {
  const g = (inner) => `<g transform="translate(${cx} ${cy})" opacity="${op}">${inner}</g>`;
  switch (kind) {
    case 'plus':
      return g(line(-s, 0, s, 0, col, Math.max(2, s * 0.28)) + line(0, -s, 0, s, col, Math.max(2, s * 0.28)));
    case 'dot':
      return g(circle(0, 0, s * 0.42, { fill: col }));
    case 'ring':
      return g(circle(0, 0, s * 0.62, { stroke: col, sw: Math.max(2, s * 0.22) }));
    case 'spark':
      return g(`<path d="M0 ${-s} L${s * 0.26} ${-s * 0.26} L${s} 0 L${s * 0.26} ${s * 0.26} L0 ${s} L${-s * 0.26} ${s * 0.26} L${-s} 0 L${-s * 0.26} ${-s * 0.26} Z" fill="${col}"/>`);
    case 'dash':
      return g(line(-s * 0.9, s * 0.7, s * 0.9, -s * 0.7, col, Math.max(2, s * 0.26), 1));
    case 'square':
      return g(rect(-s * 0.5, -s * 0.5, s, s, { r: s * 0.18, stroke: col, sw: Math.max(2, s * 0.24) }));
    default:
      return '';
  }
}
const pillW = (label, fs = 20, ls = 2) => label.length * fs * 0.62 + fs * ls * 0.6 + 44;
function pillC(cx, cy, label, { fill, stroke, textColor, h = 46, fs = 20, ls = 2, w }) {
  const wd = w ?? pillW(label, fs, ls);
  return (
    rect(cx - wd / 2, cy - h / 2, wd, h, { r: h / 2, fill: fill ?? 'none', stroke, sw: stroke ? 1.6 : 0 }) +
    text({ x: cx, y: cy + fs * 0.36, s: label, size: fs, ff: F.mono, w: 700, fill: textColor, anchor: 'middle', ls })
  );
}

/* ─────────────────────────── layout ─────────────────────────── */
const LAYOUTS = [
  { label: '1080x1080', W: 1080, H: 1080, M: 64, lockH: 40, helloSize: 30,
    markH: 420, promiseSize: 21, footLine: 924, footCy: 966, legal: false },
  { label: '1080x1350', W: 1080, H: 1350, M: 64, lockH: 44, helloSize: 34,
    markH: 590, promiseSize: 25, footLine: 1178, footCy: 1222, legal: true },
  { label: '1080x1920', W: 1080, H: 1920, M: 72, lockH: 48, helloSize: 38,
    markH: 860, promiseSize: 30, footLine: 1620, footCy: 1666, legal: false },
];

function buildPoster(L) {
  const { W, H, M } = L;
  let b = rect(0, 0, W, H, { fill: C.blue });
  b += grid(W, H);
  b += ticks(W, H, M);

  // ── vertical rhythm: eyebrow, word, mark, promise ──
  // Type tracking is negative, so the ink width is (ratio + gaps*lsp) x size.
  const LS_EM = -0.022;
  const LS_GAPS = MONTH.length - 1;
  const wordSize = Math.round((W - M * 2) / (MONTH_W_RATIO + LS_GAPS * LS_EM));
  const wordLs = +(wordSize * LS_EM).toFixed(2);

  // Build the block in local coordinates (0 = block top) then centre it in the
  // band between the top bar and the footer rule.
  const gapAfterHello = Math.round(L.helloSize * 0.62);
  const helloTop = 0;
  const helloBaseline = L.helloSize * 0.82;
  const wordTop = helloBaseline + gapAfterHello;
  const monthBaseline = wordTop + wordSize * 0.78;
  // the mark bites into the bottom ~40% of the letters, like the inspo's subject
  const markTopLocal = monthBaseline - wordSize * 0.40;
  const markBottomLocal = markTopLocal + L.markH;
  const promBaselineLocal = markBottomLocal + L.promiseSize * 2.5;
  const blockTop = helloTop;
  const blockBottom = promBaselineLocal + L.promiseSize * 0.45;
  const blockH = blockBottom - blockTop;

  const bandTop = M + L.lockH + Math.round(L.lockH * 0.9);
  const bandBottom = L.footLine - Math.round(L.promiseSize * 2.2);
  const off = Math.round(bandTop + (bandBottom - bandTop - blockH) / 2);

  const helloBaselineA = helloBaseline + off;
  const monthBaselineA = monthBaseline + off;
  const markTop = markTopLocal + off;
  const markBottom = markBottomLocal + off;
  const promBaseline = promBaselineLocal + off;
  const wordTopA = wordTop + off;

  // ── top bar: wordmark left, date stamp right (the inspo's website slot —
  //    iCube has no published URL, so month/year goes there instead)
  b += lockupSvg({ x: M, y: M - 4, h: L.lockH });
  b += text({
    x: W - M, y: M + L.lockH * 0.74, s: STAMP,
    size: Math.round(L.lockH * 0.5), ff: F.mono, w: 500,
    fill: C.white, ls: 5, anchor: 'end', op: 0.85,
  });

  // ── HELLO eyebrow
  b += text({
    x: W / 2, y: helloBaselineA, s: GREETING,
    size: L.helloSize, ff: F.mono, w: 700, fill: C.mint,
    ls: Math.round(L.helloSize * 0.5), anchor: 'middle',
  });

  // ── the giant word, crammed edge to edge
  b += text({
    x: W / 2, y: monthBaselineA, s: MONTH,
    size: wordSize, ff: F.head, w: 800, fill: C.white, ls: wordLs, anchor: 'middle',
  });

  // ── the mark sits IN FRONT of the word, exactly where the inspo puts its
  //    subject: it bites into the lower part of the letters and carries on
  //    below them. Navy reads dark over white type and holds on blue.
  const mw = L.markH * MARK_RATIO;
  b += markSvg({ x: W / 2 - mw / 2, y: markTop, h: L.markH, fill: C.navy });

  // badge band sits under the promise line (also used to place doodles)
  const bandH = L.footLine - promBaseline;
  const badgeY = promBaseline + Math.max(L.promiseSize * 2.6, Math.min(bandH * 0.44, L.promiseSize * 4.2));

  // ── confetti, always clear of the word band, the mark and the footer
  const d = doodle;
  // kept clear of the word band, the mark silhouette, the chip and the footer
  b += d('plus', M + 28, helloBaselineA - 26, 13, C.mint, 0.9);
  b += d('dash', W - M - 28, helloBaselineA - 34, 14, C.white, 0.75);
  b += d('spark', M + 30, promBaseline - L.promiseSize * 1.9, 14, C.mint, 0.95);
  b += d('ring', W - M - 12, markTop + L.markH * 0.10, 12, C.white, 0.55);
  b += d('dot', M + 210, badgeY - 30, 11, C.mint, 0.85);
  b += d('plus', W - M - 152, badgeY + 26, 11, C.white, 0.6);
  b += d('square', M + 28, L.footLine - 86, 15, C.mint, 0.75);
  b += d('dot', W - M - 34, L.footLine - 108, 10, C.white, 0.65);
  b += d('dash', W - M - 150, markBottom - 6, 12, C.mint, 0.8);

  // ── sticker + chip (the inspo's two badges), sat in the open band under the
  //    promise line so they never fight the word or the mark
  const stX = M + 92;
  b += `<g transform="rotate(-5 ${stX} ${badgeY})">` +
    rect(stX - 90, badgeY - 20, 180, 40, { r: 6, fill: C.white }) +
    text({ x: stX, y: badgeY + 7, s: "LET'S BUILD", size: 16, ff: F.mono, w: 700, fill: C.ink, ls: 1.5, anchor: 'middle' }) +
    '</g>';

  const chX = W - M - 58, chY = badgeY + (L.legal ? 0 : 4);
  b += `<g transform="rotate(4 ${chX} ${chY})">` +
    rect(chX - 44, chY - 23, 88, 46, { r: 8, fill: C.mint }) +
    text({ x: chX, y: chY + 7, s: 'DEC', size: 19, ff: F.mono, w: 700, fill: C.ink, ls: 2, anchor: 'middle' }) +
    '</g>';

  // ── promise line
  b += text({
    x: W / 2, y: promBaseline, s: PROMISE,
    size: L.promiseSize, ff: F.mono, w: 500, fill: C.white,
    ls: Math.round(L.promiseSize * 0.34), anchor: 'middle', op: 0.92,
  });

  // ── footer: social row + handle, standing DM call to action
  b += line(M, L.footLine, W - M, L.footLine, C.white, 1, 0.28);
  const row = socialRow(M, L.footCy - 12, { size: 26, col: C.white, handleSize: 23, handleCol: C.mint });
  b += row.svg;
  b += pillC(W - M - pillW('SEND US A DM') / 2, L.footCy, 'SEND US A DM', { fill: C.mint, textColor: C.ink });

  if (L.legal) {
    b += text({
      x: W / 2, y: L.footCy + 58, s: FULLNAME, size: 16, ff: F.mono, w: 500,
      fill: C.white, ls: 4, anchor: 'middle', op: 0.45,
    });
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` + b + '</svg>';
  if (/undefined|NaN/.test(svg)) throw new Error(`${L.label}: generated SVG contains undefined/NaN`);
  console.log(`   ${L.label}: word ${wordSize}px, mark ${L.markH}px @${Math.round(markTop)}, promise @${Math.round(promBaseline)}, footer @${L.footLine}`);
  return svg;
}

/* ─────────────────────────── render ─────────────────────────── */
function fontFiles() {
  const base = path.join(ROOT, 'node_modules', '@expo-google-fonts');
  const files = [];
  const walk = (pkg, filter) => {
    const dir = path.join(base, pkg);
    for (const d of fs.readdirSync(dir)) {
      if (!filter(d)) continue;
      const ttf = path.join(dir, d, fs.readdirSync(path.join(dir, d)).find((f) => f.endsWith('.ttf')));
      if (ttf) files.push(ttf);
    }
  };
  walk('poppins', (d) => /^(400Regular|500Medium|600SemiBold|700Bold|800ExtraBold)$/.test(d));
  walk('space-grotesk', (d) => /^(400Regular|500Medium|600SemiBold|700Bold)$/.test(d));
  walk('jetbrains-mono', (d) => /^(400Regular|500Medium|600SemiBold|700Bold)$/.test(d));
  return files;
}
const FONTS = fontFiles();
console.log('fonts:', FONTS.length);

let n = 0;
for (const L of LAYOUTS) {
  const svg = buildPoster(L);
  const base = `07-hello-december-${L.label}`;
  fs.writeFileSync(path.join(OUT_SVG, `${base}.svg`), svg);
  const png = new Resvg(svg, {
    font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: 'Space Grotesk' },
  }).render().asPng();
  fs.writeFileSync(path.join(OUT_PNG, `${base}.png`), png);
  console.log(`✓ ${base}  ${(svg.length / 1024).toFixed(0)}KB svg / ${(png.length / 1024).toFixed(0)}KB png`);
  n++;
}
console.log(`done: ${n} posters`);

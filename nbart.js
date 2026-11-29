/* Notebook covers: scrapbook collages of public-domain artworks, each chosen for the mood of a book on the shelf.
 * Images live in art/ (credits in art/credits.json). */
(() => {
const INK = '#2a2622', CREAM = '#efe6d2', GOLD = '#c9a85c';
const NB = window.NBART = { base: 'art/' };
const QUOTES = [
  ['I am no bird; and', 'no net ensnares me.', 'Jane Eyre'],
  ['Man is not truly one,', 'but truly two.', 'Jekyll & Hyde'],
];
let uid = 0;
/* align: how to crop, e.g. 'xMidYMid' (centre) or 'xMaxYMid' (keep the right side) */
const img = (name, x, y, w, h, align = 'xMidYMid', fit = 'slice') =>
  `<image href="${NB.base}${name}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} ${fit}"/>`;
const clip = (x, y, w, h, body) => { const id = `c${uid}_${x}_${y}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${body}</g>`; };
/* Real antique frames (photographed at The Met, cut out and gilded), drawn in nine pieces so the carved corners
 * keep their shape whatever size the painting is: corners stay as they are, edges stretch, the middle shows the painting. */
const FRAMES = {"frame-rococo": {"w": 303, "h": 420, "hole": [0.1136, 0.1292, 0.8864, 0.9125]}, "frame-leaf": {"w": 352, "h": 420, "hole": [0.129, 0.1154, 0.9083, 0.8936]}, "frame-louis": {"w": 370, "h": 420, "hole": [0.1652, 0.1654, 0.8305, 0.8365]}, "frame-louis-wide": {"w": 420, "h": 372, "hole": [0.1714, 0.1923, 0.8229, 0.7974]}, "frame-ovolo-wide": {"w": 420, "h": 406, "hole": [0.1482, 0.2031, 0.8539, 0.8158]}};
function gilt(name, x, y, w, h, align, fk = 'frame-louis') {
  const F = FRAMES[fk], [h0, h1, h2, h3] = F.hole;
  const S = [[0, h0 * F.w, h2 * F.w, F.w], [0, h1 * F.h, h3 * F.h, F.h]];          // source cuts
  const k = Math.min(w / F.w, h / F.h) * 1.08;
  const l = S[0][1] * k, r = (F.w - S[0][2]) * k, t = S[1][1] * k, b = (F.h - S[1][2]) * k;
  const D = [[x, x + l, x + w - r, x + w], [y, y + t, y + h - b, y + h]];               // where the cuts land
  let pieces = '';
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) continue;
    const sx = S[0][i], sw = S[0][i + 1] - sx, sy = S[1][j], sh = S[1][j + 1] - sy, dx = D[0][i], dw = D[0][i + 1] - dx, dy = D[1][j], dh = D[1][j + 1] - dy;
    pieces += `<svg x="${dx.toFixed(2)}" y="${dy.toFixed(2)}" width="${(dw + .15).toFixed(2)}" height="${(dh + .15).toFixed(2)}" viewBox="${sx.toFixed(1)} ${sy.toFixed(1)} ${sw.toFixed(1)} ${sh.toFixed(1)}" preserveAspectRatio="none"><image href="${NB.base}${fk}.png" width="${F.w}" height="${F.h}"/></svg>`;
  }
  return `<g>${clip(x + l - 1, y + t - 1, w - l - r + 2, h - t - b + 2, img(name, x + l - 1, y + t - 1, w - l - r + 2, h - t - b + 2, align))}${pieces}</g>`;
}
/* A print laid straight onto old paper: the paper's own white turns to cream, so there's no mount around it. */
function plate(name, x, y, w, h, align = 'xMidYMid') {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e9dcbc"/>
    ${clip(x, y, w, h, `<g filter="url(#paper${uid})">${img(name, x, y, w, h, align)}</g>`)}
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#foxing${uid})"/>
    <rect x="${x + .5}" y="${y + .5}" width="${w - 1}" height="${h - 1}" fill="none" stroke="#8a6a3c" stroke-opacity=".35" stroke-width=".6"/></g>`;
}
/* An old stamp: yellowed perforated paper, an engraved border, a sepia-toned picture, a value tablet and a postmark. */
let stampN = 0;
function stamp(name, x, y, w, h, value, align) {
  const r = 1.25, holes = [], tilt = [-2.5, 1.8, -1.2, 2.6, -2][stampN++ % 5];
  for (let i = x + 3; i < x + w - 1; i += 3.6) holes.push(`<circle cx="${i}" cy="${y}" r="${r}"/><circle cx="${i}" cy="${y + h}" r="${r}"/>`);
  for (let j = y + 3; j < y + h - 1; j += 3.6) holes.push(`<circle cx="${x}" cy="${j}" r="${r}"/><circle cx="${x + w}" cy="${j}" r="${r}"/>`);
  const ix = x + 4.5, iy = y + 4.5, iw = w - 9, ih = h - 15;
  return `<g transform="rotate(${tilt} ${x + w / 2} ${y + h / 2})">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eadbb6"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#foxing${uid})"/>
    <g fill="var(--nb-bg)">${holes.join('')}</g>
    <rect x="${x + 2.6}" y="${y + 2.6}" width="${w - 5.2}" height="${h - 5.2}" fill="none" stroke="#6b3b2a" stroke-width=".8"/>
    <rect x="${x + 3.4}" y="${y + 3.4}" width="${w - 6.8}" height="${h - 6.8}" fill="none" stroke="#6b3b2a" stroke-width=".3"/>
    ${clip(ix, iy, iw, ih, `<g filter="url(#sepia${uid})">${img(name, ix, iy, iw, ih, align)}</g>`)}
    <rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="none" stroke="#6b3b2a" stroke-width=".5"/>
    <text x="${x + 4.5}" y="${y + h - 5.2}" font-family="Georgia, serif" font-size="2.8" letter-spacing=".4" fill="#6b3b2a">POSTAGE</text>
    <circle cx="${x + w - 6.6}" cy="${y + h - 6.4}" r="3" fill="#6b3b2a"/><text x="${x + w - 6.6}" y="${y + h - 5.2}" text-anchor="middle" font-family="Georgia, serif" font-size="3.3" font-weight="700" fill="#eadbb6">${value}</text>
    <g fill="none" stroke="#1d1410" stroke-opacity=".45" stroke-width=".6"><circle cx="${x + w * .2}" cy="${y + h * .3}" r="${w * .26}"/>
      <path d="M${x + w * .4} ${y + h * .2}q3-2 6 0t6 0 6 0M${x + w * .4} ${y + h * .27}q3-2 6 0t6 0 6 0M${x + w * .4} ${y + h * .34}q3-2 6 0t6 0 6 0"/></g></g>`;
}
function quote(q, x, y, w, h, typewriter) {
  const ff = typewriter ? "'Courier New', Courier, monospace" : 'Georgia, serif', fs = typewriter ? 5.6 : 10;
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${CREAM}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#linen${uid})"/>
    <text font-family="${ff}" font-size="${fs}" font-weight="${typewriter ? 700 : 400}" fill="${INK}" text-anchor="middle">
      <tspan x="${x + w / 2}" y="${y + h / 2 - 3}">${q[0]}</tspan><tspan x="${x + w / 2}" y="${y + h / 2 + 7}">${q[1]}</tspan></text>
    <text x="${x + w / 2}" y="${y + h - 4}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="4.6" fill="${INK}" opacity=".7">— ${q[2]}</text></g>`;
}
function label(x, y, w, h) {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${CREAM}" stroke="${GOLD}" stroke-width="1"/>
    <text x="${x + w / 2}" y="${y + h / 2 + 3.2}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="9.4" fill="${INK}">My Clippings</text></g>`;
}
function frame(body, name) {
  return `<svg class="nb-svg" viewBox="0 0 240 320" role="img" aria-label="${name} notebook cover" style="--nb-bg:#4a2b1c">
  <defs><linearGradient id="gold${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6cf8a"/><stop offset=".5" stop-color="#a8842f"/><stop offset="1" stop-color="#d9bd6a"/></linearGradient>
    <linearGradient id="goldA${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4dd96"/><stop offset=".22" stop-color="#b48a2e"/><stop offset=".45" stop-color="#e9cf7f"/><stop offset=".7" stop-color="#8f6a1e"/><stop offset="1" stop-color="#d4b25c"/></linearGradient>
    <linearGradient id="goldB${uid}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#6d4d14"/><stop offset=".5" stop-color="#c9a24a"/><stop offset="1" stop-color="#f0d88c"/></linearGradient>
    <filter id="paper${uid}" color-interpolation-filters="sRGB"><feFlood flood-color="#e9dcbc" result="p"/><feBlend in="SourceGraphic" in2="p" mode="multiply"/></filter>
    <filter id="sepia${uid}"><feColorMatrix values=".5 .45 .2 0 .03  .42 .42 .18 0 .02  .3 .3 .16 0 0  0 0 0 1 0"/></filter>
    <radialGradient id="foxing${uid}" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="#fff8e0" stop-opacity=".12"/><stop offset=".7" stop-color="#7a5528" stop-opacity="0"/><stop offset="1" stop-color="#7a5528" stop-opacity=".28"/></radialGradient>
    <pattern id="linen${uid}" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 1.5h3M1.5 0v3" stroke="#000" stroke-opacity=".018"/></pattern>
    <filter id="grain${uid}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="7"/>
      <feColorMatrix values="0 0 0 0 .16  0 0 0 0 .09  0 0 0 0 .05  0 0 0 -1.6 1.05"/></filter>
    <radialGradient id="vig${uid}" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
    <linearGradient id="spine${uid}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".05" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
  <rect width="240" height="320" rx="4" fill="#4a2b1c"/><rect width="240" height="320" rx="4" filter="url(#grain${uid})" opacity=".55"/>
  <rect width="240" height="320" rx="4" fill="url(#vig${uid})"/><rect width="240" height="320" rx="4" fill="url(#spine${uid})"/>
  ${body}</svg>`;
}
/* Gallery: a leather-bound book crowded with framed paintings, stamps, plates and quotes, like a collector's scrapbook.
 * Three columns, 3-unit gaps. */
NB.cover = count => { uid++; stampN = 0; return frame(`
  ${gilt('piranesi', 8, 8, 76, 60, 'xMidYMid', 'frame-louis-wide')}${quote(QUOTES[0], 8, 71, 76, 40, true)}${label(8, 114, 76, 40)}
  ${gilt('nevsky', 8, 157, 76, 72, 'xMidYMid', 'frame-louis')}${gilt('moonlane', 8, 232, 76, 80, 'xMidYMid', 'frame-leaf')}
  ${plate('rose', 87, 8, 26, 60, 'xMidYMin')}${gilt('ruins', 116, 8, 41, 60, 'xMaxYMid', 'frame-rococo')}${gilt('cat', 87, 71, 70, 80, 'xMidYMax', 'frame-rococo')}
  ${stamp('city', 87, 154, 33, 46, '3k')}${gilt('bookworm', 123, 154, 34, 46, 'xMidYMin', 'frame-leaf')}
  ${stamp('ice', 87, 203, 33, 46, '12')}${gilt('death', 123, 203, 34, 46, 'xMidYMid', 'frame-louis')}
  ${gilt('sea', 160, 8, 72, 46, 'xMidYMid', 'frame-ovolo-wide')}${stamp('stamp', 160, 57, 34, 44, '1d')}${stamp('aurora', 198, 57, 34, 44, '9d')}
  ${gilt('dragon', 160, 104, 72, 56, 'xMaxYMid', 'frame-louis-wide')}${plate('medusa', 160, 163, 72, 86)}
  ${quote(QUOTES[1], 87, 252, 145, 60, false)}
`, 'Commonplace book'); };
})();

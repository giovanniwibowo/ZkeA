import {Group,Mesh,MeshLambertMaterial,MeshBasicMaterial,CanvasTexture,BufferGeometry,BufferAttribute,Float32BufferAttribute,SphereGeometry,BackSide,InstancedMesh,Object3D,SRGBColorSpace,DoubleSide,PlaneGeometry,Color} from 'three';
import {Bld} from '../geo.js';

export const ROAD = 17, ROAD_R = 6, ROAD_W = 6, FENCE = 33, LIMIT = 32.55;
export const PAD = {x: 0, z: -27};
export const WASH = {x: ROAD, z: 2, half: 3.2};

// Benda padat: kotak sejajar sumbu {x0,x1,z0,z1,y0,y1}. Lis atap: hanya dihindari kamera.
// Pudar: benda yang dibuat tembus bila menutupi pemain (pohon, kanopi toko, tempat cuci).
let solids, eaves, faders, halus;
const faderMat = opt => new MeshLambertMaterial({transparent: true, vertexColors: true, ...opt});
function fader(parts, x, z, w, d, y0, y1) {
  faders.push({x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y0, y1, o: 1, parts});
}
const solid = (x, z, w, d, y1, y0 = 0, cam = true) => { solids.push({x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y0, y1, cam}); };

// Kendaraan hiasan: disebut namanya saat didekati
export const sights = [
  {x: -13, z: -27.6, r: 6.5, say: 'Itu bus wisata!', text: '🚌 Bus!'},
  {x: 13.2, z: -27.6, r: 6.5, say: 'Itu mobil pemadam kebakaran!', text: '🚒 Pemadam!'},
  {x: -26.5, z: 26.5, r: 7, say: 'Itu ekskavator! Tukang keruk tanah.', text: '🚜 Ekskavator!'}
];
export const STAR_SPOTS = [[0, 4, 0], [-5, -1, 0], [8, -9.4, 1.35], [0, -12, 0], [11, -17, 0], [-17, -2, 0], [-8, 8, .45], [9, 17, 0], [17, -9, 0], [-5.5, -22, 0]];

function ringSamples(n = 12) {
  // Garis tengah jalan: persegi bersudut bulat
  const out = [], b = ROAD - ROAD_R;
  const corners = [[b, b, 0], [-b, b, 1], [-b, -b, 2], [b, -b, 3]];
  for (const [cx, cz, k] of corners) for (let i = 0; i <= n; i++) {
    const a = (k + i / n) * Math.PI / 2;
    out.push([cx + Math.cos(a) * ROAD_R, cz + Math.sin(a) * ROAD_R, Math.cos(a), Math.sin(a)]);
  }
  return out;
}
function ribbon(b, color, s, o0, o1, y) {
  for (let i = 0; i < s.length; i++) {
    const [x, z, nx, nz] = s[i], [x2, z2, mx, mz] = s[(i + 1) % s.length];
    b.quad(color, [x + nx * o0, y, z + nz * o0], [x2 + mx * o0, y, z2 + mz * o0], [x2 + mx * o1, y, z2 + mz * o1], [x + nx * o1, y, z + nz * o1]);
  }
}
function slab(b, color, half, r, y0, y1, side) {
  const pts = [], c = half - r;
  [[c, c, 0], [-c, c, 1], [-c, -c, 2], [c, -c, 3]].forEach(([cx, cz, k]) => { for (let i = 0; i <= 4; i++) { const a = (k + i / 4) * Math.PI / 2; pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]); } });
  for (let i = 0; i < pts.length; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[(i + 1) % pts.length];
    b.tri(color, [0, y1, 0], [bx, y1, bz], [ax, y1, az]);
    b.quad(side, [ax, y0, az], [ax, y1, az], [bx, y1, bz], [bx, y0, bz]);
  }
}

// Bayangan lembut yang menempel di tanah
export function shadowBatch() {
  const p = [], u = [];
  return {
    add(x, z, w, d, y = .07) {
      const a = x - w / 2, c = x + w / 2, e = z - d / 2, f = z + d / 2;
      p.push(a, y, e, a, y, f, c, y, f, a, y, e, c, y, f, c, y, e);
      u.push(0, 1, 0, 0, 1, 0, 0, 1, 1, 0, 1, 1);
    },
    mesh(tex) {
      const g = new BufferGeometry();
      g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(u, 2));
      const m = new Mesh(g, new MeshBasicMaterial({map: tex, transparent: true, depthWrite: false, opacity: .34}));
      m.renderOrder = 1; return m;
    }
  };
}
// Papan bergambar (tanpa tulisan): satu atlas 4x2
function signAtlas() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const card = (i, bg) => { g.save(); g.translate((i % 4) * 128, Math.floor(i / 4) * 128); g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = bg; g.beginPath(); g.arc(64, 64, 54, 0, 7); g.fill(); };
  const circ = (col, x, y, r) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const poly = (col, ...pts) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.fill(); };
  // 0 roti
  card(0, '#ffb347'); circ('#c9762c', 46, 70, 22); circ('#c9762c', 82, 70, 22); circ('#e59a45', 64, 60, 27); g.fillStyle = '#c9762c'; g.fillRect(44, 70, 40, 22); g.restore();
  // 1 es krim
  card(1, '#7fd8f0'); poly('#d9923b', 44, 66, 84, 66, 64, 108); circ('#ff7aa8', 64, 52, 23); circ('#fff3a8', 64, 33, 16); circ('#e8364f', 64, 17, 7); g.restore();
  // 2 bola
  card(2, '#7ed957'); circ('#fff', 64, 64, 34); poly('#24486b', 64, 48, 80, 60, 74, 79, 54, 79, 48, 60); g.restore();
  // 3 bunga
  card(3, '#c99cf5'); for (let i = 0; i < 6; i++) circ('#fff', 64 + Math.cos(i) * 24, 64 + Math.sin(i) * 24, 17); circ('#ffd21f', 64, 64, 17); g.restore();
  // 4 cuci mobil: tetesan air
  card(4, '#2f9bff'); poly('#fff', 64, 20, 88, 70, 40, 70); circ('#fff', 64, 74, 25); circ('#bfe6ff', 55, 74, 8); g.restore();
  // 5 garasi: mobil
  card(5, '#8c7ae6'); g.fillStyle = '#e8364f'; g.fillRect(24, 62, 80, 24); poly('#e8364f', 40, 62, 50, 40, 80, 40, 92, 62); circ('#223', 44, 88, 11); circ('#223', 86, 88, 11); g.fillStyle = '#cfeeff'; g.fillRect(52, 46, 26, 16); g.restore();
  // 6 roket
  card(6, '#1f2a6b'); poly('#fff', 64, 14, 82, 46, 82, 86, 46, 86, 46, 46); circ('#35b4ff', 64, 52, 11); poly('#ff5a4f', 46, 66, 28, 96, 46, 88); poly('#ff5a4f', 82, 66, 100, 96, 82, 88); poly('#ffb400', 52, 90, 76, 90, 64, 118); g.restore();
  // 7 rumah hati
  card(7, '#ff8fab'); circ('#fff', 48, 52, 19); circ('#fff', 80, 52, 19); poly('#fff', 31, 61, 97, 61, 64, 100); g.restore();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}
function signBatch() {
  const p = [], u = [];
  return {
    // papan tegak, menghadap arah ry
    add(i, x, y, z, s, ry) {
      const cx = Math.cos(ry) * s / 2, cz = -Math.sin(ry) * s / 2, u0 = (i % 4) / 4, v1 = 1 - Math.floor(i / 4) / 2, v0 = v1 - .5, u1 = u0 + .25;
      p.push(x - cx, y - s / 2, z - cz, x + cx, y - s / 2, z + cz, x + cx, y + s / 2, z + cz, x - cx, y - s / 2, z - cz, x + cx, y + s / 2, z + cz, x - cx, y + s / 2, z - cz);
      u.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    },
    mesh(tex) {
      const g = new BufferGeometry();
      g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(u, 2));
      return new Mesh(g, new MeshBasicMaterial({map: tex, alphaTest: .5, side: DoubleSide}));
    }
  };
}

// Rumah/toko. face: arah pintu (0 = +z, 1 = +x, 2 = -z, 3 = -x)
function house(b, sh, signs, x, z, face, wall, roof, h, sign) {
  const ry = face * Math.PI / 2, s = Math.sin(ry), c = Math.cos(ry);
  const at = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
  const part = (col, lx, y, lz, w, hh, d, ch = .08, ao = 0) => { const [px, pz] = at(lx, lz); b.box(col, px, y, pz, w, hh, d, ch, ry, ao); };
  solid(x, z, 6, 6, h + 1.6);
  const flat = sign != null && sign !== 7;
  eaves.push({x0: x - 3.4, x1: x + 3.4, z0: z - 3.4, z1: z + 3.4, y0: h, y1: h + (flat ? 1.7 : 2.3), cam: true});
  sh.add(x + .7, z + .7, 9.4, 9.4);
  part('#c9b9a6', 0, .2, 0, 6.2, .4, 6.2, .1);
  part(wall, 0, h / 2 + .2, 0, 5.8, h, 5.8, .28, .22);
  const peak = sign == null || sign === 7;
  if (peak) {
    const y = h + .2, top = y + 2, e = 3.35;
    const P = (lx, yy, lz) => { const [px, pz] = at(lx, lz); return [px, yy, pz]; };
    b.quad(roof, P(-e, y, e), P(e, y, e), P(e, top, 0), P(-e, top, 0));
    b.quad(roof, P(e, y, -e), P(-e, y, -e), P(-e, top, 0), P(e, top, 0));
    b.tri(wall, P(e - .45, y, e - .2), P(e - .45, y, -e + .2), P(e - .45, top - .12, 0));
    b.tri(wall, P(-e + .45, y, -e + .2), P(-e + .45, y, e - .2), P(-e + .45, top - .12, 0));
    part('#fff', 0, top, 0, 6.8, .22, .35, .08);
    part('#fff', 0, y + .02, e - .05, 6.8, .2, .2, 0); part('#fff', 0, y + .02, -e + .05, 6.8, .2, .2, 0);
    part('#b5654a', 1.8, h + 1.5, -1.3, .7, 1.4, .7, .1);
  } else {
    part(roof, 0, h + .4, 0, 6.4, .45, 6.4, .18);
    part('#fff', 0, h + .8, 0, 4.6, .4, 4.6, .15);
    part(roof, -1, h + 1.25, -1, 1.5, .6, 1.5, .15);
    // kanopi bergaris
    const awn = new Bld();
    for (let i = 0; i < 6; i++) { const [px, pz] = at(-2.25 + i * .9, 3.3); awn.rbox(i % 2 ? '#fff' : roof, px, 2.45, pz, .9, .14, 1.3, 0, .34, ry, 0); }
    const [ax, az] = at(0, 3.3);
    fader([new Mesh(awn.geometry(), faderMat())], ax, az, face % 2 ? 1.4 : 5.4, face % 2 ? 5.4 : 1.4, 2.1, 2.8);
    const [sx, sz] = at(0, 3.08); signs.add(sign, sx, h - .25, sz, 1.7, ry);
  }
  // pintu
  part('#fff', 0, 1.15, 2.9, 1.5, 2.1, .14, .06); part(roof, 0, 1.08, 2.97, 1.2, 1.9, .12, .1); part('#ffd84d', .35, 1.05, 3.06, .16, .16, .1, .04);
  // jendela berbingkai di semua sisi
  const win = (lx, y, lz, side) => {
    const w = side ? .14 : 1.25, d = side ? 1.25 : .14, ox = side ? Math.sign(lx) * .04 : 0, oz = side ? 0 : Math.sign(lz) * .04;
    part('#fff', lx, y, lz, w, 1.2, d, 0); part('#8fd4f5', lx + ox, y, lz + oz, side ? .12 : .98, .94, side ? .98 : .12, 0);
    part('#fff', lx + ox * 1.6, y, lz + oz * 1.6, side ? .1 : .08, .94, side ? .08 : .1, 0);
    part(roof, lx + ox * 2, y - .7, lz + oz * 2, side ? .3 : 1.4, .16, side ? 1.4 : .3, 0);
  };
  for (const lx of [-1.85, 1.85]) win(lx, 1.5, 2.9, false);
  if (h > 3.6) for (const lx of [-1.6, 1.6]) { if (peak) win(lx, 3.3, 2.9, false); win(lx, 3.3, -2.9, false); }
  for (const lz of [-1.4, 1.4]) { win(2.9, 1.7, lz, true); win(-2.9, 1.7, lz, true); }
  win(-1.4, 1.6, -2.9, false); win(1.4, 1.6, -2.9, false);
  // pot bunga di depan
  for (const lx of [-2.45, 2.45]) { const [px, pz] = at(lx, 3.3); halus.box('#c9693f', px, .3, pz, .55, .5, .55, .1); halus.ball('#3fb65a', px, .72, pz, .36, 0); halus.ball(lx < 0 ? '#ff6b9d' : '#ffd21f', px, 1, pz, .16, 0); }
}

function tree(sh, x, z, kind, s = 1) {
  const b = new Bld();
  b.cyl('#9a6236', x, .9 * s, z, .22 * s, .3 * s, 1.8 * s, 7);
  if (kind === 1) { b.cone('#2e9e57', x, 2.3 * s, z, 1.3 * s, 1.7 * s, 8); b.cone('#3fbb66', x, 3.15 * s, z, 1 * s, 1.5 * s, 8, .4); b.cone('#57cf74', x, 3.9 * s, z, .66 * s, 1.1 * s, 8); }
  else { const c = kind === 2 ? ['#ff8fb6', '#ffa9c8', '#ff77a4'] : ['#46b64f', '#62c95a', '#36a548']; b.ball(c[0], x, 2.4 * s, z, 1.15 * s, 1); b.ball(c[1], x + .5 * s, 3.05 * s, z + .2 * s, .75 * s, 0); b.ball(c[2], x - .6 * s, 2.75 * s, z - .3 * s, .68 * s, 0); }
  solid(x, z, .7, .7, 3.8 * s, 0, false);
  fader([new Mesh(b.geometry(), faderMat())], x, z, 2.5 * s, 2.5 * s, 0, 4.4 * s);
  sh.add(x + .4, z + .4, 3.6 * s, 3.6 * s);
}

// Tempat parkir bus, pemadam, dan ekskavator: hanya kotak padat. Modelnya kendaraan terpisah (kendaraan3d.js).
function parkiran(b, sh) {
  const kotak = {};
  solid(-13, -27.6, 7, 3, 3.2); kotak.bus = solids[solids.length - 1];
  solid(13.2, -27.6, 6.9, 3, 3.3); kotak.pemadam = solids[solids.length - 1];
  const x = -26.5, z = 26.5;
  solid(x + .2, z, 5.2, 3.2, 3.4); kotak.ekskavator = solids[solids.length - 1];
  b.cone('#c98d52', x + 1.2, .7, z - 3, 1.5, 1.4, 9); solid(x + 1.2, z - 3, 2.2, 2.2, 1.3);
  return kotak;
}

function playground(b, sh) {
  // balok tangga untuk dilompati dan dinaiki
  const step = (x, z, w, h, col) => { b.box(col, x, h / 2, z, w, h, 2.4, .12, 0, .18); b.box('#fff', x, h + .015, z, w - .7, .03, 1.7, 0); solid(x, z, w, 2.4, h, 0, false); sh.add(x + .3, z + .3, w + 1.4, 3.8); };
  step(3.6, -9.4, 2.2, .45, '#35b4ff'); step(5.8, -9.4, 2.2, .9, '#7ed957'); step(8.2, -9.4, 2.6, 1.35, '#ff7aa8');
  step(-8, 8, 2.4, .45, '#ffb347');
  // batu pijak dekat tangga
  [[-9.6, 5.4, '#c99cf5'], [3, -6.4, '#ffd23f']].forEach(([x, z, c]) => { b.cyl(c, x, .18, z, .9, 1, .36, 12); solid(x, z, 1.5, 1.5, .36, 0, false); });
}

function fountain(b, sh) {
  const x = -8, z = -7.5;
  b.cyl('#e9eef7', x, .35, z, 2.3, 2.5, .7, 16); b.cyl('#5ecbf5', x, .72, z, 1.95, 1.95, .06, 16); b.torus('#fff', x, .72, z, 2.15, .16, Math.PI / 2, 0, Math.PI * 2, 16);
  b.cyl('#e9eef7', x, 1.3, z, .3, .45, 1.2, 8); b.cyl('#e9eef7', x, 1.95, z, .95, .55, .3, 12); b.ball('#9fe3ff', x, 2.4, z, .42, 1, 1.4);
  solid(x, z, 4.4, 4.4, .8, 0, false); sh.add(x, z, 6.4, 6.4);
}

function carWash(tex) {
  const {x, z, half} = WASH, b = new Bld(), side = {'-3.5': new Bld(), '3.5': new Bld()}, signs = signBatch();
  for (const dx of [-3.5, 3.5]) {
    const p = side[dx];
    p.box('#2f9bff', x + dx, 1.9, z, .8, 3.8, half * 2, .2, 0, .2);
    for (let i = -2; i <= 2; i += 2) p.box('#fff', x + dx, 2.2, z + i * 1.2, .9, 1.3, .6, .15);
    solid(x + dx, z, .8, half * 2, 3.8, 0, false);
    // sikat putar (diam) berwarna
    for (let i = 0; i < 4; i++) p.cyl(i % 2 ? '#ff6b9d' : '#ffd23f', x + dx * .84, .6 + i * .55, z, .32, .32, .5, 9);
  }
  b.box('#fff', x, 4.15, z, 8, .7, half * 2 + .4, .28);
  b.box('#2f9bff', x, 4.55, z, 7, .25, half * 2 - .6, .1);
  for (let i = 0; i < 7; i++) b.ball(i % 2 ? '#fff' : '#cdeeff', x - 2.8 + i * .93, 4.95, z + (i % 3 - 1) * .7, .5 + (i % 3) * .16, 0);
  for (let i = 0; i < 9; i++) b.box(i % 2 ? '#35b4ff' : '#bfe9ff', x - 2.8 + i * .7, 3.45, z, .3, .7, .12, 0);
  for (let i = -2; i <= 2; i += 2) b.box('#fffbe0', x, 3.77, z + i * 1.1, 5.6, .08, .7, 0);
  signs.add(4, x, 5.2, z + half + .25, 2, 0); signs.add(4, x, 5.2, z - half - .25, 2, Math.PI);
  const sign = signs.mesh(tex); sign.material.transparent = true;
  // atap dan tiang dipudarkan sendiri-sendiri agar tiang tetap utuh saat mobil lewat
  fader([new Mesh(b.geometry(), faderMat()), sign], x, z, 8, half * 2 + .6, 3.3, 6.2);
  for (const dx of [-3.5, 3.5]) fader([new Mesh(side[dx].geometry(), faderMat())], x + dx, z, 1.3, half * 2, 0, 3.4);
}

function garage(b, sh, signs) {
  const x = 26.6, z = 26.6;
  b.box('#8c7ae6', x, 1.8, z, 5.6, 3.6, 5.6, .3, 0, .2); b.box('#5b48bd', x, 3.8, z, 6.2, .45, 6.2, .18);
  b.box('#fff', x - 2.85, 1.45, z, .12, 2.9, 3.9, 0);
  for (let i = 0; i < 6; i++) b.box('#c9d3e6', x - 2.93, .35 + i * .43, z, .06, .36, 3.5, 0);
  signs.add(5, x - 2.98, 3.5, z, 1.4, -Math.PI / 2);
  solid(x, z, 5.8, 5.8, 4.1); sh.add(x + .6, z + .6, 9, 9);
  // tumpukan ban
  for (let i = 0; i < 3; i++) b.torus('#2b3346', 21.8, .24 + i * .36, 28.6, .5, .2, Math.PI / 2);
  solid(21.8, 28.6, 1.3, 1.3, 1.1, 0, false);
}

function launchPad(b, sh, signs) {
  const {x, z} = PAD;
  b.cyl('#c6cfe0', x, .1, z, 5.6, 5.9, .2, 24); b.cyl('#8b96ad', x, .21, z, 4.2, 4.2, .04, 24); b.cyl('#ffd23f', x, .235, z, 3.1, 3.1, .03, 24); b.cyl('#6c7791', x, .255, z, 2.5, 2.5, .02, 24);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.ball(i % 2 ? '#ff5a4f' : '#fff6a8', x + Math.cos(a) * 4.9, .3, z + Math.sin(a) * 4.9, .22, 0); }
  // menara peluncur merah-putih di belakang-samping
  const tx = x - 3.6, tz = z - 3, t = new Bld();
  for (let i = 0; i < 6; i++) {
    const col = i % 2 ? '#fff' : '#ff5a4f', y = .9 + i * 1.7;
    for (const [dx, dz] of [[-.6, -.6], [.6, -.6], [-.6, .6], [.6, .6]]) t.box(col, tx + dx, y, tz + dz, .24, 1.7, .24, 0);
    t.box(col, tx, y + .85, tz, 1.5, .16, 1.5, 0);
    t.rbox(col, tx, y, tz + .62, .1, 2, .1, 0, 0, 0, i % 2 ? .65 : -.65);
  }
  t.box('#ffd23f', tx, 11.3, tz, 1.9, .4, 1.9, .12); t.ball('#ff5a4f', tx, 11.9, tz, .38, 1);
  t.rbox('#c6cfe0', tx + 1.6, 6, tz + 1.3, 3, .2, .5, 0, 0, -.7, 0);
  solid(tx, tz, 1.8, 1.8, 11.5, 0, false);
  fader([new Mesh(t.geometry(), faderMat())], tx + .4, tz + .3, 3, 2.6, 0, 12.3);
  // papan penanda roket di depan landasan
  for (const px of [6.6]) { b.cyl('#8a5a32', px, 1, z + 4.5, .15, .15, 2, 6); signs.add(6, px, 2.6, z + 4.5, 1.8, 0); solid(px, z + 4.5, .5, .5, 3, 0, false); }
  sh.add(x + 1, z + .5, 8, 8, .29);
}

// gabung geometri hasil Bld (atributnya seragam)
function gabung(list) {
  const out = new BufferGeometry();
  for (const nama of ['position', 'normal', 'color']) {
    const contoh = list[0].attributes[nama], arr = new contoh.array.constructor(list.reduce((n, g) => n + g.attributes[nama].array.length, 0));
    let o = 0;
    for (const g of list) { arr.set(g.attributes[nama].array, o); o += g.attributes[nama].array.length; }
    out.setAttribute(nama, new contoh.constructor(arr, contoh.itemSize, contoh.normalized));
  }
  out.computeBoundingSphere();
  return out;
}
export function bangun(soft, lambert) {
  const it = bangunBertahap(soft, lambert);
  let r;
  do r = it.next(); while (!r.done);
  return r.value;
}
// yield = tempat aman untuk berhenti sebentar (dipakai saat pulang dari Bulan)
export function* bangunBertahap(soft, lambert) {
  solids = []; eaves = []; faders = []; halus = new Bld();
  const b = new Bld(), sh = shadowBatch(), signs = signBatch(), g = new Group();
  // pulau: pasir lalu rumput
  slab(b, '#ffe3a1', 33.8, 3, -1.6, -.05, '#e9b869');
  slab(b, '#8ed65c', 32.6, 2.2, -.1, 0, '#6cb845');
  yield;
  // petak rumput bergradasi supaya tidak rata
  for (let i = 0; i < 70; i++) { const x = ((i * 37.7) % 60) - 30, z = ((i * 23.3 + i * i * 1.7) % 60) - 30, s = 1.4 + (i % 4) * .6; b.cyl(i % 2 ? '#9ee06a' : '#82cd52', x, .002 + (i % 5) * .001, z, s, s, .01, 7); }
  const road = ringSamples();
  ribbon(b, '#dcd6cc', road, -4.4, 4.4, .02);
  ribbon(b, '#6d7890', road, -3, 3, .035);
  ribbon(b, '#fff', road, 2.68, 2.86, .045); ribbon(b, '#fff', road, -2.86, -2.68, .045);
  // marka putus-putus
  for (let k = -9; k <= 9; k += 3) for (const s of [-ROAD, ROAD]) { b.box('#ffe066', k, .048, s, 1.4, .012, .22, 0); b.box('#ffe066', s, .048, k, .22, .012, 1.4, 0); }
  for (let q = 0; q < 4; q++) for (let i = 1; i < 6; i += 2) { const a = (q + i / 6) * Math.PI / 2, c = ROAD - ROAD_R, cx = [c, -c, -c, c][q], cz = [c, c, -c, -c][q]; b.box('#ffe066', cx + Math.cos(a) * ROAD_R, .048, cz + Math.sin(a) * ROAD_R, .22, .012, 1.2, 0, -a); }
  // zebra cross
  // garis sejajar arah laju (sumbu x), berjajar melintasi jalan
  for (let i = -2; i <= 2; i++) b.box('#fff', 0, .05, 17 + i * 1.12, 3.4, .014, .55, 0);
  // jalan setapak taman
  b.box('#f3d9a4', 0, .02, 0, 2.6, .016, 28, 0); b.box('#f3d9a4', 0, .025, 1, 28, .016, 2.6, 0); b.cyl('#f3d9a4', 0, .03, 1, 3.2, 3.2, .016, 20);
  // ke landasan
  b.box('#f3d9a4', 0, .02, -21.3, 3.2, .016, 2, 0);
  // parkiran mobil merah
  b.box('#b9c3d8', 4.2, .04, 6, 4.2, .016, 5.6, 0); for (const x of [2.3, 6.1]) b.box('#fff', x, .052, 6, .18, .012, 5, 0);
  signs.add(5, 8.2, 2.3, 3.5, 1.5, -.3); b.cyl('#8a5a32', 8.2, .8, 3.45, .12, .12, 1.6, 6); solid(8.2, 3.45, .4, .4, 2, 0, false);

  const houses = [
    [-26, -16, 1, '#ffd36b', '#e8575f', 4.4, null], [-26, -5, 1, '#8fd3f4', '#2f80ed', 3.6, 0], [-26, 6, 1, '#ffb3c6', '#a45cf0', 4.6, 7], [-26, 16.2, 1, '#b8e986', '#2e9e57', 3.4, 2],
    [26, -16, 3, '#c9b3ff', '#6c4fd1', 3.6, 1], [26, -5, 3, '#ffcf9e', '#e2673a', 4.6, null], [26, 6.5, 3, '#9ee8d0', '#12998a', 3.5, 3], [26, 16.4, 3, '#fff1a8', '#f08c2b', 4.4, null],
    [-15.5, 27, 2, '#ff9d8a', '#c9405a', 3.6, 0], [-5, 27, 2, '#a9dcff', '#4466cc', 4.4, null], [5.5, 27, 2, '#ffe08a', '#e8364f', 3.5, 1], [15.5, 27, 2, '#d5f0a0', '#c46b2e', 4.5, null]];
  yield;
  for (const h of houses) { house(b, sh, signs, ...h); yield; }
  const tex = signAtlas();
  yield;
  const parkir = parkiran(b, sh); playground(b, sh); fountain(b, sh); carWash(tex); garage(b, sh, signs); launchPad(b, sh, signs);
  yield;

  [[-11.3, -12, 0], [11.6, -3.4, 1], [-11.5, 11.5, 2], [11.5, 11.5, 0], [-11.5, 2, 1], [11.5, -13, 2]].forEach(([x, z, k]) => tree(sh, x, z, k));
  [[-27.5, -27.5, 0], [27.5, -27.5, 0], [22.5, -27.5, 1], [-22, -28, 1], [-31, 0.5, 1], [31, .5, 2], [28.5, -22.5, 1], [-28.5, -22, 2], [-31, 11.2, 0], [0, 31, 2], [-10.3, 31, 1], [10.5, 31, 0]].forEach(([x, z, k]) => tree(sh, x, z, k, .95));
  yield;
  // semak, bunga, bangku, lampu jalan (hiasan, bisa dilewati)
  for (let i = 0; i < 90; i++) {
    const a = i * 2.39996, r = 4.5 + (i * 7.31 % 9);
    let x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.abs(x) < 2.2 || Math.abs(z - 1) < 2.2 || (x > 1.6 && x < 7 && z > 2.5 && z < 10) || (x > 2 && x < 11 && z < -7.5) || (x < -5 && z < -4)) continue;
    halus.cyl('#3fa34d', x, .2, z, .03, .03, .4, 4); halus.ball(['#ff6b9d', '#fff', '#ffd21f', '#c99cf5', '#ff8c4b'][i % 5], x, .45, z, .17, 0, .7);
  }
  for (const [x, z] of [[-3, 12.6], [3, 12.6], [-12.5, -3], [12.6, 3.8], [-3, -13], [3.2, -13]]) { b.ball('#43b04f', x, .25, z, .65, 0, .8); b.ball('#5cc75c', x + .55, .18, z + .15, .45, 0, .8); }
  const tiangB = new Bld();
  let tiangKotak;
  for (const [x, z] of [[-12.6, -12.6], [12.6, 12.6], [-12.6, 12.6], [12.6, -7], [21.6, -13.4], [-21.6, 8.6], [-21.6, -13.4], [21.6, 9.1], [-8.2, 21.6], [8.7, 21.6]]) {
    // tiang di dekat perhentian Pemadam dipisah agar bisa disingkirkan selama misi itu
    const t = x === -8.2 ? tiangB : b;
    t.cyl('#5a6580', x, 1.5, z, .1, .14, 3, 6); t.box('#ffcf3f', x, 3.1, z, .55, .2, .55, .08); t.ball('#fff6c0', x, 3.35, z, .3, 0); solid(x, z, .35, .35, 3.4, 0, false);
    if (t === tiangB) tiangKotak = solids[solids.length - 1]; sh.add(x + .2, z + .2, 1.2, 1.2);
  }
  yield;
  // pagar putih rendah di sekeliling
  // bagian pagar di mulut jalan penghubung dipisah: menjadi palang yang hilang saat jalan dibuka
  const pintu = {UT: new Bld(), UB: new Bld(), B: new Bld()};
  for (let k = -30; k <= 30; k += 2.5) for (const [x, z, r] of [[k, -FENCE, 0], [k, FENCE, 0], [-FENCE, k, 1], [FENCE, k, 1]]) {
    const utara = z === -FENCE && !r, barat = x === -FENCE && r;
    const g2 = utara && k >= 15 && k <= 22.5 ? pintu.UT : utara && k >= -25 && k <= -17.5 ? pintu.UB : barat && k >= -15 && k <= -7.5 ? pintu.B : null;
    // tiang di tepi mulut jalan tetap di kota
    (g2 && k !== 15 && k !== -25 && k !== -15 ? g2 : b).box('#fff', x, .38, z, .26, .76, .26, 0);
    (g2 || b).box('#fff', x + (r ? 0 : 1.25), .5, z + (r ? 1.25 : 0), r ? .1 : 2.5, .14, r ? 2.5 : .1, 0);
  }
  for (const [p, x, z, r] of [[pintu.UT, 20, -FENCE, 0], [pintu.UB, -20, -FENCE, 0], [pintu.B, -FENCE, -10, 1]])
    for (let i = 0; i < 10; i++) { const o = -2.25 + i * .5; p.box(i % 2 ? '#fff' : '#ff5a4f', x + (r ? 0 : o), 1, z + (r ? o : 0), r ? .22 : .5, .34, r ? .5 : .22, 0); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { b.box('#fff', sx * 31.9, .38, sz * 31.9, .3, .76, .3, 0); }
  // pulau kecil dan perahu di laut
  for (const [x, z, s] of [[-70, 40, 1], [84, -14, 1.4], [56, 26, .9]]) { b.cyl('#ffe3a1', x, -.6, z, 6 * s, 7 * s, 1.2, 10); b.cone('#5cc75c', x, 2 * s, z, 3.4 * s, 4.4 * s, 8); b.cone('#46b64f', x + 3 * s, 1.3 * s, z + s, 2 * s, 2.8 * s, 7); }
  for (const [x, z, c] of [[0, -40, '#e8364f'], [44, 2, '#2f80ed'], [-46, 18, '#ff8c2b']]) { b.box(c, x, -.3, z, 4, 1, 1.7, .45); b.box('#fff', x, .5, z, 1.6, .7, 1.2, .2); b.cyl('#8a5a32', x + .6, 1.6, z, .08, .08, 2.4, 5); b.tri('#fff', [x + .65, 2.8, z], [x + .65, 1.1, z], [x + 2, 1.2, z]); b.tri('#fff', [x + .65, 1.1, z], [x + .65, 2.8, z], [x + 2, 1.2, z]); }

  yield;
  const city = new Mesh(b.geometry(), lambert);
  yield;
  const tiang = new Mesh(tiangB.geometry(), lambert);
  g.add(tiang);
  g.add(city, sh.mesh(soft), signs.mesh(tex));
  // tiap benda pudar punya grup sendiri supaya bisa diganti versi gabungan saat jauh; papan (part lain) selalu tampak
  const pudarG = faders.map(f => { const s = new Group(); s.add(f.parts[0]); g.add(s); if (f.parts.length > 1) g.add(...f.parts.slice(1)); return s; });
  const hias = new Mesh(halus.geometry(), lambert);
  const gerbang = {};
  for (const k in pintu) { gerbang[k] = new Mesh(pintu[k].geometry(), lambert); g.add(gerbang[k]); }
  g.add(hias);
  yield;
  // versi jauh: semua benda pudar pada opasitas penuh dalam satu mesh (bentuknya sama persis)
  const jauhMesh = new Mesh(gabung(faders.map(f => f.parts[0].geometry)), lambert);
  g.add(jauhMesh);
  // indeks mesh gabungan hanya berisi benda yang sedang jauh dari pemain: draw call turun tanpa mengubah tampilan
  const jumlah = faders.map(f => f.parts[0].geometry.attributes.position.count), total = jumlah.reduce((a, n) => a + n, 0);
  const indeks = new BufferAttribute(new (total > 65535 ? Uint32Array : Uint16Array)(total), 1), jauhnya = faders.map(() => false);
  jauhMesh.geometry.setIndex(indeks); jauhMesh.geometry.setDrawRange(0, 0); jauhMesh.visible = false;

  yield;
  // laut + buih
  const sea = new Mesh(new PlaneGeometry(600, 600), new MeshLambertMaterial({color: '#38bdea'}));
  sea.rotation.x = -Math.PI / 2; sea.position.y = -.9; g.add(sea);
  const fb = new Bld(); fb.box('#fff', 0, 0, 0, 2.2, .08, .35, 0);
  const foam = new InstancedMesh(fb.geometry(), new MeshBasicMaterial({color: '#e8fbff'}), 70), o = new Object3D(), foamAt = [];
  for (let i = 0; i < 70; i++) {
    const side = i % 4, k = ((i * 17.3) % 72) - 36, d = 34.6 + (i % 3) * (i % 7) * 1.4;
    foamAt.push(side < 2 ? [k, side ? d : -d, 0] : [side === 2 ? d : -d, k, Math.PI / 2]);
  }
  g.add(foam); foam.frustumCulled = false;

  // awan balok
  const cb = new Bld();
  cb.box('#fff', 0, 0, 0, 5, 1.8, 3, .8); cb.box('#fff', 1.2, 1.1, 0, 2.6, 1.8, 2.4, .8); cb.box('#f4fbff', -2.4, -.1, .4, 2.4, 1.4, 2.2, .6);
  const clouds = new InstancedMesh(cb.geometry(), new MeshLambertMaterial({vertexColors: true, emissive: '#6d8496', fog: false}), 11), cloudAt = [];
  for (let i = 0; i < 11; i++) cloudAt.push([((i * 41) % 130) - 65, 20 + (i * 5 % 11), -62 + ((i * 29) % 124), .8 + (i % 3) * .35]);
  g.add(clouds); clouds.frustumCulled = false;

  let t = 0;
  const tick = dt => {
    t += dt;
    for (let i = 0; i < 11; i++) {
      const c = cloudAt[i]; c[0] += dt * (.5 + (i % 3) * .2); if (c[0] > 75) c[0] = -75;
      o.position.set(c[0], c[1], c[2]); o.scale.setScalar(c[3]); o.rotation.set(0, 0, 0); o.updateMatrix(); clouds.setMatrixAt(i, o.matrix);
    }
    clouds.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 70; i++) {
      const f = foamAt[i], s = .35 + .65 * Math.abs(Math.sin(t * .8 + i * 1.7));
      o.position.set(f[0], -.86, f[1]); o.rotation.set(0, f[2], 0); o.scale.set(s, 1, s); o.updateMatrix(); foam.setMatrixAt(i, o.matrix);
    }
    foam.instanceMatrix.needsUpdate = true;
  };
  tick(0);

  // langit bergradasi (memudar saat roket naik)
  const skyG = new SphereGeometry(260, 20, 12), P = skyG.attributes.position, col = [], top = new Color('#3f9fef'), low = new Color('#cdefff'), c = new Color();
  for (let i = 0; i < P.count; i++) { c.copy(low).lerp(top, Math.min(1, Math.max(0, P.getY(i) / 150))); col.push(c.r, c.g, c.b); }
  skyG.setAttribute('color', new Float32BufferAttribute(col, 3));
  const sky = new Mesh(skyG, new MeshBasicMaterial({vertexColors: true, side: BackSide, fog: false, transparent: true, depthWrite: false}));
  sky.renderOrder = -1; sky.frustumCulled = false;

  // landasan: roket itu sendiri adalah mesh inti, kotaknya milik zona
  solid(PAD.x, PAD.z, 3.4, 3.4, 9);
  // kamera paling jauh sekitar 10 dari pemain, jadi benda > 17 tidak pernah perlu dipudarkan
  const jauh = (semua, x, z) => {
    hias.visible = !semua;
    let ubah = false;
    for (let i = 0; i < faders.length; i++) {
      const f = faders[i], d = Math.hypot(Math.max(f.x0 - x, 0, x - f.x1), Math.max(f.z0 - z, 0, z - f.z1)), j = semua || d > (jauhnya[i] ? 14 : 17);
      if (j !== jauhnya[i]) { jauhnya[i] = j; pudarG[i].visible = !j; ubah = true; }
    }
    if (!ubah) return;
    let n = 0;
    for (let i = 0, v = 0; i < faders.length; v += jumlah[i++]) if (jauhnya[i]) for (let k = 0; k < jumlah[i]; k++) indeks.array[n++] = v + k;
    indeks.needsUpdate = true; jauhMesh.geometry.setDrawRange(0, n); jauhMesh.visible = n > 0;
  };
  return {group: g, sky, tick, solids, eaves, faders, parkir, gerbang, jauh, awan: y => { clouds.position.y = y; }, tiang: ada => { tiang.visible = ada; tiangKotak.mati = !ada; }};
}

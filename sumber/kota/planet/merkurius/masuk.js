// Zona Merkurius (merkurius.js): tanah abu penuh kawah, garis tegas siang dan malam di tengah peta, Matahari raksasa,
// termometer di layar, dan tiga kejutan. Gravitasi sama dengan Mars.
// Terang-gelap dipanggang ke warna titik (lampu mesin tidak bisa berbeda per tempat): x > 0 siang, x < 0 malam.
import {Group,Mesh,MeshBasicMaterial,SphereGeometry,CircleGeometry,BufferGeometry,Float32BufferAttribute,Points,PointsMaterial,Color,BackSide,DoubleSide} from 'three';
import {Bld,R,S,P,cam,input,PI,TAU,clamp,wrap,say,tone,bintang,ICONS} from 'kota-inti';
import {dasarZona,tombolPulang,stikerPlanet,progres} from '../bersama.js';
import {baju} from '../baju.js';
import {buatMisiSuhu,ALAT,POS} from './misi.js';

/* global VERSI */
const RUMAH_ES = {x: -20, z: 7, r: 4.2};
const WAHANA = {x: 20, z: 11};
export const PANGGUNG = [{x: 0, z: -26.5, h: 1.7, w: 3.4}, {x: 0, z: -30.5, h: 3.3, w: 3.2}];
const KAWAH_GELAP = [[8, -29, 4], [13.5, -20, 3.6]];
// kawah yang selalu berbayang: sangat dingin walau berada di sisi siang
const diBayangan = () => KAWAH_GELAP.some(([x, z, r]) => Math.hypot(P.x - x, P.z - z) < r);
const LANGIT = '#05061a';
const KAWAH = [[14, 5, 3.4], [23, -5, 2.4], [8, 17, 2.8], [27, 22, 4], [19, -30, 3], [-13, 2, 3], [-22, -9, 4.4], [-9, 18, 2.6], [-27, 24, 3.6], [-18, -28, 3.2], [3, 26, 3], [-4, 10, 1.6], [5, -1, 1.3], [31, 9, 2.2], [-30, -20, 2.6]];
const acak = i => { const v = Math.sin(i * 91.7 + 1.3) * 43758.5453; return v - Math.floor(v); };

ICONS.mrk_suhu = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4a28 28 0 0 0 0 56Z" fill="#35408a"/><path d="M32 4a28 28 0 0 1 0 56Z" fill="#ffd21f"/><rect x="25" y="12" width="14" height="30" rx="7" fill="#fff" stroke="#1d2557" stroke-width="3"/><circle cx="32" cy="45" r="11" fill="#e8364f" stroke="#1d2557" stroke-width="3"/><path d="M32 43V24" stroke="#e8364f" stroke-width="6" stroke-linecap="round"/></svg>';

// panggang terang-gelap: sisi malam digelapkan dan dibirukan (tetap terbaca)
function panggang(g) {
  const p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color;
  for (let i = 0; i < p.count; i += 3) {
    const malam = p.getX(i) + p.getX(i + 1) + p.getX(i + 2) < 0;
    for (let k = i; k < i + 3; k++) {
      if (malam) { const f = .8 + .3 * Math.max(0, n.getY(k)); c.setXYZ(k, c.getX(k) * .065 * f, c.getY(k) * .095 * f, c.getZ(k) * .25 * f); }
      else { // cahaya Matahari yang dekat: sangat terang dan hangat
        const f = .72 + .62 * Math.max(0, n.getX(k) * .7 + n.getY(k) * .62 + n.getZ(k) * .35); c.setXYZ(k, Math.min(1, c.getX(k) * f * 1.12), Math.min(1, c.getY(k) * f * 1.02), Math.min(1, c.getZ(k) * f * .86)); }
    }
  }
  return g;
}

// dirakit bertahap supaya tiap irisan pemasangan tetap pendek
function* dunia(polos) {
  const b = new Bld(), padat = [];
  const kotak = (x, z, w, d, y1, cam = false) => padat.push({x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y0: 0, y1, cam});
  // tanah dua bagian yang bertemu tepat di garis siang-malam
  for (const s of [-1, 1]) for (let j = -6; j < 6; j++) {
    const x0 = s < 0 ? -120 : .02, x1 = s < 0 ? -.02 : 120;
    b.quad('#ded3c0', [x0, 0, j * 20], [x0, 0, j * 20 + 20], [x1, 0, j * 20 + 20], [x1, 0, j * 20]);
  }
  for (let i = 0; i < 90; i++) { const x = acak(i) * 76 - 38, z = acak(i + 200) * 76 - 38, r = .6 + acak(i + 400) * 2.2; if (Math.abs(x) > r + .4) b.cyl(i % 2 ? '#bfb5a7' : '#d9d0c2', x, .004 + (i % 6) * .001, z, r, r, .01, 9); }
  for (let i = 0; i < 150; i++) { const x = acak(i + 600) * 70 - 35, z = acak(i + 800) * 70 - 35; b.ball(i % 2 ? '#8f877d' : '#e8e0d2', x, .05, z, .09 + (i % 4) * .05, 0, .7); }
  yield;
  // banyak kawah
  for (const [x, z, r] of KAWAH) { b.cyl('#a99f92', x, .03, z, r, r, .02, 20); b.cyl('#938a7e', x - r * .14, .045, z + r * .1, r * .58, r * .58, .012, 16); b.torus('#e6ddcd', x, -.05, z, r, .36, PI / 2, 0, TAU, 22); }
  for (let i = 0; i < 34; i++) { const x = acak(i + 1000) * 66 - 33, z = acak(i + 1200) * 66 - 33, r = .5 + acak(i + 1300) * .7; if (Math.abs(x) > 2 && !(Math.abs(x) < 15 && z > -30 && z < -4)) { b.cyl('#a99f92', x, .025, z, r, r, .015, 10); b.torus('#e6ddcd', x, -.02, z, r, .12, PI / 2, 0, TAU, 12); } }
  // kawah berbayang: dasarnya gelap walau di sisi siang
  for (const [x, z, r] of KAWAH_GELAP) { b.cyl('#2b2836', x, .05, z, r, r, .02, 24); b.cyl('#141220', x - .2, .065, z - .15, r * .86, r * .86, .012, 22); b.torus('#e6ddcd', x, -.05, z, r, .46, PI / 2, 0, TAU, 24); }
  // kawah es di sisi malam
  b.cyl('#a99f92', RUMAH_ES.x, .03, RUMAH_ES.z, RUMAH_ES.r, RUMAH_ES.r, .02, 22); b.torus('#e6ddcd', RUMAH_ES.x, -.05, RUMAH_ES.z, RUMAH_ES.r, .45, PI / 2, 0, TAU, 24);
  // batu bertingkat tepat di garis: dari atas terlihat siang dan malam sekaligus
  for (const q of PANGGUNG) {
    for (const s of [-1, 1]) { b.box('#b3a99b', q.x + s * q.w / 4, q.h / 2, q.z, q.w / 2 - .02, q.h, q.w, .12); b.box('#efe6d5', q.x + s * q.w / 4, q.h - .08, q.z, q.w / 2 - .02, .2, q.w + .2, .05); }
    kotak(q.x, q.z, q.w, q.w, q.h, true);
  }
  yield;
  // wahana tua
  const {x: wx, z: wz} = WAHANA;
  b.box('#e0b24a', wx, 1.1, wz, 2, 1, 1.6, .2); b.cyl('#c9d3e6', wx, 2, wz, .09, .09, 1, 8);
  for (const s of [-1, 1]) { b.box('#31508f', wx + s * 2, 1.2, wz, 1.8, .08, 1.1, .02); b.cyl('#8b96ad', wx + s * 1.1, 1.2, wz, .05, .05, .4, 6, 0, 0, PI / 2); b.rbox('#c9d3e6', wx + s * .9, .45, wz, .14, 1.1, .14, 0, 0, 0, s * .5); }
  kotak(wx, wz, 2.2, 1.8, 1.6, true);
  // perbukitan batas
  for (let i = 0; i < 44; i++) {
    const a = i * TAU / 44 + .02, c = Math.cos(a), s = Math.sin(a), k = 1 / Math.max(Math.abs(c), Math.abs(s)), r = 6 + (i * 5 % 5);
    b.ball(i % 2 ? '#a39a8d' : '#bcb2a4', c * k * 43, -1.8, s * k * 43, r, 1, i % 3 ? .55 : .75);
    if (i % 2) b.ball('#8e867b', c * k * 57, -1.5, s * k * 57, r + 2, 1, .7);
  }
  // pos alat: tiga landasan di garis siang-malam
  for (const a of ALAT.slice(0, 2)) alas(b, a);
  const lis = [];
  for (const s of [-1, 1]) lis.push({x0: s < 0 ? -70 : 36, x1: s < 0 ? -36 : 70, z0: -70, z1: 70, y0: 0, y1: 5.8, cam: true}, {x0: -70, x1: 70, z0: s < 0 ? -70 : 36, z1: s < 0 ? -36 : 70, y0: 0, y1: 5.8, cam: true});
  yield;
  const g0 = b.geometry(true);
  yield;
  const tanah = new Mesh(panggang(g0), polos);
  yield;
  // garis batas yang bercahaya
  const g = new Bld();
  g.box('#ffd98a', 0, .03, 0, .16, .06, 120, 0); g.box('#8a6a86', -.24, .025, 0, .3, .05, 120, 0);
  return {tanah, garis: new Mesh(g.geometry(), polos), padat, lis};
}
function alas(b, a) {
  b.cyl('#fff6dc', a.x, .12, a.z, 1.5, 1.65, .24, 20); b.torus('#ffc928', a.x, .26, a.z, 1.3, .13, PI / 2, 0, TAU, 20); b.cyl('#c9d3e6', a.x, .55, a.z, .3, .42, .6, 10);
}

// kristal es terang di dasar kawah yang selalu gelap (tidak ikut digelapkan)
function es(polos) {
  const b = new Bld(), e = RUMAH_ES;
  b.cyl('#14203f', e.x, .05, e.z, e.r * .8, e.r * .8, .02, 20);
  for (let i = 0; i < 14; i++) { const a = i * 2.4, r = .3 + (i % 5) * .55, x = e.x + Math.cos(a) * r, z = e.z + Math.sin(a) * r, t = .45 + (i % 3) * .4; b.cone(i % 2 ? '#e9fcff' : '#86d6ff', x, t / 2 + .05, z, .2 + (i % 3) * .06, t, 6, i); }
  return new Mesh(b.geometry(), polos);
}

// langit hitam berbintang (hampir tidak ada udara, juga di siang hari), mengikuti posisi kamera
const ARAH_SURYA = [.24, .13, -.96];
function angkasa(polos) {
  const grup = new Group();
  const kubah = new SphereGeometry(200, 28, 16), p = kubah.attributes.position, col = [], c = new Color();
  const malam = new Color(LANGIT), siang = new Color('#080719'), korona = new Color('#2c2620'), arah = ARAH_SURYA;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / 200, y = p.getY(i) / 200, z = p.getZ(i) / 200;
    c.copy(malam).lerp(siang, clamp((x + .12) * 2.6, 0, 1));
    c.lerp(korona, Math.pow(Math.max(0, x * arah[0] + y * arah[1] + z * arah[2]), 90));
    col.push(c.r, c.g, c.b);
  }
  kubah.setAttribute('color', new Float32BufferAttribute(col, 3));
  const langit = new Mesh(kubah, new MeshBasicMaterial({vertexColors: true, side: BackSide, fog: false, depthWrite: false}));
  langit.renderOrder = -2; langit.frustumCulled = false;
  const pos = [];
  for (let i = 0; i < 460; i++) { const a = acak(i + 2000) * TAU, y = acak(i + 2600) * .9, q = Math.sqrt(1 - y * y); const x = Math.cos(a) * q; if (x > .1 && i % 3) continue; pos.push(x * 180, y * 180, Math.sin(a) * q * 180); }
  const sg = new BufferGeometry(); sg.setAttribute('position', new Float32BufferAttribute(pos, 3));
  const stars = new Points(sg, new PointsMaterial({color: '#fff6d0', size: 2.2, sizeAttenuation: false, fog: false}));
  stars.frustumCulled = false;
  const b = new Bld();
  b.ball('#fffef6', arah[0] * 165, arah[1] * 165, arah[2] * 165, 13, 3);
  const inti = new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true, fog: false}));
  // silau: cincin cahaya yang memudar dan sinar panjang, ditambahkan ke warna langit
  const vp = [], vc = [], N = 48, lapis = [[12, 1, .97, .86], [17, .3, .27, .2], [31, 0, 0, 0]];
  const titik = (a, r) => [Math.cos(a) * r, Math.sin(a) * r, 0];
  const isi = (a, r, w) => { vp.push(...titik(a, r)); vc.push(w[1], w[2], w[3]); };
  for (let i = 0; i < N; i++) {
    const a = i / N * TAU, d = (i + 1) / N * TAU;
    for (let k = 0; k < 2; k++) for (const [w, l] of [[a, k], [d, k], [d, k + 1], [a, k], [d, k + 1], [a, k + 1]]) isi(w, lapis[l][0], lapis[l]);
  }
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8 + .2, pj = i % 2 ? 27 : 42;
    for (const [w, r, t] of [[a - .11, 13, .5], [a + .11, 13, .5], [a, pj, 0]]) { vp.push(...titik(w, r)); vc.push(t, t * .9, t * .62); }
  }
  const sinar = new BufferGeometry();
  sinar.setAttribute('position', new Float32BufferAttribute(vp, 3)); sinar.setAttribute('color', new Float32BufferAttribute(vc, 3));
  const ms = new MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false, fog: false, side: DoubleSide});
  ms.blending = 2;
  const silau = new Mesh(sinar, ms);
  silau.position.set(arah[0] * 163, arah[1] * 163, arah[2] * 163); silau.lookAt(0, 0, 0); silau.frustumCulled = false;
  grup.add(langit, stars, inti, silau);
  return grup;
}

// getar panas: pita cahaya tipis yang bergelombang di kaki cakrawala sisi siang
function getar() {
  const N = 40, pos = [], col = [];
  const sisi = [[.5, -37.5, 40, -37.5], [37.5, -40, 37.5, 30]];
  for (const [x0, z0, x1, z1] of sisi) for (let lapis = 0; lapis < 1; lapis++) for (let i = 0; i < N; i++) {
    const t = i / N, u = (i + 1) / N;
    const q = (v, k) => { pos.push(x0 + (x1 - x0) * v, .8 + lapis + k * .7, z0 + (z1 - z0) * v); const c = k === 1 ? .09 * Math.min(1, v * 6, (1 - v) * 6) : 0; col.push(c, c * .62, c * .3); };
    for (const k of [0, 1]) { q(t, k); q(u, k); q(u, k + 1); q(t, k); q(u, k + 1); q(t, k + 1); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('color', new Float32BufferAttribute(col, 3));
  const m = new MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false, fog: false, side: DoubleSide});
  m.blending = 2;
  const mesh = new Mesh(g, m); mesh.frustumCulled = false;
  const asal = Float32Array.from(pos), p = g.attributes.position;
  return {mesh, gerak(waktu) {
    for (let i = 0; i < p.count; i++) { const j = i * 3; p.array[j + 1] = asal[j + 1] + Math.sin(waktu * 5 + (asal[j] + asal[j + 2]) * 1.3 + asal[j + 1] * 4) * .16; }
    p.needsUpdate = true;
  }};
}

// ── alat tolong ──
function bentukAlat(id) {
  const b = new Bld();
  if (id === 'payung') {
    b.cyl('#c9d3e6', 0, .1, 0, .07, .07, 1.5, 8); b.cone('#eef8ff', 0, .98, 0, 1.15, .55, 10); b.torus('#ffc928', 0, .72, 0, 1.12, .09, PI / 2, 0, TAU, 20);
    b.ball('#ffc928', 0, 1.3, 0, .13, 1); for (let i = 0; i < 5; i++) { const a = i * TAU / 5; b.ball('#8fd8ff', Math.cos(a) * .58, 1.02, Math.sin(a) * .58, .13, 0, .5); }
    b.torus('#e8364f', .16, -.65, 0, .16, .07, 0, 0, PI, 10);
  } else if (id === 'selimut') {
    b.box('#ff7a2f', 0, -.08, 0, 1.9, .42, 1.3, .18); b.box('#ffb03a', 0, .34, 0, 1.75, .42, 1.2, .18);
    for (const x of [-.55, .05, .65]) { b.box('#c8283a', x, -.08, .66, .22, .44, .04, 0); b.box('#c8283a', x, .34, .61, .22, .44, .04, 0); b.box('#c8283a', x, .56, 0, .22, .04, 1.18, 0); }
    b.box('#fff1d6', 0, .13, .67, 1.8, .07, .03, 0);
  } else {
    b.cyl('#4a5268', 0, -.45, 0, .55, .65, .28, 12); b.ball('#fff27a', 0, .15, 0, .55, 2); b.cyl('#4a5268', 0, .75, 0, .42, .55, .22, 12);
    b.torus('#c9d3e6', 0, .86, 0, .34, .06, 0, 0, PI, 12);
    for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; b.cyl('#4a5268', Math.cos(a) * .5, .15, Math.sin(a) * .5, .05, .05, .9, 6); }
  }
  return b.geometry();
}
// robot kecil: warna DAN bentuk menunjukkan keadaannya
function bentukRobot(jenis) {
  const b = new Bld(), warna = {panas: ['#f0593f', '#ffb199'], dingin: ['#4f9fe8', '#cfeeff'], gelap: ['#8d62cf', '#d3bdf5']}[jenis];
  for (const s of [-1, 1]) b.box('#4a5268', s * .34, .16, 0, .4, .3, .7, .1);
  b.box(warna[0], 0, .8, 0, 1.15, .95, .8, .26); b.box(warna[1], 0, .75, .42, .6, .45, .05, .08);
  b.box(warna[0], 0, 1.72, 0, 1.05, .82, .8, .28); b.box('#1d2540', 0, 1.72, .4, .84, .52, .05, .12);
  for (const s of [-1, 1]) {
    const r = jenis === 'gelap' ? .16 : .1;
    b.ball('#fff', s * .2, 1.78, .44, r, 1); b.ball('#1d2540', s * .2, 1.77, .44 + r * .8, r * .5, 0);
    // tangan: panas mengipas ke samping, dingin memeluk badan, takut menutup pipi
    if (jenis === 'panas') b.rbox(warna[1], s * .84, 1.08, .1, .2, .7, .22, .08, 0, 0, s * 1.05);
    else if (jenis === 'dingin') b.rbox(warna[1], s * .3, .8, .52, .75, .2, .2, .08, 0, 0, s * .5);
    else b.rbox(warna[1], s * .6, 1.35, .4, .2, .7, .2, .08, -.4, 0, s * .5);
  }
  if (jenis === 'panas') { b.box('#c8283a', 0, 1.52, .44, .3, .14, .03, .05); b.cone('#ffd21f', 0, 2.42, 0, .24, .55, 6); b.cone('#ff8c1f', .2, 2.32, 0, .15, .34, 6); }
  else if (jenis === 'dingin') { for (let i = -2; i <= 2; i++) b.add(cangkok, '#f4fdff', i * .22, 1.2 + (i % 2 ? .05 : -.02), .38, PI, 0, 0, 0, {x: .09, y: .3 + (i % 2 ? 0 : .12), z: .09}); b.ball('#ffffff', -.2, 2.2, 0, .3, 0, .6); b.ball('#ffffff', .25, 2.16, .1, .22, 0, .6); }
  else { b.torus('#1d2540', 0, 1.53, .45, .09, .03, 0, 0, TAU, 8); b.cyl('#c9d3e6', 0, 2.3, 0, .04, .04, .35, 6); b.ball('#4a5268', 0, 2.52, 0, .14, 1); }
  return b.geometry();
}
const cangkok = new Bld().cone('#fff', 0, 0, 0, 1, 1, 6).geometry(true);
// lambang di atas kepala: matahari, serpih salju, bulan sabit
function bentukLambang(jenis) {
  const b = new Bld();
  b.cyl(jenis === 'panas' ? '#fff4c2' : jenis === 'dingin' ? '#1d4f8c' : '#2a1f55', 0, 0, -.12, .85, .85, .08, 20, PI / 2);
  if (jenis === 'panas') { b.ball('#ff8c1f', 0, 0, 0, .34, 1); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; b.rbox('#ff8c1f', Math.cos(a) * .58, Math.sin(a) * .58, 0, .28, .11, .08, 0, 0, 0, a); } }
  else if (jenis === 'dingin') { for (let i = 0; i < 3; i++) b.rbox('#ffffff', 0, 0, 0, 1.3, .14, .08, 0, 0, 0, i * PI / 3); for (let i = 0; i < 6; i++) { const a = i * PI / 3; b.ball('#ffffff', Math.cos(a) * .66, Math.sin(a) * .66, 0, .13, 0); } }
  else b.torus('#ffe27a', .06, 0, 0, .4, .17, 0, 0, PI * 1.25, 16);
  return b.geometry();
}

// termometer besar: tinggi dan warna cairan, gambar, dan tulisan
function termometer() {
  const el = document.createElement('div');
  el.id = 'mrkSuhu'; el.setAttribute('role', 'status');
  el.style.cssText = 'position:absolute;z-index:2;left:8px;bottom:12px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 6px 5px;border:3px solid #fff;border-radius:22px;pointer-events:none;color:#fff;font:900 13px/1 Fredoka,Nunito,sans-serif';
  const gambar = document.createElement('div'), tulis = document.createElement('b');
  el.append(gambar, tulis); R.el.appendChild(el);
  let isi = '';
  return {
    el,
    tulis(panas) {
      const besar = R.el.clientWidth >= 700 && R.el.clientHeight >= 600, rendah = R.el.clientHeight < 420;
      const tegak = R.el.clientHeight > R.el.clientWidth, kunci = panas + ':' + besar + rendah + tegak;
      if (kunci === isi) return;
      isi = kunci;
      // layar tegak: kecil di tepi kanan, di bawah balon ucapan, supaya tidak menutupi benda di kiri maupun lingkaran stik
      const pendek = tegak && R.el.clientHeight < 700;
      el.style.left = tegak ? 'auto' : '8px'; el.style.right = tegak ? '8px' : 'auto';
      el.style.top = tegak ? pendek ? '160px' : '200px' : 'auto'; el.style.bottom = tegak ? 'auto' : '12px';
      const t = pendek ? 60 : besar ? tegak ? 130 : 190 : rendah || tegak ? 84 : 112;
      const atas = panas ? 10 : 46, warna = panas ? '#e8364f' : '#35b4ff';
      gambar.innerHTML = '<svg viewBox="0 0 40 80" width="' + t / 2 + '" height="' + t + '" aria-hidden="true"><rect x="13" y="3" width="14" height="58" rx="7" fill="#fff" stroke="#1d2557" stroke-width="3"/><circle cx="20" cy="64" r="13" fill="' + warna + '" stroke="#1d2557" stroke-width="3"/><rect x="17" y="' + atas + '" width="6" height="' + (62 - atas) + '" rx="3" fill="' + warna + '"/>' +
        (panas ? '<circle cx="35" cy="12" r="4.5" fill="#ffd21f"/>' : '<path d="M35 6v13M29 9l12 7M29 16l12-7" stroke="#fff" stroke-width="2.4"/>') + '</svg>';
      tulis.textContent = panas ? 'PANAS' : 'DINGIN';
      el.style.background = panas ? '#b8531f' : '#1f3a7a';
      if (besar) tulis.style.fontSize = '20px';
      el.setAttribute('aria-label', panas ? 'Suhu panas sekali' : 'Suhu dingin sekali');
    },
    tampil(v) { if (el.hidden === v) { el.hidden = !v; el.style.display = v ? 'flex' : 'none'; } }
  };
}

function* rakit(lembut, lambert) {
  const polos = new MeshBasicMaterial({vertexColors: true});
  const alam = yield* dunia(polos);
  yield;
  const kristal = es(polos);
  const langit = angkasa(polos);
  yield;
  const robot = {panas: bentukRobot('panas'), dingin: bentukRobot('dingin'), gelap: bentukRobot('gelap')};
  yield;
  const alat = {payung: bentukAlat('payung'), selimut: bentukAlat('selimut'), lampu: bentukAlat('lampu')};
  const lambang = {panas: bentukLambang('panas'), dingin: bentukLambang('dingin'), gelap: bentukLambang('gelap')};
  return {polos, alam, kristal, langit, robot, alat, lambang};
}

window.KOTA.daftar({
  id: 'merkurius', versi: VERSI,
  siapkan: rakit,
  buat(alat, bahan) {
    let b = bahan;
    if (!b) { const it = rakit(alat.lembut, alat.lambert); let r; do r = it.next(); while (!r.done); b = r.value; }
    const {polos, alam, kristal, langit} = b, grup = new Group();
    const panas = getar();
    grup.add(alam.tanah, alam.garis, kristal, langit, panas.mesh);
    alat.sumber.pakai(polos);

    // wahana: piringan antena berputar saat didekati
    const pb = new Bld();
    pb.cyl('#ffffff', 0, .1, 0, .85, .15, .28, 16, -.7); pb.ball('#ff5a4f', 0, .55, .35, .13, 1);
    const piring = new Mesh(pb.geometry(), alat.lambert); piring.position.set(WAHANA.x, 2.6, WAHANA.z); grup.add(piring);
    // landasan lampu (tingkat lanjut)
    const tiga = new Bld(); alas(tiga, ALAT[2]);
    const alasLampu = new Mesh(panggang(tiga.geometry(true)), polos); grup.add(alasLampu);

    const kRobot = {}, kLambang = {}, kAlat = {};
    for (const j of ['panas', 'dingin', 'gelap']) {
      kRobot[j] = alat.kolam(b.robot[j], alat.lambert, 2); kLambang[j] = alat.kolam(b.lambang[j], polos, 2);
    }
    // satu di pos, sisanya di tangan atau di robot yang sudah tertolong
    for (const a of ALAT) { kAlat[a.id] = alat.kolam(b.alat[a.id], a.id === 'lampu' ? polos : alat.lambert, 4); for (let i = 0; i < 4; i++) { kAlat[a.id].ambil(); kAlat[a.id].taruh(i, 0, -30, 0, 0, 0); } }
    // cahaya lampu helm dan lampu robot: cakram yang menambah terang
    const cg = new CircleGeometry(1, 28), cp = cg.attributes.position, cc = [];
    for (let i = 0; i < cp.count; i++) { const tengah = Math.hypot(cp.getX(i), cp.getY(i)) < .1; cc.push(tengah ? .34 : 0, tengah ? .27 : 0, tengah ? .14 : 0); }
    cg.setAttribute('color', new Float32BufferAttribute(cc, 3));
    cg.rotateX(-PI / 2);
    const mc = new MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false, fog: false, side: DoubleSide});
    mc.blending = 2;
    const kCahaya = alat.kolam(cg, alat.sumber.pakai(mc), 3);
    for (let i = 0; i < 3; i++) { kCahaya.ambil(); kCahaya.taruh(i, 0, -30, 0, 0, 0); }

    const setel = baju(alat);
    R.kid.body.add(setel.g); setel.pasang(true);
    const senter = new Mesh(alat.sumber.pakai(new SphereGeometry(.14, 8, 6)), alat.sumber.pakai(new MeshBasicMaterial({color: '#fff6a8'})));
    senter.position.set(0, 2.38, .36); setel.g.add(senter);
    const tombol = tombolPulang();
    const suhu = termometer();

    let daftar = [], bawa = '', sorot = '', lanjut = progres().main.merkurius > 0, pernah = false, malam = P.x < 0, ucapSuhu = 6, kilap = 0, pitaEs = 0;
    const puncak = PANGGUNG.map(() => false);
    const tanda = () => bintang('☀️🌙', 'Di Merkurius');
    function pasangDaftar(d) {
      daftar = d;
      for (const j in kRobot) { kRobot[j].kosong(); kLambang[j].kosong(); }
      for (const q of daftar) { q.i = kRobot[q.jenis].ambil(); q.l = kLambang[q.jenis].ambil(); }
      for (const a of ALAT) for (let i = 1; i < 4; i++) kAlat[a.id].taruh(i, 0, -30, 0, 0, 0);
      for (let i = 1; i < 3; i++) kCahaya.taruh(i, 0, -30, 0, 0, 0);
    }
    let tertolong = 0, lampuMenyala = 0;
    const pakai = {payung: 1, selimut: 1, lampu: 1};
    const misi = buatMisiSuhu({
      siapkan(d, l) { lanjut = l; pasangDaftar(d); pakai.payung = pakai.selimut = pakai.lampu = 1; lampuMenyala = 0; },
      ada: id => id !== 'lampu' || lanjut,
      bawa(id) { bawa = id; },
      sorot(id) { sorot = id; },
      tolong(q) {
        const id = {panas: 'payung', dingin: 'selimut', gelap: 'lampu'}[q.jenis], i = Math.min(3, pakai[id]++);
        if (id === 'payung') kAlat.payung.taruh(i, q.x + .55, 2.75, q.z, 0, 1.15, 0, -.22);
        else if (id === 'selimut') kAlat.selimut.taruh(i, q.x, .75, q.z + .12, 0, .86);
        else { kAlat.lampu.taruh(i, q.x + 1.3, .65, q.z + .4, 0, .9); if (lampuMenyala < 2) kCahaya.taruh(1 + lampuMenyala++, q.x, .13, q.z, 0, 5); }
        kLambang[q.jenis].lepas(q.l);
        for (let n = 0; n < 22; n++) R.parts.emit(['#ffd21f', '#8ff0ff', '#ff9ad6', '#fff'][n % 4], q.x, 2, q.z, Math.cos(n) * 3, 1 + Math.random() * 3, Math.sin(n) * 3, .2, 1, 5);
      },
      // diantar: anak berjalan sendiri pelan-pelan (stik diabaikan lewat s.diam)
      jalan(x, z, dt) {
        const dx = x - P.x, dz = z - P.z, l = Math.hypot(dx, dz);
        if (l < .4) return;
        const v = Math.min(l, 4 * dt);
        P.x += dx / l * v; P.z += dz / l * v; P.yaw = Math.atan2(dx, dz); S.walk += v * 1.6;
      },
      bersih() { /* robot yang tertolong tetap di tempat; yang belum ikut dibereskan */
        for (const q of daftar) if (!q.selesai) { kRobot[q.jenis].lepas(q.i); kLambang[q.jenis].lepas(q.l); }
        if (daftar.some(q => !q.selesai)) { pasangDaftar([]); }
        lanjut = progres().main.merkurius > 0;
      }
    });

    function gambarBenda() {
      const t = S.t, tenang = R.reduced, hadap = cam.yaw + PI;
      for (const q of daftar) {
        const aktif = !q.selesai;
        const goyang = !aktif || tenang ? 0 : q.jenis === 'dingin' ? Math.sin(t * 34) * .06 : q.jenis === 'gelap' ? Math.sin(t * 19) * .025 : 0;
        const y = q.selesai && !tenang ? Math.abs(Math.sin(t * 3 + q.x)) * .2 : .06;
        kRobot[q.jenis].taruh(q.i, q.x + goyang, y, q.z, Math.atan2(POS.x - q.x, POS.z - q.z), 1.1);
        if (aktif) {
          const ini = misi.st.robot === q;
          kLambang[q.jenis].taruh(q.l, q.x, 4 + (tenang ? 0 : Math.sin(t * 2.4 + q.z) * .14), q.z, hadap, ini ? 1.15 : .8);
          // keringat menetes
          if (q.jenis === 'panas' && !tenang && Math.random() < .12) R.parts.emit('#7fd8ff', q.x + (Math.random() < .5 ? -.65 : .65), 2.1, q.z + .3, 0, .4, 0, .13, .6, 6);
        }
      }
      kAlat.lampu.mesh.visible = true;
      for (const a of ALAT) {
        // lentera hanya muncul selama misi: di luar misi ia menutupi anak yang berjalan ke utara
        const ada = a.id !== 'lampu' || lanjut && misi.st.aktif, k = a.id === sorot ? 1.25 + (tenang ? 0 : Math.sin(t * 7) * .15) : 1;
        kAlat[a.id].taruh(0, a.x, ada ? 1.75 + (tenang ? 0 : Math.sin(t * 2 + a.x) * .12) : -30, a.z, tenang ? 0 : t * .6, k);
        if (a.id === sorot && Math.random() < .25) R.parts.emit('#ffe34d', a.x + (Math.random() - .5) * 2.4, .5, a.z + (Math.random() - .5) * 2.4, 0, 3, 0, .18, .8);
      }
      alasLampu.visible = lanjut;
      // alat di tangan: di atas kepala
      for (const a of ALAT) if (a.id !== bawa) kAlat[a.id].taruh(3, 0, -30, 0, 0, 0);
      if (bawa) kAlat[bawa].taruh(3, P.x, P.y + 3.2, P.z, hadap, .72);
    }

    let tLangit = 5;
    function kejutan(dt) {
      if (!R.reduced) panas.gerak(S.t);
      if (tLangit > 0 && !S.dalamMisi && S.sayT <= 0 && (tLangit -= dt) <= 0) say('Langitnya hitam, karena hampir tidak ada udara.', '🌌 Langit hitam', 2);
      const jalanKaki = S.mode === 'walk';
      for (let i = 0; i < PANGGUNG.length; i++) {
        const q = PANGGUNG[i], di = jalanKaki && P.grounded && Math.abs(P.y - q.h) < .2 && Math.abs(P.x - q.x) < q.w / 2 + .3 && Math.abs(P.z - q.z) < q.w / 2 + .3;
        if (di && !puncak[i] && !S.dalamMisi) {
          R.hooks.sound('correct');
          for (let n = 0; n < 20; n++) R.parts.emit(n % 2 ? '#ffd21f' : '#8ff0ff', q.x, q.h + 1.4, q.z, Math.cos(n) * 3, 2 + Math.random() * 2, Math.sin(n) * 3, .2, 1, 5);
          if (i === PANGGUNG.length - 1) say('Lihat! Di kanan siang, di kiri malam.', '🌗 Siang dan malam', 2);
          else say('Hup! Sampai di atas!', '⬆️ Hup!', 1);
        }
        puncak[i] = di;
      }
      kilap -= dt;
      if (kilap <= 0 && Math.hypot(P.x - RUMAH_ES.x, P.z - RUMAH_ES.z) < 14) { kilap = .2; R.parts.emit('#ffffff', RUMAH_ES.x + (Math.random() - .5) * 5, .4 + Math.random(), RUMAH_ES.z + (Math.random() - .5) * 5, 0, .8, 0, .12, .7); }
      if (Math.hypot(P.x - WAHANA.x, P.z - WAHANA.z) < 9) piring.rotation.y += dt * (R.reduced ? .8 : 2.4);
    }
    // menyeberang garis: termometer berubah, dan sesekali diucapkan
    function suhuSisi(dt) {
      ucapSuhu -= dt;
      const gelap = diBayangan(), sisi = gelap || P.x < (malam ? .5 : -.5);
      if (sisi !== malam) {
        malam = sisi; tone(malam ? 660 : 330, .35, 'sine', .14, malam ? 330 : 660);
        if (ucapSuhu <= 0 && !S.dalamMisi && S.sayT <= 0) { ucapSuhu = 18; say(gelap ? 'Brr, di dalam bayangan dingin sekali.' : malam ? 'Brr, sisi malam dingin sekali.' : 'Wah, sisi siang panas sekali.', malam ? '🥶 Dingin!' : '🥵 Panas!', 1); }
      }
      suhu.tulis(!malam);
      // cahaya lampu helm hanya di sisi malam
      // cakramnya mengecil dekat garis supaya sisi siang tidak silau
      kCahaya.taruh(0, P.x, malam ? .12 : -30, P.z, 0, gelap ? 3 : clamp(.8 - P.x, 1.4, 4.2));
      senter.visible = malam;
    }

    const tujuan = {x: misi.penanda.x, y: 4.6, z: misi.penanda.z, tampil: false};
    const zona = dasarZona({
      id: 'merkurius', pemandu: 'moko', grup,
      padat: alam.padat, lis: alam.lis, misi: [misi],
      fisika: {gravitasi: 9.5, lompat: 8.2, laju: 6, batas: 34, tepi: 34, lowong: 32, amanBatas: 33, aman: {x: 0, z: 3}, kamTunduk: .3},
      langit: {bg: LANGIT, senja: LANGIT, malam: LANGIT, dekat: 70, jauh: 230, kubah: langit},
      mulai: {x: 0, z: 4, yaw: PI},
      sapaan: [
        {x: RUMAH_ES.x, z: RUMAH_ES.z, r: 5.8, say: 'Lihat! Di kawah yang selalu gelap ada es.', text: '🧊 Ada es!'},
        {x: WAHANA.x, z: WAHANA.z, r: 5, say: 'Wahana tua. Antenanya masih berputar!', text: '🛰️ Wahana!'},
        {x: PANGGUNG[0].x, z: PANGGUNG[0].z, r: 4.5, say: 'Batu di garis batas. Coba lompati!', text: '🦘 Lompat!'}
      ],
      sesi() { S.nearCarTold = true; malam = false; tanda(); stikerPlanet(); },
      masuk() { say('Kita sampai di Merkurius! Planet paling kecil, dan penuh kawah.', '🪐 Penuh kawah!', 3); },
      halo: () => ({say: 'Kita di Merkurius.', text: '🪐 Merkurius', boleh: () => false}),
      misiUsai() { tanda(); },
      langkah(dt) {
        misi.pantau(dt, Math.min(1, Math.hypot(input.x, input.y)));
        suhuSisi(dt); gambarBenda(); kejutan(dt);
      },
      petunjuk() {
        return pernah || progres().main.merkurius ? {say: 'Jalan-jalan. Coba seberangi garis siang dan malam.', text: '🌗 Jelajahi'} : {say: 'Ayo ke penanda kuning! Ikuti panah.', text: '🟡 Ikuti panah'};
      },
      tujuan() { tujuan.tampil = !pernah && !progres().main.merkurius; return tujuan; },
      lepas() { misi.lepas(); R.kid.body.remove(setel.g); setel.pasang(false); tombol.lepas(); suhu.el.remove(); }
    });
    const rekor = misi.rekor;
    misi.rekor = n => { pernah = true; rekor(n); };
    return zona;
  }
});

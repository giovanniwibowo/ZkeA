// Zona Bulan (bulan.js): dunia, rover, baju astronaut, jejak, dan kejutan jelajah. Hanya boleh impor 'three' dan 'kota-inti'.
import {Group,Mesh,MeshLambertMaterial,MeshBasicMaterial,InstancedMesh,Object3D,IcosahedronGeometry,SphereGeometry,BufferGeometry,Float32BufferAttribute,Points,PointsMaterial,DynamicDrawUsage,Color} from 'three';
import {Bld,R,S,P,cam,PI,TAU,PAR,buatSt,say,tone,bintang,stikerZona,ICONS,simpanan,tulisSimpanan} from 'kota-inti';
import {batu, panel} from './misi.js';

/* global VERSI */
export const PAD = {x: 0, z: -6};
const PAPAN = [{x: -23, z: 16, h: 2.4, w: 4.4, c: '#8c7ae6'}, {x: -26, z: 9.5, h: 4.4, w: 4, c: '#35b4ff'}];
const PANTUL = {x: -17, z: 13};
const GUA = {x: -21, z: -19};
const TELESKOP = {x: 19, z: 13};
const ROBOT = {x: -7, z: 10};
const KAWAH = [[-9, 24, 4], [10, 23, 3.2], [25, 2, 3.6], [-22, -2, 3], [9, -26, 4.2], [-6, -25, 2.6]];

function dunia(lambert) {
  const b = new Bld(), padat = [];
  const kotak = (x, z, w, d, y1, cam = false) => padat.push({x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y0: 0, y1, cam});
  b.box('#c9ccd9', 0, -.5, 0, 240, 1, 240, 0);
  // bercak dan kerikil supaya permukaan tidak rata
  for (let i = 0; i < 110; i++) { const x = ((i * 37.7) % 72) - 36, z = ((i * 23.3 + i * i * 1.7) % 72) - 36, s = .8 + (i % 5) * .7; b.cyl(i % 3 ? '#d8dbe6' : '#bcc0cf', x, .002 + (i % 6) * .001, z, s, s, .01, 9); }
  for (let i = 0; i < 130; i++) { const x = ((i * 53.9) % 70) - 35, z = ((i * 29.7 + i * i * .9) % 70) - 35; b.ball(i % 2 ? '#a9aec0' : '#e4e6ee', x, .06, z, .1 + (i % 4) * .05, 0, .7); }
  for (const [x, z, r] of KAWAH) {
    b.cyl('#a4a9bd', x, .02, z, r, r, .02, 22); b.cyl('#939ab0', x + r * .12, .033, z - r * .1, r * .6, r * .6, .012, 18);
    b.torus('#e3e5ee', x, -.05, z, r, .34, PI / 2, 0, TAU, 24);
  }
  // landasan roket
  b.cyl('#8f96ae', PAD.x, .03, PAD.z, 4, 4.3, .06, 28); b.cyl('#ffd23f', PAD.x, .066, PAD.z, 2.8, 2.8, .012, 28); b.cyl('#7a829d', PAD.x, .076, PAD.z, 2.3, 2.3, .012, 28);
  // roket berdiri di landasan: padat dan dihindari kamera, sama seperti di kota
  kotak(PAD.x, PAD.z, 3.4, 3.4, 9, true);
  // pendarat emas berkaki empat
  const lx = -8, lz = -9;
  b.box('#ffc94a', lx, 1.9, lz, 3, 1.3, 3, .35); b.box('#e8edf7', lx, 3.1, lz, 2, 1.3, 2, .6); b.box('#35b4ff', lx, 3.2, lz + 1.01, .8, .6, .1, .15);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { b.rbox('#c9d3e6', lx + dx * 1.7, .95, lz + dz * 1.7, .18, 2, .18, 0, -dz * .45, 0, dx * .45); b.cyl('#8b96ad', lx + dx * 2.1, .1, lz + dz * 2.1, .45, .55, .2, 10); }
  b.cyl('#8b96ad', lx, 4.1, lz, .06, .06, .9, 6); b.ball('#ff5a4f', lx, 4.65, lz, .18, 1);
  kotak(lx, lz, 3.4, 3.4, 3.8, true);
  // bendera ZkeA: kaku dengan tiang atas (tidak berkibar karena tidak ada udara)
  const fx = 4.6, fz = -3.4;
  b.cyl('#e8edf7', fx, 1.7, fz, .07, .07, 3.4, 8); b.box('#e8edf7', fx + 1.25, 3.38, fz, 2.5, .07, .07, 0); b.box('#e8364f', fx + 1.3, 2.75, fz, 2.4, 1.2, .08, .03);
  const g = (x, y, w, h, rz = 0) => b.rbox('#ffffff', fx + .28 + x, 2.42 + y, fz + .07, w, h, .05, 0, 0, 0, rz);
  g(.18, .66, .42, .09); g(.18, .04, .42, .09); g(.18, .35, .09, .68, -.56); // Z
  g(.6, .36, .09, .72); g(.74, .34, .3, .09, .7); g(.74, .17, .3, .09, -.7); // k
  g(1.12, .22, .34, .08); g(.97, .22, .08, .42); g(1.12, .41, .34, .08); g(1.12, .03, .34, .08); g(1.27, .31, .08, .22); // e
  g(1.53, .33, .09, .72, -.33); g(1.77, .33, .09, .72, .33); g(1.65, .24, .24, .08); // A
  kotak(fx, fz, .4, .4, 2);
  // bukit pembatas dua lapis
  for (let i = 0; i < 44; i++) {
    const a = i * TAU / 44, c = Math.cos(a), s = Math.sin(a), k = 1 / Math.max(Math.abs(c), Math.abs(s)), r = 7 + (i * 5 % 4);
    b.ball(i % 2 ? '#aeb2c6' : '#bfc3d4', c * k * 43, -.8, s * k * 43, r, 1, .62);
    if (i % 2) b.ball('#8f8fb0', c * k * 56, -1, s * k * 56, r + 3, 1, .7);
  }
  // panggung tinggi untuk dilompati, dengan permata di atasnya
  for (const q of PAPAN) {
    b.cyl('#9ca2ba', q.x, q.h / 2, q.z, q.w * .28, q.w * .4, q.h, 10); b.box(q.c, q.x, q.h - .15, q.z, q.w, .3, q.w, .12); b.box('#fff', q.x, q.h + .01, q.z, q.w - .8, .02, q.w - .8, 0);
    b.cone('#ffd21f', q.x, q.h + .75, q.z, .34, .5, 4);
    // kamera naik melewati panggung, tidak menembusnya
    kotak(q.x, q.z, q.w, q.w, q.h, true);
  }
  // batu pantul
  b.cyl('#6c7791', PANTUL.x, .12, PANTUL.z, 1.5, 1.7, .24, 18); b.cyl('#ff6b9d', PANTUL.x, .34, PANTUL.z, 1.3, 1.3, .22, 18); b.torus('#ffd21f', PANTUL.x, .46, PANTUL.z, .85, .12, PI / 2, 0, TAU, 18); b.cone('#fff', PANTUL.x, .75, PANTUL.z, .4, .55, 4);
  // teleskop
  const t = TELESKOP;
  for (let i = 0; i < 3; i++) { const a = i * TAU / 3; b.rbox('#8b96ad', t.x + Math.sin(a) * .5, .8, t.z + Math.cos(a) * .5, .12, 1.8, .12, 0, -Math.cos(a) * .35, 0, Math.sin(a) * .35); }
  b.cyl('#35b4ff', t.x, 1.9, t.z, .32, .42, 1.8, 14, -1.15); b.cyl('#ffd21f', t.x, 2.27, t.z - .83, .47, .47, .2, 14, -1.15); b.cyl('#24304a', t.x, 1.53, t.z + .83, .2, .2, .22, 10, -1.15);
  kotak(t.x, t.z, 1.2, 1.2, 1.4);
  // markas: kubah putih dengan jendela (lampunya dinyalakan misi panel)
  b.dome('#eef1fa', 20, 0, -27, 4.6, 16); b.cyl('#8c7ae6', 20, .2, -27, 4.8, 5, .4, 20); b.box('#8c7ae6', 20, 1.1, -22.7, 1.7, 2.2, .7, .3);
  for (const x of [-2.6, 2.6]) b.box('#3a4166', 20 + x, 1.9, -23.45, 1.1, 1, .4, .25);
  b.box('#3a4166', 20, 1.7, -22.33, .9, 1, .1, .2);
  kotak(20, -27, 8, 8, 4);
  // hanya untuk kamera: kubah markas dan bukit di keempat tepi
  const lis = [{x0: 14.6, x1: 25.4, z0: -32.4, z1: -21.8, y0: 0, y1: 5.8, cam: true}];
  for (const s of [-1, 1]) lis.push({x0: s < 0 ? -70 : 36, x1: s < 0 ? -36 : 70, z0: -70, z1: 70, y0: 0, y1: 5.8, cam: true}, {x0: -70, x1: 70, z0: s < 0 ? -70 : 36, z1: s < 0 ? -36 : 70, y0: 0, y1: 5.8, cam: true});
  return {mesh: new Mesh(b.geometry(), lambert), padat, lis};
}

// gua ajaib (khayalan): dinding rendah dan kristal terang selalu tampak; bagian atas disingkirkan utuh (tidak tembus pandang)
// saat anak di dalam atau gua menghalangi pandangan, sehingga tidak pernah tampak seperti asap
function gua(lambert0) {
  const bawah = new Bld(), atas = new Bld(), k = new Bld(), padat = [];
  for (let i = 0; i < 11; i++) {
    const a = PI * .42 + i * PI * 1.16 / 10, x = GUA.x + Math.sin(a) * 5.2, z = GUA.z + Math.cos(a) * 5.2;
    bawah.ball(i % 2 ? '#b9a6f2' : '#d3b8ff', x, .25, z, 1.35, 1, .75);
    atas.ball(i % 2 ? '#8e86ad' : '#9d97bd', x, 1.7, z, 1.6, 1, 1.1); atas.ball('#a9a3c8', GUA.x + Math.sin(a) * 4, 3.5, GUA.z + Math.cos(a) * 4, 1.6, 1, .6);
    padat.push({x0: x - 1.1, x1: x + 1.1, z0: z - 1.1, z1: z + 1.1, y0: 0, y1: 4, cam: false});
  }
  atas.ball('#9d97bd', GUA.x, 4.4, GUA.z - .6, 3.6, 1, .42);
  // lantai bercahaya berlingkar
  [['#fff4b8', 4.6], ['#ffd6f4', 3.5], ['#c9f6ff', 2.3], ['#fffbe0', 1.1]].forEach(([c, r], i) => k.cyl(c, GUA.x, .05 + i * .008, GUA.z, r, r, .01, 24));
  const warna = ['#38e8ff', '#ff5fd0', '#8dff4a', '#ffd92e', '#9a6bff'];
  for (let i = 0; i < 22; i++) {
    const a = PI * .46 + i * PI * 1.08 / 21, r = 4.1 - (i % 3) * .55, x = GUA.x + Math.sin(a) * r, z = GUA.z + Math.cos(a) * r, t = .9 + (i % 4) * .45;
    k.cone(warna[i % 5], x, t / 2, z, .27 + (i % 3) * .08, t, 6, i); k.cone(warna[(i + 2) % 5], x + .42, t * .3, z + .25, .18, t * .6, 6, i); k.ball('#ffffff', x, t + .05, z, .07, 0);
  }
  const terang = new MeshBasicMaterial({vertexColors: true});
  return {dasar: new Mesh(bawah.geometry(), lambert0), atas: new Mesh(atas.geometry(), lambert0), kristal: new Mesh(k.geometry(), terang), padat};
}
// apakah garis anak ke kamera melewati gua
function tertutupGua(c) {
  const dx = c.x - P.x, dz = c.z - P.z, l = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((GUA.x - P.x) * dx + (GUA.z - P.z) * dz) / l));
  return Math.hypot(P.x + dx * t - GUA.x, P.z + dz * t - GUA.z) < 6.2;
}

// Bumi: biru dengan daratan dan awan, sisi yang membelakangi matahari lebih gelap
function bumi(r) {
  const g = new IcosahedronGeometry(r, 14), p = g.attributes.position, col = [], c = new Color();
  for (let i = 0; i < p.count; i += 3) {
    const [x, y, z] = ['getX', 'getY', 'getZ'].map(f => (p[f](i) + p[f](i + 1) + p[f](i + 2)) / 3 / r);
    const n = Math.sin(x * 4.1 + y * 2.3) + Math.sin(y * 5.3 - z * 3.7) + Math.sin(z * 4.7 + x * 3.1), awan = Math.sin(x * 9 + z * 4) * Math.sin(y * 11 - x * 3);
    c.set(Math.abs(y) > .84 || awan > .62 ? '#f4fbff' : n > .95 ? '#4fc45c' : n > .75 ? '#e8d48a' : '#2b8fe8').multiplyScalar(Math.min(1.05, .72 + Math.max(0, -x * .5 + y * .4 + z * .7) * .5));
    for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new Float32BufferAttribute(col, 3));
  return new Mesh(g, new MeshBasicMaterial({vertexColors: true, fog: false}));
}

// langit mengikuti kamera: bintang, matahari, dan Bumi yang besar
function angkasa() {
  const g = new Group(), pos = [];
  let s = 11;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 420; i++) { const a = rnd() * TAU, y = rnd() * .95 - .08, q = Math.sqrt(1 - y * y); pos.push(Math.cos(a) * q * 190, y * 190, Math.sin(a) * q * 190); }
  const sg = new BufferGeometry(); sg.setAttribute('position', new Float32BufferAttribute(pos, 3));
  const stars = new Points(sg, new PointsMaterial({color: '#fff6d0', size: 2.4, sizeAttenuation: false, fog: false}));
  stars.frustumCulled = false;
  const earth = bumi(10); earth.position.set(27, 14, -146); earth.rotation.set(.3, .6, .25);
  const sun = new Mesh(new SphereGeometry(5, 12, 8), new MeshBasicMaterial({color: '#fff3b0', fog: false}));
  sun.position.set(-90, 45, -130);
  g.add(stars, earth, sun);
  return g;
}

function rover(mat) {
  const g = new Group(), body = new Group(), b = new Bld();
  b.box('#e8edf7', 0, .72, 0, 1.8, .34, 3, .14); b.box('#ffc94a', 0, .93, 1.1, 1.5, .22, .8, .1); b.box('#35b4ff', 0, .95, -1.15, 1.6, .5, .7, .14);
  b.box('#5a6580', 0, 1, -.45, 1, .2, .7, .08); b.box('#5a6580', 0, 1.35, -.8, 1, .75, .16, .07);
  for (const s of [-1, 1]) { b.box('#c9d3e6', s * 1, 1.02, 1.05, .5, .14, 1, .06); b.box('#c9d3e6', s * 1, 1.02, -1.05, .5, .14, 1, .06); b.ball('#fff6b0', s * .5, .95, 1.55, .15, 1); }
  b.cyl('#8b96ad', .65, 1.75, -1.3, .05, .05, 1.3, 6); b.cyl('#ffd21f', .65, 2.45, -1.3, .5, .12, .2, 14, .5); b.torus('#39415a', -.2, 1.3, .25, .22, .05, -.5, 0);
  body.add(new Mesh(b.geometry(), mat)); g.add(body);
  const w = new Bld();
  w.cyl('#59617a', 0, 0, 0, .46, .46, .38, 14, 0, 0, PI / 2); w.cyl('#ffc94a', 0, 0, 0, .2, .2, .42, 8, 0, 0, PI / 2); w.box('#c9d3e6', 0, 0, 0, .4, .84, .1, 0); w.box('#c9d3e6', 0, 0, 0, .4, .1, .84, 0);
  const wheels = new InstancedMesh(w.geometry(), mat, 4);
  wheels.instanceMatrix.setUsage(DynamicDrawUsage); wheels.frustumCulled = false; g.add(wheels);
  const o = new Object3D(); o.rotation.order = 'YXZ';
  const setWheels = (spin, steer) => {
    for (let i = 0; i < 4; i++) { o.position.set(i % 2 ? 1 : -1, .46, i < 2 ? 1.05 : -1.05); o.rotation.set(spin, i < 2 ? steer : 0, 0); o.updateMatrix(); wheels.setMatrixAt(i, o.matrix); }
    wheels.instanceMatrix.needsUpdate = true;
  };
  setWheels(0, 0);
  return {g, body, setWheels};
}

// baju astronaut: helm kaca besar dan tabung di punggung, ditempel ke anak selama di Bulan
function baju(alat) {
  const g = new Group(), b = new Bld();
  b.torus('#ffd21f', 0, 1.16, 0, .46, .09, PI / 2, 0, TAU, 18); b.box('#eef2fb', 0, .95, -.55, .7, .8, .34, .14);
  for (const s of [-1, 1]) b.cyl('#35b4ff', s * .2, .95, -.76, .14, .14, .7, 10);
  // baju putih menutup kaus, celana, dan ransel
  b.box('#f4f7ff', 0, .83, 0, .78, .66, .56, .2); b.box('#ff8c1f', 0, .58, 0, .81, .14, .59, .05); b.box('#35b4ff', 0, .9, .28, .34, .24, .08, .03);
  b.box('#f4f7ff', 0, .9, -.4, .66, .66, .3, .1);
  const ransel = new Mesh(alat.sumber.pakai(b.geometry()), alat.lambert);
  const kaca = new Mesh(alat.sumber.pakai(new SphereGeometry(.74, 18, 12)), alat.sumber.pakai(new MeshBasicMaterial({color: '#cfeeff', transparent: true, opacity: .2, depthWrite: false})));
  kaca.position.set(0, 1.6, .02);
  g.add(ransel, kaca);
  const bentuk = isi => { const q = new Bld(); isi(q); return alat.sumber.pakai(q.geometry()); };
  const lengan = bentuk(q => { q.box('#f4f7ff', 0, -.22, 0, .27, .5, .29, .1); q.box('#ff8c1f', 0, -.52, 0, .27, .25, .29, .1); });
  const kaki = bentuk(q => { q.box('#f4f7ff', 0, -.18, 0, .33, .42, .35, .09); q.box('#4a63c8', 0, -.42, .05, .34, .23, .47, .09); });
  // pasang(true) = berbaju, pasang(false) = pakaian sehari-hari lagi
  const k = R.kid, bagian = [[k.aL, lengan], [k.aR, lengan], [k.lL, kaki], [k.lR, kaki]].map(([m, baru]) => ({m, baru, asli: m.geometry}));
  return {g, pasang(b) { for (const q of bagian) q.m.geometry = b ? q.baru : q.asli; }};
}

function robot(mat) {
  const g = new Group(), b = new Bld(), a = new Bld();
  b.box('#9fe3ff', 0, .72, 0, .8, .7, .6, .22); b.box('#fff', 0, 1.45, 0, .95, .65, .7, .25); b.box('#24304a', 0, 1.45, .33, .7, .4, .08, .12);
  for (const s of [-1, 1]) { b.ball('#6ff2ff', s * .16, 1.48, .39, .08, 1); b.cyl('#39415a', s * .3, .2, 0, .2, .2, .22, 10, 0, 0, PI / 2); }
  b.cyl('#8b96ad', 0, 1.9, 0, .03, .03, .3, 6); b.ball('#ff5a4f', 0, 2.08, 0, .1, 1); b.box('#9fe3ff', -.52, .75, 0, .18, .45, .2, .08);
  a.box('#9fe3ff', 0, .26, 0, .18, .55, .2, .08); a.ball('#ffd21f', 0, .58, 0, .14, 1);
  const badan = new Mesh(b.geometry(), mat), lengan = new Mesh(a.geometry(), mat);
  lengan.position.set(.52, .9, 0); g.add(badan, lengan); g.position.set(ROBOT.x, 0, ROBOT.z);
  return {g, lengan};
}

const LENSA = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="#1c1645"/><circle cx="50" cy="50" r="34" fill="#2b8fe8"/><path d="M28 34q12-12 24-6-2 10-12 12 2 10-6 14-10-8-6-20ZM58 52q12-4 18 6-6 16-18 18-2-8 2-12-6-6-2-12Z" fill="#4fc45c"/><path d="M36 68q14 6 24-2M44 24q14-4 26 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="14" cy="24" r="1.5" fill="#fff"/><circle cx="85" cy="74" r="1.5" fill="#fff"/></svg>';

function* rakit(lembut, lambert) {
  const alas = dunia(lambert);
  yield;
  const g = gua(lambert);
  yield;
  const langit = angkasa();
  yield;
  return {alas, g, langit, bot: robot(lambert), mobil: rover(lambert)};
}

window.KOTA.daftar({
  id: 'bulan', versi: VERSI,
  // bagian berat dirakit bertahap selama Bulan mendekat di layar
  siapkan: rakit,
  buat(alat, bahan) {
    let b = bahan;
    if (!b) { const it = rakit(alat.lembut, alat.lambert); let r; do r = it.next(); while (!r.done); b = r.value; }
    const {alas, g, langit, bot, mobil} = b, grup = new Group();
    grup.add(alas.mesh, g.dasar, g.atas, g.kristal, langit, bot.g, mobil.g);
    const kendaraan = [{id: 'rover', mesh: mobil, st: buatSt(), rumah: {x: 8, z: 3, h: PI}, bebas: true, par: PAR.rover, slot: alat.bayang.ambil()}];
    // jejak kaki dan roda: kolam tetap, yang paling lama dipakai ulang
    const cetak = (b, n) => { const k = alat.kolam(b.geometry(), alat.lambert, n); for (let i = 0; i < n; i++) k.ambil(), k.taruh(i, 0, -9, 0, 0, 0); return {k, n, i: 0, x: 0, z: 0}; };
    const kaki = cetak(new Bld().cyl('#8b91a8', 0, 0, .09, .14, .14, .012, 9).cyl('#8b91a8', 0, 0, -.14, .1, .1, .012, 9), 48), roda = cetak(new Bld().box('#9097ad', 0, 0, 0, .34, .012, .5, 0), 120);
    const setel = baju(alat);
    R.kid.body.add(setel.g); setel.pasang(true);
    const lensa = document.createElement('div');
    lensa.setAttribute('aria-hidden', 'true'); lensa.hidden = true; lensa.innerHTML = LENSA;
    lensa.style.cssText = 'position:absolute;left:50%;top:46%;width:min(72vw,46vh);height:min(72vw,46vh);transform:translate(-50%,-50%);border:10px solid #ffd21f;border-radius:50%;overflow:hidden;pointer-events:none;z-index:2';
    lensa.firstChild.style.cssText = 'display:block;width:100%;height:100%';
    R.el.appendChild(lensa);
    // tombol pulang selalu ada sejak mendarat, dengan panah ke arah roket
    const tombol = document.createElement('button');
    tombol.id = 'kotaPulang'; tombol.type = 'button'; tombol.hidden = true; tombol.setAttribute('aria-label', 'Pulang naik roket');
    tombol.innerHTML = '<i aria-hidden="true">▲</i>' + ICONS.launch;
    const panah = tombol.firstChild;
    let antarPulang = 0, ajakPulang = 20;
    const pulangYuk = () => { if (R.paused) return; R.hooks.audio(); antarPulang = 25; S.idle = 0; say('Mau pulang? Naik roketmu. Ikuti panah.', '🚀 Ke roket!', 2); };
    tombol.addEventListener('pointerdown', e => { e.preventDefault(); pulangYuk(); });
    tombol.addEventListener('click', e => { if (!e.detail) pulangYuk(); });
    R.el.appendChild(tombol);
    function pulang(dt) {
      const ada = S.mode !== 'rocket' && !S.dalamMisi;
      if (tombol.hidden === ada) tombol.hidden = !ada;
      if (!ada) return;
      antarPulang -= dt; ajakPulang -= dt;
      panah.style.transform = `rotate(${(cam.yaw - Math.atan2(PAD.x - P.x, PAD.z - P.z)).toFixed(2)}rad)`;
      if (ajakPulang <= 0 && S.sayT <= 0) { ajakPulang = 45; say('Mau pulang? Naik roketmu.', '🚀 Pulang?', 1); }
    }
    const tujuan = {x: 0, y: 0, z: 0, tampil: false};
    let jalan = 0, tinggi = 0, pantul = 0, lihat = 0, diLensa = false, fakta = {}, puncak = [false, false], rx = 0, rz = 0;

    function rekam() {
      const d = simpanan(), ada = [d.misi.batu > 0, d.misi.panel > 0], n = (d.bulan.darat ? 1 : 0) + ada.filter(Boolean).length;
      stikerZona(['batu', 'panel'].map((k, i) => `<span class="${ada[i] ? 'ada' : ''}">${ada[i] ? ICONS[k] : ''}</span>`).join(''), `${ada.filter(Boolean).length} dari 2 stiker Bulan`);
      if (n) R.hooks.bintang('kota_5', n);
    }
    function sekali(kunci, teks, pendek) {
      if (fakta[kunci] || S.sayT > 0 || S.dalamMisi) return;
      fakta[kunci] = 1; say(teks, pendek, 1);
    }
    function kilau(x, y, z) { for (let i = 0; i < 26; i++) R.parts.emit(['#ffd21f', '#6ff2ff', '#ff8fe0', '#fff'][i % 4], x, y, z, Math.cos(i * .7) * 3, 1 + Math.random() * 3, Math.sin(i * .7) * 3, .2, 1.2, 4); }
    function stempel(t, x, z, ry) { t.k.taruh(t.i, x, .012 + (t.i % 7) * .002, z, ry); t.i = (t.i + 1) % t.n; }

    function jejak() {
      if (S.mode === 'walk' && P.grounded && P.y < .2) {
        const d = Math.hypot(P.x - kaki.x, P.z - kaki.z);
        if (d > .75) {
          const s = kaki.i % 2 ? .2 : -.2;
          stempel(kaki, P.x + Math.cos(P.yaw) * s, P.z - Math.sin(P.yaw) * s, P.yaw);
          kaki.x = P.x; kaki.z = P.z; jalan++;
        }
      } else if (S.mode === 'car') {
        const st = S.kend.st;
        if (Math.hypot(st.x - rx, st.z - rz) > .55) {
          rx = st.x; rz = st.z;
          const fx = Math.sin(st.heading), fz = Math.cos(st.heading);
          for (const s of [-1, 1]) stempel(roda, rx - fx + fz * s, rz - fz - fx * s, st.heading);
          // debu Bulan terlempar lalu jatuh lurus: tidak ada udara yang menahannya
          if (Math.abs(st.speed) > 3) R.parts.emit('#e4e6ee', rx - fx * 1.5, .25, rz - fz * 1.5, -fx * 2, 2.2, -fz * 2, .2, .8, 6);
        }
      }
    }
    function kejutan(dt) {
      const jalanKaki = S.mode === 'walk';
      if (!P.grounded) tinggi = Math.max(tinggi, P.y);
      else {
        if (tinggi > 2 && P.y < .2) for (const [x, z, r] of KAWAH) if (Math.hypot(P.x - x, P.z - z) < r) { kilau(P.x, .5, P.z); if (!S.dalamMisi) say('Hup! Mendarat di dalam kawah!', '🕳️ Kawah!', 1); tone(660, .3, 'sine', .14, 990); break; }
        tinggi = 0;
      }
      pantul -= dt;
      if (jalanKaki && !S.dalamMisi && pantul <= 0 && P.y < .5 && Math.hypot(P.x - PANTUL.x, P.z - PANTUL.z) < 1.5) {
        pantul = 1; P.vy = 10.5; P.grounded = false; P.y += .1;
        tone(220, .6, 'sine', .18, 880); kilau(PANTUL.x, .6, PANTUL.z);
        say('Boing! Melayang tinggi!', '🦘 Boing!', 1);
      }
      for (let i = 0; i < PAPAN.length; i++) {
        const q = PAPAN[i], di = P.grounded && Math.abs(P.y - q.h) < .2 && Math.abs(P.x - q.x) < q.w / 2 + .3 && Math.abs(P.z - q.z) < q.w / 2 + .3;
        if (di && !puncak[i] && !S.dalamMisi) { kilau(q.x, q.h + 1, q.z); R.hooks.sound('correct'); say('Tinggi sekali! Kamu sampai di atas!', '🏆 Di atas!', 1); }
        puncak[i] = di;
      }
      g.atas.visible = !tertutupGua(R.camera.position);
      if (Math.hypot(P.x - GUA.x, P.z - GUA.z) < 5 && Math.random() < dt * 12) R.parts.emit(['#38e8ff', '#ff5fd0', '#ffd92e', '#fff'][Math.random() * 4 | 0], GUA.x + (Math.random() - .5) * 7, .4 + Math.random(), GUA.z + (Math.random() - .5) * 7, 0, 1, 0, .13, 1.1);
      const dekatLensa = jalanKaki && !S.dalamMisi && Math.hypot(P.x - TELESKOP.x, P.z - TELESKOP.z) < 2.6;
      if (dekatLensa && !diLensa) { lihat = 6; say('Lihat lewat teleskop. Itu Bumi! Dari Bulan, Bumi tampak biru.', '🔭 Bumi biru!', 2); tone(520, .3, 'sine', .12, 1040); }
      diLensa = dekatLensa; lihat = Math.max(0, lihat - dt);
      const tampil = dekatLensa && lihat > 0 && S.mode !== 'rocket';
      if (lensa.hidden === tampil) lensa.hidden = !tampil;
      // robot melambai ke arah anak
      const d = Math.hypot(P.x - ROBOT.x, P.z - ROBOT.z);
      if (d < 9) bot.g.rotation.y = Math.atan2(P.x - ROBOT.x, P.z - ROBOT.z);
      bot.lengan.rotation.z = d < 9 ? -.5 + Math.sin(S.t * 9) * .45 : -2.9;
      bot.g.position.y = d < 9 ? Math.abs(Math.sin(S.t * 3)) * .25 : 0;
      if (jalan > 8 && jalanKaki) sekali('jejak', 'Lihat jejak kakimu! Di Bulan, jejak kaki bisa bertahan lama sekali.', '👣 Jejak kaki!');
      if (jalan > 40) sekali('udara', 'Di Bulan tidak ada udara. Karena itu astronot memakai helm.', '👩‍🚀 Pakai helm!');
    }

    return {
      id: 'bulan', grup,
      padat: alas.padat.concat(g.padat), lis: alas.lis, pudar: [],
      fisika: {gravitasi: 7, lompat: 8.2, laju: 6, batas: 34, tepi: 34, pagar: 0, lowong: 32, amanBatas: 33, aman: {x: 0, z: 1}, kamTunduk: .27},
      tanah: () => 0,
      langit: {tetap: true, bg: '#2b2154', senja: '#2b2154', malam: '#2b2154', dekat: 75, jauh: 230, kubah: langit},
      mulai: {x: 0, z: 1, yaw: PI},
      landasan: {x: PAD.x, z: PAD.z, turun: 7, parkir: {x: 8, z: 3, h: PI}},
      jalan: null, kendaraan, misi: [batu, panel],
      sapaan: [
        {x: -8, z: -9, r: 5, say: 'Itu pendarat. Kakinya empat!', text: '🛰️ Pendarat!'},
        {x: 4.6, z: -3.4, r: 3.5, say: 'Itu bendera Z ke A! Diam saja, karena di Bulan tidak ada angin.', text: '🚩 Bendera!'},
        {x: GUA.x, z: GUA.z, r: 5, say: 'Gua ajaib! Ini gua khayalan, kristalnya berkilau.', text: '✨ Gua ajaib!'},
        {x: ROBOT.x, z: ROBOT.z, r: 5, say: 'Halo! Robot kecil melambai kepadamu.', text: '🤖 Halo!'},
        {x: PANTUL.x, z: PANTUL.z, r: 4.5, say: 'Itu batu pantul. Injak, yuk!', text: '🦘 Injak!'}
      ],
      tercebur: {say: '', text: ''},
      mendarat: {say: 'Pelan-pelan. Kita mendarat di Bulan.', text: '🌕 Mendarat!'},
      sambutan: {say: 'Kita sampai di Bulan! Di Bulan badan terasa lebih ringan. Ayo lompat! Kalau mau pulang, naik roket lagi.', text: '🌕 Ayo lompat!'},
      sesi() { rekam(); bintang('🌙', 'Di Bulan'); },
      pulang() { const d = simpanan(); if (!d.bulan.darat) { d.bulan.darat = 1; tulisSimpanan(); } rekam(); },
      stiker: rekam,
      misiMulai() {}, misiUsai() { bintang('🌙', 'Di Bulan'); },
      halo: () => ({say: 'Kita di Bulan.', text: '🌕 Bulan', boleh: () => false}),
      langkah(dt) { pulang(dt); if (S.mode !== 'rocket') { jejak(); kejutan(dt); } else if (!lensa.hidden) lensa.hidden = true; },
      gambar() {},
      tampil(b) { grup.visible = b; setel.visible = true; },
      sudahNyetir() {}, meluncur() {},
      petunjuk() {
        const d = simpanan().misi;
        return d.batu && d.panel ? {say: 'Jalan-jalan sesukamu. Kalau mau pulang, ke roket, ya.', text: '🚀 Roket pulang'} : {say: 'Ayo ke penanda kuning! Ikuti panah.', text: '🟡 Ikuti panah'};
      },
      // panah: penanda misi yang belum pernah selesai, lalu roket pulang
      tujuan() {
        const o = tujuan, d = simpanan().misi, m = !d.batu ? batu : !d.panel ? panel : null;
        o.tampil = S.mode !== 'rocket';
        if (m && antarPulang <= 0) { o.x = m.penanda.x; o.z = m.penanda.z; o.y = 5.6; } else { o.x = PAD.x; o.z = PAD.z; o.y = 11.6; }
        return o;
      },
      lepas() { R.kid.body.remove(setel.g); setel.pasang(false); lensa.remove(); tombol.remove(); }
    };
  }
});

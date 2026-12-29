// Zona Mars (mars.js): tanah merah, gunung besar, dua bulan kecil, robot penjelajah, dan kejutan jelajah.
// Gravitasi di antara Bumi dan Bulan: lompatan lebih tinggi daripada di kota, lebih rendah daripada di Bulan.
import {Group,Mesh,MeshBasicMaterial,InstancedMesh,Object3D,IcosahedronGeometry,SphereGeometry,Float32BufferAttribute,DynamicDrawUsage,Color,BackSide} from 'three';
import {Bld,R,S,P,PI,TAU,PAR,buatSt,say,tone,bintang,ICONS,LABEL} from 'kota-inti';
import {dasarZona,tombolPulang,stikerPlanet,progres} from '../bersama.js';
import {baju} from '../baju.js';
import {buatMisiPilah,bongkah,PAPAN_GAMBAR} from './misi.js';

/* global VERSI */
const LANGIT = '#e0a074';
export const PANGGUNG = [{x: -17, z: -9, h: 1.7, w: 3.6}, {x: -21.5, z: -11, h: 3.3, w: 3.2}, {x: -25.5, z: -8, h: 4.8, w: 3}];
export const ROBOT_TUA = {x: -10.5, z: -1.5};
export const KAWAH_ES = {x: 13.5, z: 1.5, r: 4};
const RUMAH = {x: 6.5, z: -2.5, h: PI};
const KAWAH = [[-8, 26, 4], [26, -8, 3.2], [-27, 2, 3.4], [14, -20, 2.6], [12, 27, 3]];

ICONS.mars_pilah = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M17 6l10 14v28H7V20Z" fill="#c8f4ff" stroke="#1d6fa8" stroke-width="4" stroke-linejoin="round"/><path d="M36 52l-4-14 10-12 14 3 5 13-8 12Z" fill="#5a4642" stroke="#241b1d" stroke-width="4" stroke-linejoin="round"/><circle cx="46" cy="39" r="3" fill="#241b1d"/></svg>';

// di Mars kendaraannya robot penjelajah, jadi tombol naik dan turun tidak bergambar mobil
const ROBOT = '<rect x="10" y="30" width="44" height="14" rx="4" fill="#f1ece2" stroke="#4a5268" stroke-width="3"/><g fill="#3f4558"><circle cx="15" cy="50" r="7"/><circle cx="32" cy="50" r="7"/><circle cx="49" cy="50" r="7"/></g><path d="M40 30V16" stroke="#4a5268" stroke-width="4"/><rect x="30" y="8" width="20" height="12" rx="4" fill="#f1ece2" stroke="#4a5268" stroke-width="3"/><circle cx="36" cy="14" r="3" fill="#1d2540"/><circle cx="45" cy="14" r="3" fill="#1d2540"/>';
const ikonRobot = panah => '<svg viewBox="0 0 64 64" aria-hidden="true">' + ROBOT + panah + '</svg>';
const IKON_ROBOT = {
  enter: ikonRobot('<path d="M14 26L5 14h6V3h6v11h6Z" fill="#2457c5"/>'),
  exit: ikonRobot('<path d="M14 3l9 12h-6v11h-6V15H5Z" fill="#e8364f"/>')
};

function dunia(lambert) {
  const b = new Bld(), padat = [];
  const kotak = (x, z, w, d, y1, cam = false) => padat.push({x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y0: 0, y1, cam});
  b.box('#bd5a34', 0, -.5, 0, 240, 1, 240, 0);
  // bercak pasir dan kerikil; sengaja kemerahan supaya tidak tertukar dengan benda misi
  for (let i = 0; i < 90; i++) { const x = ((i * 37.7) % 74) - 37, z = ((i * 23.3 + i * i * 1.7) % 74) - 37, s = 1 + (i % 5) * .8; b.cyl(i % 3 === 0 ? '#a8482a' : i % 3 === 1 ? '#c96a3e' : '#b35230', x, .002 + (i % 7) * .001, z, s, s, .01, 9); }
  for (let i = 0; i < 120; i++) { const x = ((i * 53.9) % 70) - 35, z = ((i * 29.7 + i * i * .9) % 70) - 35; b.ball(i % 2 ? '#8f3a24' : '#d97c4c', x, .05, z, .1 + (i % 4) * .05, 0, .7); }
  // alur pasir tertiup angin
  for (let i = 0; i < 26; i++) { const x = ((i * 41.3) % 64) - 32, z = ((i * 19.9 + i * i * 2.3) % 64) - 32; b.rbox('#d0764a', x, .025, z, 2.6 + (i % 3), .03, .16, 0, 0, .5, 0); }
  for (const [x, z, r] of KAWAH) { b.cyl('#973f27', x, .02, z, r, r, .02, 22); b.cyl('#7f321f', x + r * .12, .033, z - r * .1, r * .6, r * .6, .012, 18); b.torus('#d9804f', x, -.05, z, r, .36, PI / 2, 0, TAU, 24); }
  // kawah es: dasar pucat dan kristal es kecil berkelompok
  const e = KAWAH_ES;
  b.cyl('#8c3a25', e.x, .02, e.z, e.r, e.r, .02, 24); b.cyl('#d5f2ff', e.x, .035, e.z, e.r * .68, e.r * .68, .02, 22); b.cyl('#ffffff', e.x - .5, .05, e.z + .3, e.r * .34, e.r * .34, .012, 14);
  b.torus('#d9804f', e.x, -.05, e.z, e.r, .4, PI / 2, 0, TAU, 26);
  for (let i = 0; i < 11; i++) { const a = i * 2.4, r = .5 + (i % 4) * .52, x = e.x + Math.cos(a) * r, z = e.z + Math.sin(a) * r, t = .5 + (i % 3) * .34; b.cone(i % 2 ? '#e9fcff' : '#8fdcff', x, t / 2, z, .2 + (i % 3) * .06, t, 6, i); }
  // batu tinggi bertingkat untuk dilompati, permata di puncak
  for (const [i, q] of PANGGUNG.entries()) {
    b.cyl('#c0714a', q.x, q.h / 2, q.z, q.w * .48, q.w * .62, q.h, 9); b.cyl('#f5bd84', q.x, q.h - .1, q.z, q.w * .56, q.w * .5, .22, 9); b.cyl('#e09563', q.x, q.h * .45, q.z, q.w * .575, q.w * .59, .18, 9);
    b.cone(['#ffe34d', '#8ff0ff', '#ff9ad6'][i], q.x, q.h + .55, q.z, .3, .8, 5);
    kotak(q.x, q.z, q.w * .9, q.w * .9, q.h, true);
  }
  // bongkah besar menghiasi tanah, dengan warna tanah supaya tidak tertukar dengan batu misi
  const g = bongkah(1);
  for (const [x, z, s] of [[-27, -20, 2.4], [27, -16, 2], [-9, -33, 1.8], [30, 4, 2.6], [-31, 24, 2.2], [17, 31, 2], [-2, 31, 1.3], [29, 27, 1.6]]) {
    b.add(g, '#9c4329', x, s * .5, z, 0, x, 0, .15, {x: s, y: s * .8, z: s}); b.add(g, '#b55a37', x + s * .9, s * .2, z + s * .5, 1, z, 0, .1, {x: s * .45, y: s * .4, z: s * .45});
    kotak(x, z, s * 1.7, s * 1.7, s * 1.2, true);
  }
  // pendarat: tiang kamera dan antena di dekat tempat datang
  const lx = -7.5, lz = 6;
  b.cyl('#dfe6f2', lx, 1.1, lz, 1.5, 1.7, .5, 8); b.box('#ffc94a', lx, 1.5, lz, 1.6, .5, 1.6, .2);
  for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + PI / 4; b.rbox('#8b96ad', lx + Math.cos(a) * 1.6, .55, lz + Math.sin(a) * 1.6, .16, 1.3, .16, 0, Math.sin(a) * .4, 0, -Math.cos(a) * .4); b.cyl('#8b96ad', lx + Math.cos(a) * 1.9, .06, lz + Math.sin(a) * 1.9, .36, .42, .12, 8); }
  for (const s of [-1, 1]) b.cyl('#2457c5', lx + s * 2.3, 1.45, lz, 1, 1, .08, 10);
  b.cyl('#e8edf7', lx, 2.4, lz, .07, .07, 1.5, 6); b.cyl('#ffffff', lx, 3.2, lz, .55, .1, .2, 14, -.6);
  kotak(lx, lz, 3, 3, 2.2, true);
  // bukit pembatas dua lapis
  for (let i = 0; i < 44; i++) {
    const a = i * TAU / 44, c = Math.cos(a), s = Math.sin(a), k = 1 / Math.max(Math.abs(c), Math.abs(s)), r = 6 + (i * 5 % 5);
    b.ball(i % 2 ? '#a2462c' : '#b6553a', c * k * 43, -1.6, s * k * 43, r, 1, i % 3 ? .6 : .78);
    if (i % 2) b.ball('#93452f', c * k * 57, -1.5, s * k * 57, r + 2, 1, .72);
  }
  const lis = [];
  for (const s of [-1, 1]) lis.push({x0: s < 0 ? -70 : 36, x1: s < 0 ? -36 : 70, z0: -70, z1: 70, y0: 0, y1: 5.8, cam: true}, {x0: -70, x1: 70, z0: s < 0 ? -70 : 36, z1: s < 0 ? -36 : 70, y0: 0, y1: 5.8, cam: true});
  return {mesh: new Mesh(b.geometry(), lambert), padat, lis};
}

// gunung raksasa di cakrawala (warnanya sudah berkabut, tidak ikut fog)
function gunung() {
  const b = new Bld(), x = -18, z = -168;
  b.cyl('#b8654b', x, 1, z, 46, 92, 12, 22); b.cyl('#a85843', x, 15, z, 17, 46, 17, 22); b.cyl('#c47558', x, 24.2, z, 14, 17, 1.6, 22); b.cyl('#8a4636', x, 25.1, z, 10, 10, .4, 18);
  for (const [dx, h, r] of [[95, 17, 34], [132, 10, 30], [-100, 14, 38], [-140, 22, 30], [60, 8, 26]]) b.cone('#bd705a', x + dx, h / 2 - 3, z - 6, r, h, 9, dx);
  return new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true, fog: false}));
}

// bayangan dipanggang: sisi menghadap cahaya lebih terang, tanpa bergantung pada kabut dan lampu
function panggang(g) {
  const n = g.attributes.normal, c = g.attributes.color;
  for (let i = 0; i < n.count; i++) {
    const f = .55 + .55 * Math.max(0, -n.getX(i) * .55 + n.getY(i) * .6 + n.getZ(i) * .58);
    c.setXYZ(i, c.getX(i) * f, c.getY(i) * f, c.getZ(i) * f);
  }
  return g;
}
// langit mengikuti kamera: gradasi kemerahan, matahari kecil, dan dua bulan kecil tak bulat (Phobos, Deimos)
function angkasa() {
  const grup = new Group();
  const kubah = new SphereGeometry(200, 20, 14), p = kubah.attributes.position, col = [], bawah = new Color(LANGIT), atas = new Color('#86493f'), c = new Color();
  for (let i = 0; i < p.count; i++) { c.copy(bawah).lerp(atas, Math.min(1, Math.max(0, p.getY(i) / 200 - .04) * 2.1)); col.push(c.r, c.g, c.b); }
  kubah.setAttribute('color', new Float32BufferAttribute(col, 3));
  const langit = new Mesh(kubah, new MeshBasicMaterial({vertexColors: true, side: BackSide, fog: false, depthWrite: false}));
  langit.renderOrder = -2; langit.frustumCulled = false;
  const b = new Bld(), batu = bongkah(1);
  const bulan = (x, y, z, s, warna) => {
    b.add(batu, warna, x, y, z, .3, x, .2, 0, {x: s * 1.25, y: s, z: s});
    for (const [dx, dy, r] of [[-.35, .2, .26], [.3, -.25, .18], [.1, .45, .14]]) b.ball('#8d7466', x + dx * s, y + dy * s, z + s * .93, r * s, 0, .8);
  };
  bulan(27, 24, -140, 4.6, '#e8d2bd'); bulan(-34, 33, -138, 2.8, '#f2e3d3');
  b.ball('#fff4d6', -62, 46, -140, 3.4, 2);
  const benda = new Mesh(panggang(b.geometry(true)), new MeshBasicMaterial({vertexColors: true, fog: false}));
  benda.frustumCulled = false;
  grup.add(langit, benda);
  return grup;
}

// robot penjelajah: enam roda, tiang kamera bermata dua, panel surya, lengan bor
function penjelajah(mat) {
  const g = new Group(), body = new Group(), b = new Bld();
  b.box('#f1ece2', 0, .86, 0, 1.9, .46, 2.7, .16); b.box('#d9a441', 0, .62, 0, 1.5, .24, 2.4, .08);
  b.box('#4a5268', 0, 1.14, -.25, 1.1, .12, .9, .05); b.box('#4a5268', 0, 1.42, -.76, 1.1, .6, .16, .07);
  b.box('#2457c5', 0, 1.14, -1.55, 2.3, .09, .85, .03); for (const x of [-.6, 0, .6]) b.box('#bfe9ff', x, 1.195, -1.55, .05, .02, .8, 0);
  // tiang kamera
  b.cyl('#c9d3e6', .62, 1.7, .95, .09, .11, 1.3, 8); b.box('#f1ece2', .62, 2.48, .95, .9, .42, .42, .12);
  for (const s of [-1, 1]) { b.cyl('#1d2540', .62 + s * .22, 2.48, 1.18, .15, .15, .1, 12, PI / 2); b.ball('#7ff0ff', .62 + s * .22, 2.5, 1.24, .07, 1); }
  b.rbox('#c9d3e6', -.55, .98, 1.6, .16, .16, 1, .04, -.25, 0, 0); b.cyl('#ffd21f', -.55, 1.08, 2.14, .17, .12, .28, 8, PI / 2);
  b.cyl('#8b96ad', -.8, 1.6, -.95, .035, .035, 1, 6); b.ball('#ff5a4f', -.8, 2.14, -.95, .12, 1);
  for (const s of [-1, 1]) for (const z of [-1.1, 0, 1.1]) b.box('#8b96ad', s * 1.02, .66, z, .34, .12, .14, .03);
  body.add(new Mesh(b.geometry(), mat)); g.add(body);
  const w = new Bld();
  w.cyl('#3f4558', 0, 0, 0, .42, .42, .36, 12, 0, 0, PI / 2); w.cyl('#d9a441', 0, 0, 0, .17, .17, .4, 8, 0, 0, PI / 2); w.box('#aab4c8', 0, 0, 0, .38, .8, .09, 0); w.box('#aab4c8', 0, 0, 0, .38, .09, .8, 0);
  const roda = new InstancedMesh(w.geometry(), mat, 6);
  roda.instanceMatrix.setUsage(DynamicDrawUsage); roda.frustumCulled = false; g.add(roda);
  const o = new Object3D(); o.rotation.order = 'YXZ';
  const setWheels = (spin, steer) => {
    for (let i = 0; i < 6; i++) { const baris = i >> 1; o.position.set(i % 2 ? 1.2 : -1.2, .42, (baris - 1) * 1.12); o.rotation.set(spin, baris === 2 ? steer : baris === 0 ? -steer : 0, 0); o.updateMatrix(); roda.setMatrixAt(i, o.matrix); }
    roda.instanceMatrix.needsUpdate = true;
  };
  setWheels(0, 0);
  return {g, body, setWheels};
}

// kejutan: robot penjelajah tua yang berdebu, masih bisa melambai
function robotTua(mat) {
  const g = new Group(), b = new Bld(), a = new Bld();
  b.box('#c9a48a', 0, .75, 0, 1.5, .55, 1.2, .14); b.rbox('#7a5a6a', 0, 1.08, -.1, 2.2, .1, 1.5, .03, -.08, 0, .1);
  for (const [x, z] of [[-.85, -.5], [.85, -.5], [-.85, .5], [.85, .5]]) b.cyl('#5a4640', x, .26, z, .3, .3, .25, 10, 0, 0, PI / 2);
  b.cyl('#b89a88', 0, 1.55, .35, .08, .08, .9, 6); b.box('#e6cdb8', 0, 2.15, .35, .85, .5, .45, .16);
  for (const s of [-1, 1]) { b.ball('#24304a', s * .2, 2.17, .6, .13, 1); b.ball('#9ff6ff', s * .2, 2.2, .7, .05, 1); }
  b.ball('#b6593a', -.5, 1.05, .4, .3, 0, .35); b.ball('#b6593a', .6, 1.14, -.5, .42, 0, .35);
  a.box('#e6cdb8', 0, .42, 0, .14, .85, .14, .05); a.ball('#ffd21f', 0, .92, 0, .17, 1);
  const badan = new Mesh(b.geometry(), mat), lengan = new Mesh(a.geometry(), mat);
  lengan.position.set(.78, .95, .1); g.add(badan, lengan); g.position.set(ROBOT_TUA.x, 0, ROBOT_TUA.z); g.rotation.y = .5;
  return {g, lengan};
}

function* rakit(lembut, lambert) {
  const alas = dunia(lambert);
  yield;
  const gn = gunung();
  yield;
  const langit = angkasa();
  yield;
  return {alas, gn, langit, tua: robotTua(lambert), mobil: penjelajah(lambert)};
}

window.KOTA.daftar({
  id: 'mars', versi: VERSI,
  siapkan: rakit,
  buat(alat, bahan) {
    let b = bahan;
    if (!b) { const it = rakit(alat.lembut, alat.lambert); let r; do r = it.next(); while (!r.done); b = r.value; }
    const {alas, gn, langit, tua, mobil} = b, grup = new Group();
    grup.add(alas.mesh, gn, langit, tua.g, mobil.g);
    const par = {...PAR.rover, laju: 8, kamTunduk: .32, duduk: [-.3, .78, 0], bayang: [3.2, 3.8], kata: ['Robot penjelajah siap. Tunjuk arahnya!', '🤖 Ayo jalan!']};
    const kendaraan = [{id: 'robot', mesh: mobil, st: buatSt(), rumah: RUMAH, bebas: true, par, slot: alat.bayang.ambil()}];
    const ikonAsli = {enter: ICONS.enter, exit: ICONS.exit}, labelAsli = {enter: LABEL.enter, exit: LABEL.exit};
    Object.assign(ICONS, IKON_ROBOT); Object.assign(LABEL, {enter: 'Naik robot', exit: 'Turun dari robot'});
    const setel = baju(alat);
    R.kid.body.add(setel.g); setel.pasang(true);
    const tombol = tombolPulang();
    const misi = buatMisiPilah(R.reduced);
    // cukup rendah supaya panah tidak tertutup balon di layar lebar
    const tujuan = {x: misi.penanda.x, y: 3.6, z: misi.penanda.z, tampil: false};
    let pernah = false, puncak = PANGGUNG.map(() => false), kilap = 0;
    const tanda = () => bintang('🔴', 'Di Mars');
    // menyetir selama misi: robot tanpa klakson, jadi tombol besar tidak punya guna dan disembunyikan
    let disembunyikan = false;
    const tombolBesar = () => {
      const s = S.dalamMisi && S.mode === 'car';
      if (s === disembunyikan) return;
      disembunyikan = s; R.ui.act.style.visibility = s ? 'hidden' : '';
    };
    function kilau(x, y, z) { for (let i = 0; i < 24; i++) R.parts.emit(['#ffd21f', '#8ff0ff', '#ff9ad6', '#fff'][i % 4], x, y, z, Math.cos(i * .8) * 3, 1 + Math.random() * 3, Math.sin(i * .8) * 3, .2, 1.1, 5); }

    function kejutan(dt) {
      for (let i = 0; i < PANGGUNG.length; i++) {
        const q = PANGGUNG[i], di = S.mode === 'walk' && P.grounded && Math.abs(P.y - q.h) < .2 && Math.abs(P.x - q.x) < q.w / 2 + .3 && Math.abs(P.z - q.z) < q.w / 2 + .3;
        if (di && !puncak[i] && !S.dalamMisi) {
          kilau(q.x, q.h + 1.2, q.z); R.hooks.sound('correct');
          if (i === PANGGUNG.length - 1) say('Di puncak! Di Mars, lompatanmu lebih tinggi daripada di Bumi.', '🏆 Di puncak!', 2);
          else say('Hup! Sampai di atas!', '⬆️ Hup!', 1);
        }
        puncak[i] = di;
      }
      // kristal es berkelip saat didekati
      const e = KAWAH_ES;
      kilap -= dt;
      if (kilap <= 0 && Math.hypot(P.x - e.x, P.z - e.z) < 14) { kilap = .22; R.parts.emit('#ffffff', e.x + (Math.random() - .5) * 4.5, .5 + Math.random() * .8, e.z + (Math.random() - .5) * 4.5, 0, .8, 0, .12, .7); }
      // robot tua melambai ke arah anak
      const dx = P.x - ROBOT_TUA.x, dz = P.z - ROBOT_TUA.z, dekat = dx * dx + dz * dz < 81;
      tua.g.rotation.y = dekat ? Math.atan2(dx, dz) : .5;
      tua.lengan.rotation.z = dekat ? -.5 + Math.sin(S.t * (R.reduced ? 3 : 8)) * .4 : -2.6;
    }

    const zona = dasarZona({
      id: 'mars', pemandu: 'moko', grup,
      padat: alas.padat, lis: alas.lis.concat(PAPAN_GAMBAR()), kendaraan, misi: [misi],
      fisika: {gravitasi: 9.5, lompat: 8.2, laju: 6, batas: 34, tepi: 34, lowong: 32, amanBatas: 33, aman: {x: 0, z: 1}, kamTunduk: .27},
      langit: {bg: LANGIT, senja: LANGIT, malam: LANGIT, dekat: 55, jauh: 210, kubah: langit},
      mulai: {x: 0, z: 1, yaw: PI},
      sapaan: [
        {x: ROBOT_TUA.x, z: ROBOT_TUA.z, r: 4.5, say: 'Halo! Robot tua melambai kepadamu.', text: '🤖 Halo!'},
        {x: KAWAH_ES.x, z: KAWAH_ES.z, r: 5.5, say: 'Lihat, es di dalam kawah! Di Mars memang ada es.', text: '🧊 Ada es!'},
        {x: PANGGUNG[0].x, z: PANGGUNG[0].z, r: 5.5, say: 'Batu tinggi! Coba lompati.', text: '🦘 Lompat!'},
        {x: RUMAH.x, z: RUMAH.z, r: 4, say: 'Itu robot penjelajah. Naik, yuk!', text: '🤖 Naik!'}
      ],
      sesi() { S.nearCarTold = true; tanda(); stikerPlanet(); },
      masuk() { say('Kita sampai di Mars! Tanahnya merah karena karat besi.', '🔴 Mars!', 3); },
      halo: () => ({say: 'Kita di Mars.', text: '🔴 Mars', boleh: () => false}),
      misiUsai() { tombolBesar(); tanda(); },
      langkah(dt) { tombolBesar(); kejutan(dt); },
      petunjuk() {
        return pernah || progres().main.mars ? {say: 'Jalan-jalan dan lompat sesukamu.', text: '✨ Jelajahi'} : {say: 'Ayo ke penanda kuning! Ikuti panah.', text: '🟡 Ikuti panah'};
      },
      tujuan() { tujuan.tampil = !pernah && !progres().main.mars; return tujuan; },
      lepas() {
        R.kid.body.remove(setel.g); setel.pasang(false); R.ui.act.style.visibility = ''; tombol.lepas(); misi.lepas();
        Object.assign(ICONS, ikonAsli); Object.assign(LABEL, labelAsli);
      }
    });
    // penanda baru dianggap selesai bila misinya tuntas, bukan bila dihentikan di tengah jalan
    const rekor = misi.rekor;
    misi.rekor = bintang => { pernah = true; rekor(bintang); };
    return zona;
  }
});

// Zona Bumi (bumi.js): kapal kecil di orbit, hanya berpindah tiga lajur. Tidak ada tempat berpijak dan tidak bisa jatuh.
// Kapal diam di tengah dunia; Bumi berputar di bawahnya (utara selalu ke depan, timur ke kanan layar),
// lengkap dengan sisi malam berlampu. Stasiun antariksa dengan Badu ada di kanan.
import {Group,Mesh,MeshBasicMaterial,SphereGeometry,CylinderGeometry,BufferGeometry,Float32BufferAttribute,Points,PointsMaterial,CanvasTexture,Vector3,DoubleSide,SRGBColorSpace} from 'three';
import {Bld,R,S,P,input,PI,TAU,clamp,ease,wrap,pasangModus,mulaiMisi,bintang,say,tone,ICONS,LABEL} from 'kota-inti';
import {dasarZona,tombolPulang,stikerPlanet} from '../bersama.js';
import {baju} from '../baju.js';
import {buatMisiPola,NAMA} from './misi.js';
import {gambarPeta,titikLampu} from './peta.js';

/* global VERSI */
export const LAJUR = [3, 0, -3];
const JARI = 30, PUSAT = [0, -40, 20], MIRING = -.21, PUTAR = .05, AWAL = -.14;
const LATAR = '#0b0e2a';
// deret pola: cukup rendah supaya tidak tertutup balon ucapan di layar lebar
const TINGGI_DERET = 2.8;
// arah datang sinar Matahari: dari kanan layar, jadi sepertiga kiri Bumi sedang malam
const SINAR = [-.97, .12, .16];
const acak = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };

const SVG = isi => '<svg viewBox="0 0 64 64" aria-hidden="true">' + isi + '</svg>';
const SAYAP = '<g fill="#3d6fd0" stroke="#fff" stroke-width="2"><rect x="2" y="25" width="15" height="14" rx="2"/><rect x="47" y="25" width="15" height="14" rx="2"/></g>';
ICONS.bumi_mulai = SVG(SAYAP + '<circle cx="32" cy="32" r="13" fill="#ffd21f" stroke="#1d2557" stroke-width="4"/><circle cx="48" cy="48" r="13" fill="#23a84a" stroke="#fff" stroke-width="3"/><path d="M44 41l12 7-12 7Z" fill="#fff"/>');
ICONS.bumi_pilih = SVG('<circle cx="32" cy="32" r="27" fill="#23a84a" stroke="#fff" stroke-width="4"/><path d="M19 33l9 10 18-20" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>');
ICONS.bumi_jaring = SVG('<circle cx="39" cy="25" r="20" fill="rgba(143,230,255,.35)" stroke="#1d2557" stroke-width="5"/><path d="M26 13l26 24M50 11L27 39M21 25h36M39 6v38" stroke="#1d2557" stroke-width="2.5"/><path d="M26 39L8 58" stroke="#8a5a2a" stroke-width="8" stroke-linecap="round"/>');
LABEL.bumi_mulai = 'Mulai Pola Satelit';
LABEL.bumi_pilih = 'Pasang satelit';
LABEL.bumi_jaring = 'Jaring sampah';

// titik bumi: bujur 118 (tengah Indonesia) tepat di atas, utara ke depan (+z), timur ke kanan layar (-x)
function diBola(bujur, lintang, r) {
  const a = (bujur - 118) * PI / 180, f = lintang * PI / 180;
  return [-r * Math.sin(a) * Math.cos(f), r * Math.cos(a) * Math.cos(f), r * Math.sin(f)];
}
function bolaPeta(nx, ny) {
  const pos = [], uv = [], ix = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    pos.push(...diBola(i / nx * 360 - 180, j / ny * 180 - 90, JARI));
    uv.push(i / nx, j / ny);
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; ix.push(a, a + 1, b + 1, a, b + 1, b); }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(ix);
  return g;
}
const terang = (x, y, z) => x * SINAR[0] + y * SINAR[1] + z * SINAR[2];
// tirai malam: selubung biru gelap yang diam, makin pekat menjauhi Matahari, dengan semburat senja di tepinya
function malam() {
  const g = new SphereGeometry(JARI * 1.006, 64, 40), p = g.attributes.position, col = [];
  for (let i = 0; i < p.count; i++) {
    const n = JARI * 1.006, d = terang(p.getX(i) / n, p.getY(i) / n, p.getZ(i) / n);
    const gelap = clamp((.1 - d) / .26, 0, 1), senja = clamp(1 - Math.abs(d - .07) / .1, 0, 1);
    col.push(.012 + senja * .7 * (1 - gelap), .016 + senja * .2 * (1 - gelap), .07, Math.max(gelap * .9, senja * .22));
  }
  g.setAttribute('color', new Float32BufferAttribute(col, 4));
  const m = new Mesh(g, new MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false, fog: false}));
  m.position.set(...PUSAT); m.renderOrder = 1;
  return m;
}
// pinggiran atmosfer biru, dibuat tepat di tepi bola sebagaimana terlihat dari kamera
function atmosfer() {
  const mata = [0, 8, -13], dx = PUSAT[0] - mata[0], dy = PUSAT[1] - mata[1], dz = PUSAT[2] - mata[2];
  const D = Math.hypot(dx, dy, dz), jarak = D - JARI * JARI / D, r = JARI * Math.sqrt(1 - JARI * JARI / (D * D));
  const ax = [dx / D, dy / D, dz / D], u = [1, 0, 0], v = [0, ax[2], -ax[1]], lv = Math.hypot(...v);
  const pos = [], col = [], N = 96, lapis = [[.985, 0], [1.008, .85], [1.035, .4], [1.11, 0]];
  const titik = (a, k) => [0, 1, 2].map(i => mata[i] + ax[i] * jarak + (u[i] * Math.cos(a) + v[i] / lv * Math.sin(a)) * r * k);
  for (let i = 0; i < N; i++) {
    const a = i / N * TAU, b = (i + 1) / N * TAU;
    for (let k = 0; k < lapis.length - 1; k++) {
      for (const [w, l] of [[a, k], [b, k], [b, k + 1], [a, k], [b, k + 1], [a, k + 1]]) {
        const q = titik(w, lapis[l][0]);
        const n = [q[0] - PUSAT[0], q[1] - PUSAT[1], q[2] - PUSAT[2]], t = clamp(terang(...n) / Math.hypot(...n) + .45, .12, 1);
        pos.push(...q); col.push(.2 + .2 * t, .5 + .35 * t, 1, lapis[l][1] * t);
      }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('color', new Float32BufferAttribute(col, 4));
  const m = new Mesh(g, new MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false, fog: false, side: DoubleSide}));
  m.renderOrder = 2; m.frustumCulled = false;
  return m;
}
function angkasa() {
  const pos = [];
  for (let i = 0; i < 420; i++) { const a = acak(i + 3000) * TAU, y = acak(i + 3600) * 1.3 - .45, q = Math.sqrt(Math.max(0, 1 - y * y)); pos.push(Math.cos(a) * q * 180, y * 180, Math.sin(a) * q * 180); }
  const sg = new BufferGeometry(); sg.setAttribute('position', new Float32BufferAttribute(pos, 3));
  const stars = new Points(sg, new PointsMaterial({color: '#fff6d0', size: 2.2, sizeAttenuation: false, fog: false}));
  stars.frustumCulled = false;
  const b = new Bld();
  // Matahari di kanan dan Bulan kecil di kiri
  b.ball('#fff6c8', -44, 14, 150, 7, 2); b.ball('#d7dded', 27, 10, 140, 4.5, 2); b.ball('#aab2c8', 28.4, 11.2, 136, 1.2, 1); b.ball('#aab2c8', 25.6, 8.6, 136, .8, 1);
  const benda = new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true, fog: false}));
  benda.frustumCulled = false;
  const grup = new Group(); grup.add(stars, benda);
  return grup;
}

// warna dipanggang menurut arah muka: terang tanpa bergantung pada lampu
function panggang(g) {
  const n = g.attributes.normal, c = g.attributes.color;
  for (let i = 0; i < n.count; i++) {
    const f = .62 + .5 * Math.max(0, -n.getX(i) * .55 + n.getY(i) * .6 - n.getZ(i) * .58);
    c.setXYZ(i, Math.min(1, c.getX(i) * f), Math.min(1, c.getY(i) * f), Math.min(1, c.getZ(i) * f));
  }
  return g;
}
// satelit: badan bentuk-warna yang jelas, sayap panel kecil yang sama untuk semua
function sayap(b) {
  for (const s of [-1, 1]) { b.box('#c9d3e6', s * 1.05, 0, 0, .5, .1, .1, 0); b.box('#27497f', s * 1.6, 0, 0, .7, .75, .08, .02); b.box('#8fb8ff', s * 1.6, 0, -.05, .06, .75, .02, 0); b.box('#8fb8ff', s * 1.6, 0, -.05, .7, .05, .02, 0); }
}
function satelit(jenis) {
  const b = new Bld(), tambah = [];
  sayap(b);
  if (jenis === 0) b.ball('#ffd21f', 0, 0, 0, 1, 2);
  else if (jenis === 1) b.box('#2f86ff', 0, 0, 0, 1.6, 1.6, 1.6, .16);
  else {
    // limas segitiga: dari depan tampak segitiga
    const k = new CylinderGeometry(0, 1.45, 2, 3).toNonIndexed();
    tambah.push(k);
    b.add(k, '#f23b4c', 0, .18, 0, 0, PI, 0);
  }
  b.cyl('#eef3ff', 0, jenis === 2 ? 1.4 : 1.15, 0, .06, .06, .45, 6); b.ball('#ffffff', 0, jenis === 2 ? 1.68 : 1.42, 0, .14, 0);
  const g = panggang(b.geometry(true));
  for (const k of tambah) k.dispose();
  return g;
}
function sampah(jenis) {
  const b = new Bld();
  if (jenis === 0) { b.rbox('#9aa0ad', 0, 0, 0, 1.1, .35, .5, .05, .4, .3, .5); b.rbox('#c87a3a', .4, .3, 0, .5, .2, .4, .03, -.6, 0, -.4); b.ball('#70757f', -.45, -.2, .1, .28, 0); }
  else { b.cyl('#b9bec9', 0, 0, 0, .38, .38, 1, 10, .5, 0, .9); b.cyl('#6d727c', .1, .2, 0, .4, .4, .2, 10, .5, 0, .9); b.rbox('#e0b24a', -.5, -.35, 0, .6, .08, .5, .02, .3, 0, .5); }
  return panggang(b.geometry(true));
}
// bingkai tempat kosong dengan tanda tanya
function tanya() {
  const b = new Bld();
  for (const [x, y, w, h] of [[0, 1.3, 1.7, .2], [0, -1.3, 1.7, .2], [-1.3, 0, .2, 1.7], [1.3, 0, .2, 1.7]]) b.box('#ffffff', x, y, 0, w, h, .1, 0);
  b.torus('#ffe34d', 0, .35, 0, .48, .15, 0, 0, PI * 1.35, 14);
  b.box('#ffe34d', 0, -.22, 0, .28, .42, .2, .05); b.ball('#ffe34d', 0, -.78, 0, .19, 1);
  const g = b.geometry();
  return g;
}

// kapal orbit kecil terbuka: anak tampak dari pinggang ke atas
function kapal(mat) {
  const g = new Group(), b = new Bld();
  b.cyl('#f4f7ff', 0, -.2, 0, 1.15, .7, .7, 18); b.cyl('#35b4ff', 0, -.6, 0, .72, .45, .14, 18); b.torus('#ffd21f', 0, .16, 0, 1.12, .13, PI / 2, 0, TAU, 24);
  b.cone('#ff5a4f', 0, -.1, 1.4, .38, .2, 10); b.rbox('#f4f7ff', 0, -.12, 1.05, .7, .4, .75, .16, 0, 0, 0);
  for (const s of [-1, 1]) {
    b.cyl('#c9d3e6', s * .62, -.28, -1.02, .25, .31, .58, 12, PI / 2); b.cyl('#7ff0ff', s * .62, -.28, -1.33, .18, .18, .06, 12, PI / 2);
    b.ball(s < 0 ? '#ff5a4f' : '#7dffa0', s * 1.22, -.1, -.2, .15, 1);
  }
  g.add(new Mesh(b.geometry(), mat));
  return g;
}
// stasiun antariksa dengan Badu (versi sederhana badak berompi dan berhelm)
function stasiun(mat) {
  const g = new Group(), b = new Bld(), badu = new Group(), lengan = new Group();
  b.cyl('#eef2fb', 0, 0, 0, .8, .8, 4.2, 14, PI / 2); b.torus('#ffc928', 0, 0, 1.2, .83, .1, 0, 0, TAU, 20); b.torus('#ffc928', 0, 0, -1.2, .83, .1, 0, 0, TAU, 20);
  b.ball('#8ff0ff', 0, 0, -2.15, .55, 1); b.cyl('#c9d3e6', 0, 0, 0, .1, .1, 6.4, 8, 0, 0, PI / 2);
  for (const s of [-1, 1]) for (const z of [-.75, .75]) { b.box('#27497f', s * 2.5, 0, z, 1.7, .08, 1.3, .02); b.box('#8fb8ff', s * 2.5, .05, z, 1.7, .02, .06, 0); }
  // panel yang sedang diperbaiki
  b.box('#ff8c3d', 2.5, .12, .75, .5, .1, .4, .03);
  g.add(new Mesh(b.geometry(), mat));
  const k = new Bld();
  for (const s of [-1, 1]) { k.box('#8fa2ba', s * .26, .18, 0, .34, .36, .42, .1); }
  k.box('#8fa2ba', 0, .84, 0, 1.06, .96, .74, .26); k.box('#ff8a3d', 0, .82, -.02, 1.12, .7, .8, .2);
  k.box('#ffe27a', 0, .64, -.02, 1.14, .09, .82, 0); k.box('#ffe27a', 0, .98, -.02, 1.14, .09, .82, 0);
  k.box('#9fb1c7', 0, 1.62, 0, .9, .74, .72, .28); k.box('#c3d0df', 0, 1.46, -.4, .62, .4, .34, .16);
  k.cone('#fff4dc', 0, 1.84, -.52, .14, .42, 8);
  for (const s of [-1, 1]) { k.ball('#22304a', s * .22, 1.76, -.37, .075, 1); k.ball('#9fb1c7', s * .43, 2.02, 0, .17, 1); k.ball('#f3a8b8', s * .43, 2.02, -.1, .09, 0); }
  k.dome('#ffc928', 0, 1.96, .02, .48, 12); k.cyl('#ffc928', 0, 1.97, .02, .55, .55, .07, 14);
  k.box('#9fb1c7', -.62, .82, 0, .26, .66, .3, .12);
  badu.add(new Mesh(k.geometry(), mat));
  const l = new Bld();
  l.box('#9fb1c7', 0, -.3, 0, .26, .66, .3, .12); l.box('#c9d3e6', 0, -.72, -.1, .12, .1, .55, .02);
  lengan.add(new Mesh(l.geometry(), mat));
  lengan.position.set(.62, 1.2, -.05);
  badu.add(lengan); badu.position.set(.2, .7, -.2);
  g.add(badu);
  g.position.set(-7.2, -1.2, 19); g.rotation.set(0, -.25, .06);
  return {g, lengan};
}

// perangkat lemah (mutu sudah turun, batas tekstur kecil, memori atau inti sedikit) memakai peta setengah ukuran
function perangkatLemah() {
  const maks = R.renderer ? R.renderer.capabilities.maxTextureSize : 0, n = navigator;
  return maks <= 4096 || n.deviceMemory <= 4 || n.hardwareConcurrency <= 4 || !!(window.KOTA.state && window.KOTA.state.quality > 0);
}

function* rakit(lembut, lambert) {
  const peta = yield* gambarPeta(perangkatLemah() ? .5 : 1);
  yield;
  const tekstur = new CanvasTexture(peta);
  tekstur.colorSpace = SRGBColorSpace; tekstur.anisotropy = 4;
  const globe = new Mesh(bolaPeta(96, 48), new MeshBasicMaterial({map: tekstur, fog: false}));
  yield;
  const tirai = malam();
  yield;
  const tepi = atmosfer();
  yield;
  const langit = angkasa();
  yield;
  const titik = yield* titikLampu();
  const lampu = titik.map(([x, y]) => diBola(x, y, JARI * 1.012));
  yield;
  const sat = [satelit(0), satelit(1), satelit(2)], rongsok = [sampah(0), sampah(1)];
  yield;
  return {globe, tirai, tepi, langit, lampu, sat, rongsok, tanya: tanya(), pesawat: kapal(lambert), pos: stasiun(lambert)};
}

// jarak antarpusat satelit pilihan di layar (px); di layar kecil lajurnya direnggangkan sampai sejauh ini
const SELA_PX = 64, DALAM = 25.1, RAGU_PX = 10;
// tombol tak kasatmata di atas satelit pilihan, supaya bisa diketuk langsung. Lingkarannya boleh bertumpuk:
// yang terpilih selalu satelit yang pusatnya paling dekat dengan jari; di tengah-tengah dua satelit diabaikan.
function tombolPilih(n, ketik) {
  const semua = [];
  function terdekat(e) {
    const k = R.el.getBoundingClientRect(), x = e.clientX - k.left, y = e.clientY - k.top;
    const d = semua.map((b, i) => ({i, d: b.hidden ? Infinity : Math.hypot(x - parseFloat(b.style.left), y - parseFloat(b.style.top))})).sort((a, c) => a.d - c.d);
    if (d[1].d - d[0].d >= RAGU_PX) ketik(d[0].i);
  }
  for (let i = 0; i < n; i++) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'bumiPilih'; b.hidden = true;
    b.style.cssText = 'position:absolute;z-index:2;width:76px;height:76px;margin:-38px 0 0 -38px;padding:0;border:3px dashed rgba(255,255,255,.85);border-radius:50%;background:transparent;cursor:pointer;box-sizing:border-box;touch-action:none';
    b.addEventListener('pointerdown', e => { e.preventDefault(); terdekat(e); });
    b.addEventListener('click', e => { if (!e.detail) ketik(i); });
    R.el.appendChild(b);
    semua.push(b);
  }
  return semua;
}

window.KOTA.daftar({
  id: 'bumi', versi: VERSI,
  siapkan: rakit,
  buat(alat, bahan) {
    let b = bahan;
    if (!b) { const it = rakit(alat.lembut, alat.lambert); let r; do r = it.next(); while (!r.done); b = r.value; }
    const {globe, tirai, tepi, langit, pesawat, pos, lampu} = b, grup = new Group();
    // Bumi: sumbu dimiringkan sedikit supaya khatulistiwa tampak di tengah layar, lalu berputar pada sumbunya
    const sumbu = new Group(), putar = new Group();
    sumbu.position.set(...PUSAT); sumbu.rotation.x = MIRING; sumbu.add(putar); putar.add(globe);
    // lampu kota ikut berputar; di sisi siang warnanya hitam (tidak terlihat pada campuran tambah)
    const lg = new BufferGeometry(), warnaLampu = new Float32BufferAttribute(new Array(lampu.length * 3).fill(0), 3);
    lg.setAttribute('position', new Float32BufferAttribute(lampu.flat(), 3)); lg.setAttribute('color', warnaLampu);
    const lm = new PointsMaterial({size: 3, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, fog: false});
    lm.blending = 2;
    const kota = new Points(lg, lm);
    kota.renderOrder = 3; kota.frustumCulled = false; putar.add(kota);
    grup.add(sumbu, tirai, tepi, langit, pesawat, pos.g);

    const polos = () => alat.sumber.pakai(new MeshBasicMaterial({vertexColors: true}));
    const kSat = b.sat.map(g => alat.kolam(g, polos(), 10)), kRongsok = b.rongsok.map(g => alat.kolam(g, polos(), 5));
    const kTanya = alat.kolam(b.tanya, polos(), 1), kGaris = alat.kolam(new Bld().box('#bfe6ff', 0, 0, 0, .12, .05, 1.5, 0).geometry(), polos(), 24);
    for (const g of [...b.sat, ...b.rongsok]) alat.sumber.pakai(g);
    // cincin jaring di depan kapal
    const jb = new Bld();
    jb.torus('#8ff0ff', 0, 0, 0, 1.25, .09, 0, 0, TAU, 20);
    for (let i = 0; i < 4; i++) jb.rbox('#8ff0ff', 0, 0, 0, 2.4, .04, .04, 0, 0, 0, i * PI / 4);
    const jaring = new Mesh(jb.geometry(), polos()); jaring.visible = false; grup.add(jaring);
    const garis = Array.from({length: 24}, (_, i) => ({i: kGaris.ambil(), x: [4.5, 1.5, -1.5, -4.5][i % 4], z: (i / 4 | 0) * 7 - 6}));
    const tTanya = kTanya.ambil();
    kTanya.taruh(tTanya, 0, -60, 0, 0, 0);

    const setel = baju(alat);
    R.kid.body.add(setel.g); setel.pasang(true);
    const tombol = tombolPulang();

    let lajur = 1, geser = 0, camGeser = 0, tahan = 0, arahLama = 0, sudut = AWAL, ajak = 7, jejak = 0, tLampu = 0, tJaring = 0, tCuaca = 14, lihatIndo = 0, sapaBadu = 4;
    let pola = null, deret = [], pilihan = [], sorot = -1, muncul = 0;
    const rongsok = [];
    let tRongsok = 0, rame = false;
    const posisi = () => { P.x = geser; P.y = 0; P.z = 0; P.yaw = 0; P.vx = P.vy = P.vz = 0; };

    function bersihPola() {
      for (const k of kSat) k.kosong();
      deret = []; pilihan = []; pola = null; sorot = -1;
      kTanya.taruh(tTanya, 0, -60, 0, 0, 0);
    }
    // lebar layar di kedalaman deret menentukan jarak antarsatelit
    function tataDeret() {
      const c = R.camera, n = deret.length + 1, separuh = 35 * Math.tan(c.fov * PI / 360) * c.aspect * .9;
      return Math.min(3.8, separuh * 2 / n);
    }
    const misi = buatMisiPola({
      pola(q) {
        bersihPola();
        pola = q; muncul = 0;
        deret = q.deret.map(j => ({jenis: j, i: kSat[j].ambil()}));
        pilihan = q.pilihan.map(p => ({jenis: p.jenis, lajur: p.lajur, i: kSat[p.jenis].ambil(), salah: false}));
        tombolUI.forEach((t, i) => { if (pilihan[i]) t.setAttribute('aria-label', 'Pilih ' + NAMA[pilihan[i].jenis]); });
      },
      pasang(jenis) {
        deret.push({jenis, i: kSat[jenis].ambil(), baru: 1});
        for (const p of pilihan) kSat[p.jenis].lepas(p.i);
        pilihan = []; kTanya.taruh(tTanya, 0, -60, 0, 0, 0);
      },
      tolak(p) { p.salah = true; },
      sorot(j) { sorot = j === null ? -1 : j; },
      sampah(ya) { rame = ya; tRongsok = 0; if (ya) { bersihPola(); buangRongsok(); } else if (!S.dalamMisi) buangRongsok(); },
      bersih() { bersihPola(); rame = false; buangRongsok(); }
    });
    const pilihDi = l => misi.pilih(pilihan.find(p => p.lajur === l) || null);
    const tombolUI = tombolPilih(3, i => {
      const p = pilihan[i];
      if (!p || R.paused) return;
      R.hooks.audio(); lajur = p.lajur; misi.pilih(p);
    });

    function buangRongsok() { for (const q of rongsok) kRongsok[q.j].lepas(q.i); rongsok.length = 0; }
    function sampahJalan(dt) {
      tRongsok -= dt;
      if (tRongsok <= 0 && rongsok.length < (rame ? 3 : 1) && (rame || !S.dalamMisi)) {
        tRongsok = rame ? 1.5 : 6;
        const j = rongsok.length % 2, i = kRongsok[j].ambil();
        // selama misi, sampah paling sering datang di lajur kapal supaya yang diam pun dapat
        if (i >= 0) rongsok.push({j, i, lajur: rame && acak(S.t * 7) < .5 ? lajur : Math.floor(acak(S.t * 13 + 5) * 3), z: 32, tarik: false});
      }
      for (let n = rongsok.length - 1; n >= 0; n--) {
        const q = rongsok[n];
        q.z -= (q.tarik ? 34 : 6.5) * dt;
        const x = q.tarik ? geser : LAJUR[q.lajur];
        kRongsok[q.j].taruh(q.i, x, .2, q.z, R.reduced ? 1 : S.t * 1.4 + q.j, rame ? 1.25 : 1, R.reduced ? 0 : S.t * .8);
        const kena = q.z < 2 && q.z > -2 && Math.abs(x - geser) < 1.6;
        if (kena) {
          for (let k = 0; k < 14; k++) R.parts.emit(k % 2 ? '#8ff0ff' : '#ffffff', geser, .5, 1, Math.cos(k) * 4, 1 + (k % 3), Math.sin(k) * 4, .2, .6, 3);
          tone(760, .2, 'sine', .14, 1400);
          if (S.dalamMisi) misi.tangkap();
        }
        if (kena || q.z < -12) { kRongsok[q.j].lepas(q.i); rongsok.splice(n, 1); }
      }
    }
    function jaringkan() {
      if (tJaring > 0) return;
      tJaring = .7;
      let best = null;
      for (const q of rongsok) if (!q.tarik && q.lajur === lajur && q.z > 0 && q.z < 24 && (!best || q.z < best.z)) best = q;
      if (best) best.tarik = true;
      tone(300, .25, 'triangle', .12, 700);
    }

    const titik = new Vector3();
    function gambarPola(dt) {
      const t = S.t, jarak = pola ? tataDeret() : 0, n = deret.length + (pilihan.length ? 1 : 0), sk = jarak / 3.9;
      muncul += dt;
      for (let i = 0; i < deret.length; i++) {
        const q = deret[i];
        // timur layar = -x: urutan dibaca dari kiri ke kanan
        const x = ((n - 1) / 2 - i) * jarak + camGeser;
        if (q.baru > 0) q.baru = Math.max(0, q.baru - dt);
        const lompat = !R.reduced && misi.st.tahap === 'terpasang' ? Math.max(0, Math.sin(t * 7 - i * .7)) * .5 : 0;
        kSat[q.jenis].taruh(q.i, x, TINGGI_DERET + lompat, 20, R.reduced ? 0 : Math.sin(t * 1.5 + i) * .18, sk * (1 + (q.baru || 0) * .5));
        if (misi.st.tahap === 'terpasang' && !R.reduced && Math.random() < .03) R.parts.emit('#fff27a', x, TINGGI_DERET + 1.3 + lompat, 20, 0, 1.5, 0, .25, .6);
      }
      if (pilihan.length) kTanya.taruh(tTanya, ((n - 1) / 2 - deret.length) * jarak + camGeser, TINGGI_DERET, 20, 0, sk * 1.05);
      const fokus = R.el.clientHeight / 2 / Math.tan(R.camera.fov * PI / 360), renggang = clamp(SELA_PX * DALAM / (3 * fokus), 1, 1.8);
      for (let i = 0; i < 3; i++) {
        const p = pilihan[i], btn = tombolUI[i];
        if (!p || misi.st.tahap !== 'pola') { if (!btn.hidden) btn.hidden = true; if (p) kSat[p.jenis].taruh(p.i, 0, -60, 0, 0, 0); continue; }
        const denyut = p.jenis === sorot && !R.reduced ? Math.sin(t * 8) * .25 + .2 : p.jenis === sorot ? .3 : 0;
        const x = LAJUR[p.lajur] * renggang, y = .5 + (R.reduced ? 0 : Math.sin(t * 2 + i * 2) * .15), masuk = R.reduced ? 0 : Math.max(0, 1 - muncul * 1.6) * 16;
        kSat[p.jenis].taruh(p.i, x, y, 11 + masuk, R.reduced ? 0 : Math.sin(t + i) * .25, p.salah ? .5 : .82 + denyut);
        if (p.jenis === sorot && Math.random() < .3) R.parts.emit('#ffe34d', x + (Math.random() - .5) * 2.4, y - 1, 11, 0, 3, 0, .2, .7);
        titik.set(x, y, 11).project(R.camera);
        const px = (titik.x + 1) / 2 * R.el.clientWidth, py = (1 - titik.y) / 2 * R.el.clientHeight;
        btn.style.left = px.toFixed(0) + 'px'; btn.style.top = py.toFixed(0) + 'px';
        btn.style.borderColor = p.jenis === sorot ? '#7dffa0' : 'rgba(255,255,255,.7)';
        btn.style.opacity = p.salah ? '.35' : '1';
        if (btn.hidden) btn.hidden = false;
      }
    }

    function lampuKota() {
      const c = Math.cos(sudut), s = Math.sin(sudut), cm = Math.cos(MIRING), sm = Math.sin(MIRING), a = warnaLampu.array;
      for (let i = 0; i < lampu.length; i++) {
        const [lx, ly, lz] = lampu[i];
        const x = lx * c - ly * s, y1 = lx * s + ly * c, y = y1 * cm - lz * sm, z = y1 * sm + lz * cm;
        const n = clamp((-.02 - terang(x, y, z) / (JARI * 1.012)) * 7, 0, 1);
        a[i * 3] = n; a[i * 3 + 1] = n * .72; a[i * 3 + 2] = n * .2;
      }
      warnaLampu.needsUpdate = true;
    }

    function kameraOrbit(dt, snap) {
      const c = R.camera;
      camGeser = snap ? geser * .4 : camGeser + (geser * .4 - camGeser) * ease(R.reduced ? 2.5 : 4, dt);
      c.position.set(camGeser, 8, -13);
      c.lookAt(camGeser, -2.2, 18);
    }

    // layar tegak sempit: stasiun diperkecil, ikut kamera supaya utuh di tepi kanan, dan disembunyikan selama misi.
    // Layar lebar: tetap tampil, selama misi bergeser ke pinggir supaya tidak menimpa satelit pilihan.
    function tataStasiun(dt) {
      const asp = R.camera.aspect, tegak = asp < .9;
      pos.g.visible = !(tegak && S.dalamMisi);
      const skala = tegak ? .62 : 1, x = tegak ? camGeser - (33 * .52 * asp - 3.6 * skala) : S.dalamMisi ? -10.6 : -7.2;
      pos.g.scale.setScalar(skala);
      pos.g.position.x += (x - pos.g.position.x) * (tegak ? 1 : ease(3, dt));
    }
    // kotak stasiun di layar (-1..1), untuk diperiksa uji
    function kotakStasiun() {
      if (!pos.g.visible) return null;
      pos.g.updateMatrixWorld();
      let kiri = 9, kanan = -9;
      for (const x of [-3.4, 3.4]) for (const y of [-.8, 2.9]) for (const z of [-2.7, 2.1]) { titik.set(x, y, z).applyMatrix4(pos.g.matrixWorld).project(R.camera); kiri = Math.min(kiri, titik.x); kanan = Math.max(kanan, titik.x); }
      return {kiri, kanan};
    }
    function kejutan(dt) {
      lihatIndo -= dt; sapaBadu -= dt; tCuaca -= dt;
      pos.lengan.rotation.x = R.reduced ? -.9 : -.9 + Math.sin(S.t * 5) * .35;
      tataStasiun(dt);
      if (S.dalamMisi || S.sayT > 0) return;
      // Indonesia sedang tepat di bawah kapal
      const a = wrap(sudut);
      if (lihatIndo <= 0 && Math.abs(a) < .22 && S.t > 6) { lihatIndo = 60; say('Lihat! Itu Indonesia, rumah kita!', '🇮🇩 Indonesia!', 2); return; }
      if (sapaBadu <= 0) { sapaBadu = 45; say('Aku sedang memperbaiki panel stasiun antariksa.', '🛠️ Perbaiki panel', 1, undefined, 'badu'); return; }
      if (tCuaca <= 0) { tCuaca = 50; say('Lihat awan itu. Satelit bisa melihat cuaca dari atas.', '☁️ Cuaca', 1); return; }
      if ((ajak -= dt) <= 0) { ajak = 18; say('Mau menyusun pola satelit? Tekan tombol besar!', '🛰️ Tekan tombol!', 1); }
    }

    const modus = {
      id: 'orbit',
      langkah(dt) {
        // satu dorongan stik = pindah satu lajur; ditahan akan pindah lagi sesudah jeda
        const arah = input.x > .45 ? 1 : input.x < -.45 ? -1 : 0;
        tahan -= dt;
        if (arah && (arah !== arahLama || tahan <= 0)) {
          const l = clamp(lajur + arah, 0, 2);
          if (l !== lajur) { lajur = l; tone(440 + l * 120, .12, 'sine', .1); }
          tahan = .55;
        }
        arahLama = arah;
        geser += (LAJUR[lajur] - geser) * ease(R.reduced ? 5 : 8, dt);
        posisi();
        sudut += (R.reduced ? PUTAR / 2 : PUTAR) * dt;
        putar.rotation.z = sudut;
        if ((tLampu -= dt) <= 0) { tLampu = .15; lampuKota(); }
        misi.pantau(dt);
        gambarPola(dt);
        sampahJalan(dt);
        kejutan(dt);
        tJaring -= dt;
        jaring.visible = tJaring > 0;
        if (jaring.visible) { const u = 1 - tJaring / .7; jaring.position.set(geser, .2, 1.6 + Math.sin(u * PI) * 3); }
        for (const q of garis) { if (!R.reduced) { q.z -= 9 * dt; if (q.z < -8) q.z += 42; } kGaris.taruh(q.i, q.x, -1.3, q.z, 0, 1); }
        jejak -= dt;
        if (jejak <= 0 && !R.reduced) {
          jejak = .08;
          for (const s of [-.62, .62]) R.parts.emit('#bff4ff', geser + s, -.28, -1.5, 0, 0, -3, .14, .3);
        }
      },
      kamera: kameraOrbit,
      pose() {
        const k = R.kid, miring = R.reduced ? 0 : clamp((LAJUR[lajur] - geser) * .1, -.3, .3);
        pesawat.position.set(geser, 0, 0); pesawat.rotation.set(0, 0, miring);
        k.g.position.set(geser, -.55 + (R.reduced ? 0 : Math.sin(S.t * 2) * .03), 0); k.g.rotation.set(0, 0, miring);
        k.lL.visible = k.lR.visible = false; k.aL.rotation.x = k.aR.rotation.x = -.7;
      },
      panah() {},
      aksi: () => !S.dalamMisi ? 'bumi_mulai' : misi.st.tahap === 'sampah' ? 'bumi_jaring' : 'bumi_pilih',
      act() {
        if (!S.dalamMisi) return mulaiMisi(misi);
        if (misi.st.tahap === 'sampah') jaringkan(); else pilihDi(lajur);
      },
      batal() {}, darat() {},
      manual: () => true,
      status: () => {
        const s = misi.st;
        return {mode: 'orbit', x: P.x, y: P.y, z: P.z, lajur, sudut, tahap: S.dalamMisi ? s.tahap : '', deret: deret.map(q => q.jenis),
          jawab: s.q && S.dalamMisi ? s.q.jawab : -1, pilihan: pilihan.map(p => ({jenis: p.jenis, lajur: p.lajur, salah: p.salah})), tangkap: s.tangkap,
          sampah: rongsok.map(q => ({lajur: q.lajur, z: q.z})), stasiun: kotakStasiun()};
      },
      mulaiMisi() { bersihPola(); buangRongsok(); },
      antar() {}
    };

    return dasarZona({
      id: 'bumi', pemandu: 'arci', grup, misi: [misi],
      langit: {bg: LATAR, senja: LATAR, malam: LATAR, dekat: 80, jauh: 320, kubah: langit},
      sesi() { S.mode = 'pesawat'; S.cut = true; lajur = 1; geser = camGeser = 0; sudut = AWAL; posisi(); putar.rotation.z = sudut; lampuKota(); pasangModus(modus); bintang('🪐', 'Di Bumi'); stikerPlanet(); },
      masuk() { say('Ini Bumi, planet kita! Satelit berputar mengelilinginya.', '🌍 Planet kita!', 3); },
      halo: () => ({say: 'Kita di orbit Bumi.', text: '🌍 Bumi', boleh: () => false}),
      misiUsai() { bintang('🪐', 'Di Bumi'); ajak = 22; rame = false; bersihPola(); },
      lepas() {
        misi.lepas(); for (const t of tombolUI) t.remove();
        R.kid.body.remove(setel.g); setel.pasang(false); R.kid.aL.rotation.x = R.kid.aR.rotation.x = 0; R.kid.lL.visible = R.kid.lR.visible = true; tombol.lepas();
      }
    });
  }
});

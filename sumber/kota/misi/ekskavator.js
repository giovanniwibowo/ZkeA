// Misi Ekskavator: angkut balok ke kotak berwarna sama. Tiap warna punya bentuk sendiri.
import {Bld} from '../geo.js';

// area proyek di taman (di luar jalan, jadi bantuan lajur tidak membelokkan ekskavator)
const BALOK = {x: -3.5, z: 6.2};
// kotak tengah digeser dari garis lurus titik mulai -> balok
const TEMPAT = [{x: -9.6, z: 1.6}, {x: -6.2, z: -4}, {x: 1.8, z: 0}];
const R_ANTAR = 3.1;

const WARNA = [
  {warna: 'merah', hex: '#e8364f', gelap: '#b81f38', bentuk: 'lingkaran'},
  {warna: 'kuning', hex: '#ffc019', gelap: '#c98d00', bentuk: 'bintang'},
  {warna: 'biru', hex: '#2f80ed', gelap: '#1d5cb4', bentuk: 'kotak'},
  {warna: 'hijau', hex: '#2fae57', gelap: '#1f8040', bentuk: 'segitiga'}];

// bentuk datar menghadap +z (datar = true: menghadap ke atas), ukuran = setengah lebar
function gambar(b, bentuk, warna, x, y, z, r, datar, balik) {
  const titik = bentuk === 'lingkaran' ? 16 : bentuk === 'bintang' ? 10 : bentuk === 'kotak' ? 4 : 3;
  const di = i => {
    const a = i * Math.PI * 2 / titik + (bentuk === 'kotak' ? Math.PI / 4 : 0), q = bentuk === 'bintang' && i % 2 ? r * .48 : bentuk === 'kotak' ? r * 1.15 : bentuk === 'lingkaran' ? r : r * 1.2;
    const u = Math.sin(a) * q, v = Math.cos(a) * q;
    return datar ? [x + u, y, z - v] : [x + u, y + v, z];
  };
  const pusat = [x, y, z];
  for (let i = 0; i < titik; i++) if (balik) b.tri(warna, pusat, di(i), di((i + 1) % titik)); else b.tri(warna, pusat, di((i + 1) % titik), di(i));
}

// kotak terbuka dengan papan bentuk yang tinggi di belakangnya
function wadah(w) {
  const b = new Bld();
  b.box(w.gelap, 0, .1, 0, 2.3, .2, 2.3, .06);
  for (const s of [-1, 1]) { b.box(w.hex, s * 1.08, .6, 0, .22, 1.1, 2.35, .08); b.box(w.hex, 0, .6, s * 1.08, 2.35, 1.1, .22, .08); }
  b.box('#ffffff', 0, .62, 1.22, 1, .9, .06, .02); gambar(b, w.bentuk, w.hex, 0, .62, 1.26, .34);
  b.box('#6c7791', 0, 1.8, -1.2, .16, 1.6, .16, 0);
  b.box(w.hex, 0, 3.15, -1.2, 2.2, 2.2, .2, .3); b.box('#ffffff', 0, 3.15, -1.07, 1.86, 1.86, .08, .25);
  gambar(b, w.bentuk, w.hex, 0, 3.15, -1.01, .7);
  // bentuk juga di punggung papan, karena sesudah mengantar kamera sering melihat dari belakang
  b.box('#ffffff', 0, 3.15, -1.33, 1.86, 1.86, .08, .25); gambar(b, w.bentuk, w.hex, 0, 3.15, -1.39, .7, false, true);
  return b.geometry();
}
function balok(w) {
  const b = new Bld();
  b.box(w.hex, 0, .6, 0, 1.3, 1.2, 1.3, .18);
  b.box('#ffffff', 0, 1.2, 0, .98, .05, .98, 0); gambar(b, w.bentuk, w.hex, 0, 1.24, 0, .38, true);
  b.box('#ffffff', 0, .6, .66, .9, .86, .04, 0); gambar(b, w.bentuk, w.hex, 0, .6, .69, .32);
  return b.geometry();
}
function kerucut() {
  const b = new Bld();
  b.box('#39415a', 0, .06, 0, .7, .12, .7, .03); b.cone('#ff8c1f', 0, .62, 0, .28, 1.05, 10); b.cyl('#ffffff', 0, .58, 0, .14, .18, .16, 10);
  return b.geometry();
}
function gundukan() {
  const b = new Bld();
  b.cone('#c98d52', 0, .55, 0, 1.3, 1.1, 9); b.cone('#b87c44', .9, .35, .5, .8, .7, 8); b.ball('#d9a066', -.9, .15, .6, .28, 0); b.ball('#b87c44', -.5, .12, 1.1, .2, 0);
  return b.geometry();
}
const KERUCUT = [[-12.2, 4.2], [-11.2, -3.6], [-8, -6], [1.2, -5.4], [4.4, -2.6], [-9.4, 10.6], [1.8, 11]];

// ujung keruk di koordinat ekskavator untuk sudut lengan a
function ujung(st, a, o) {
  const ly = 1.6 - .4 * Math.cos(a) - 2.85 * Math.sin(a), lz = .6 - .4 * Math.sin(a) + 2.85 * Math.cos(a), lx = .55, s = Math.sin(st.heading), c = Math.cos(st.heading);
  o.x = st.x + lx * c + lz * s; o.y = ly + .35; o.z = st.z - lx * s + lz * c;
}
const P0 = {x: 0, y: 0, z: 0}, TERBANG = .7;

// gerak lengan, balok yang dibawa/dilempar, dan kotak yang menggeleng
function gerak(dt, alat, bag) {
  const t = alat.waktu(), v = bag.kendaraan, q = bag.kini;
  bag.lengan += ((q && q.st === 'angkut' ? -.4 : 0) - bag.lengan) * Math.min(1, dt * 7);
  v.mesh.lengan.rotation.x = bag.lengan;
  for (let i = 0; i < bag.kotak.length; i++) {
    const k = bag.kotak[i];
    k.geleng = Math.max(0, k.geleng - dt); k.senang = Math.max(0, k.senang - dt);
    const g = k.geleng > 0 ? Math.sin(k.geleng * 22) * Math.min(1, k.geleng) : 0, s = 1 + Math.sin(k.senang * 16) * k.senang * .12;
    bag.wadah[k.w].taruh(0, k.x + g * .35, 0, k.z, g * .22, s, 0, g * .1);
  }
  for (let i = 0; i < bag.benda.length; i++) {
    const b = bag.benda[i];
    let x = b.x, y = b.y, z = b.z, ry = 0, s = 1;
    if (b.st === 'tunggu') { y = Math.abs(Math.sin(t * 3)) * .22; ry = Math.sin(t * 1.4) * .25; }
    else if (b.st === 'angkut') {
      b.k = Math.min(1, b.k + dt / .45);
      ujung(v.st, bag.lengan, P0);
      x = b.x + (P0.x - b.x) * b.k; y = P0.y * b.k; z = b.z + (P0.z - b.z) * b.k; ry = v.st.heading * b.k; s = 1 - .15 * b.k;
      b.dx = x; b.dy = y; b.dz = z;
    } else if (b.st === 'lempar') {
      b.k = Math.min(1, b.k + dt / TERBANG);
      x = b.dx + (b.x - b.dx) * b.k; y = b.dy + (b.y - b.dy) * b.k + Math.sin(b.k * Math.PI) * 2.2; z = b.dz + (b.z - b.dz) * b.k; s = .85 + .15 * b.k;
      if (b.k >= 1) b.st = b.akhir;
    }
    bag.balok[b.w].taruh(0, x, y, z, ry, s);
  }
}

function lempar(b, x, y, z, akhir) { b.st = 'lempar'; b.k = 0; b.x = x; b.y = y; b.z = z; b.akhir = akhir; }

// pasang kotak baru di tiga/dua tempat dengan warna yang ditentukan
function susun(alat, bag, warna) {
  for (let i = 0; i < 4; i++) { bag.wadah[i].kosong(); bag.balok[i].kosong(); }
  bag.benda.length = 0; bag.kini = null; bag.kotak.length = 0;
  for (let i = 0; i < warna.length; i++) {
    const p = TEMPAT[warna.length === 2 ? i * 2 : i], w = warna[i];
    bag.wadah[w].ambil();
    bag.kotak.push({w, x: p.x, z: p.z, geleng: 0, senang: .5});
    for (let n = 0; n < 8; n++) { const a = n * .785; alat.partikel('#efe2c4', p.x + Math.cos(a) * 1.3, .3, p.z + Math.sin(a) * 1.3, Math.cos(a) * 1.5, 1.6, Math.sin(a) * 1.5, .28, .6, 3); }
  }
}

function angkut(ronde, warna, w, baru) {
  const i = warna.indexOf(w), p = TEMPAT[warna.length === 2 ? i * 2 : i], q = WARNA[w], bentuk = q.bentuk === 'kotak' ? 'persegi' : q.bentuk, nama = `${q.warna}, gambarnya ${bentuk}`;
  return {ronde, jenis: 'antar', r: R_ANTAR, tunjukBenar: ronde === 1, benda: {x: BALOK.x, z: BALOK.z, warna: q.warna}, tujuan: warna.map((v, n) => {
      const t = TEMPAT[warna.length === 2 ? n * 2 : n];
      return {x: t.x, z: t.z, warna: WARNA[v].warna};
    }),
    say: `Ambil balok ${nama}. Antar ke kotak ${q.warna}.`, text: `Ke kotak ${q.warna}!`,
    bantu: ['Lihat warnanya. Cari kotak yang warnanya sama.', `Balokmu ${nama}. Cari gambar ${bentuk} yang besar.`, `Ikuti panah. Itu kotak ${q.warna}.`],
    saatMulai(alat, bag) {
      if (baru) susun(alat, bag, warna);
      bag.kini = {w, st: 'lempar', k: 0, x: BALOK.x, y: 0, z: BALOK.z, dx: BALOK.x, dy: 6, dz: BALOK.z, akhir: 'tunggu'};
      bag.benda.push(bag.kini); bag.balok[w].ambil();
    },
    ambil(alat, bag) {
      const b = bag.kini;
      b.st = 'angkut'; b.k = 0; b.x = BALOK.x; b.z = BALOK.z;
      alat.nada(220, .35, 'square', .07, 520);
    },
    taruh(tujuan, alat, bag) {
      lempar(bag.kini, p.x, .2, p.z, 'masuk');
      bag.kotak[i].senang = 1; bag.kini = null;
      alat.nada(600, .2, 'triangle', .15, 900); alat.nada(900, .25, 'triangle', .15, 1200, .18);
      for (let n = 0; n < 10; n++) { const a = n * .63; alat.partikel(q.hex, p.x, 1.5, p.z, Math.cos(a) * 2.5, 4, Math.sin(a) * 2.5, .2, .9, 8); }
    },
    kembali(t, alat, bag) { lempar(bag.kini, BALOK.x, 0, BALOK.z, 'tunggu'); },
    saatSalah(t, alat, bag) { for (let n = 0; n < bag.kotak.length; n++) if (WARNA[bag.kotak[n].w].warna === t.warna) bag.kotak[n].geleng = 1.3; },
    puji: {say: `Betul! Balok ${q.warna} masuk ke kotak ${q.warna}.`, text: '👍 Cocok!'}, sesudah: 2.6};
}

export const ekskavator = {
  id: 'ekskavator', bintang: 'kota_3', stiker: 2, ikon: 'ekskavator', kendaraan: 'ekskavator',
  penanda: {x: -21.8, z: 26.5, bentuk(b) {
    b.box('#39415a', 0, -.34, 0, 1.3, .32, .7, .14); b.box('#ffb400', -.15, -.02, 0, .9, .36, .7, .1);
    b.box('#ffb400', -.35, .35, 0, .5, .46, .5, .08); b.box('#bfe9ff', -.32, .39, 0, .38, .24, .56, .03);
    b.rbox('#ffc928', .34, .36, 0, .18, .86, .24, .05, 0, 0, -.7); b.rbox('#ffc928', .74, .36, 0, .16, .7, .2, .04, 0, 0, .55); b.box('#7a8399', .9, 0, 0, .38, .3, .44, .08);
  }},
  mulai: {x: -.6, z: 11.6, h: Math.PI},
  ajakan: {say: 'Mau menjalankan ekskavator? Tekan tombol besar!', text: 'Main ekskavator!'},
  selesai: {say: 'Hebat! Semua balok sudah di kotak yang warnanya sama.', text: '🎉 Pintar!'},
  pasang(b, alat) {
    return {wadah: WARNA.map(w => alat.kolam(wadah(w), alat.lambert, 1)), balok: WARNA.map(w => alat.kolam(balok(w), alat.lambert, 1)),
      kerucut: alat.kolam(kerucut(), alat.lambert, KERUCUT.length), tanah: alat.kolam(gundukan(), alat.lambert, 1),
      kotak: [], benda: [], kini: null, kendaraan: null, lengan: 0};
  },
  siapkan(acak, alat, bag) {
    bag.kendaraan = alat.kendaraan('ekskavator'); bag.lengan = 0; bag.kotak.length = 0; bag.benda.length = 0; bag.kini = null;
    for (const [x, z] of KERUCUT) bag.kerucut.taruh(bag.kerucut.ambil(), x, 0, z);
    bag.tanah.taruh(bag.tanah.ambil(), -10.2, 0, -5.6);
    const campur = n => {
      const a = [0, 1, 2, 3];
      for (let i = 3; i > 0; i--) { const j = acak(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; }
      return a.slice(0, n);
    };
    const satu = campur(2), dua = campur(3), tiga = campur(3), x = tiga[acak(3)], y = tiga[(tiga.indexOf(x) + 1 + acak(2)) % 3];
    return [
      angkut(1, satu, satu[acak(2)], true),
      angkut(2, dua, dua[acak(3)], true),
      angkut(3, tiga, x, true),
      angkut(3, tiga, y, false)
    ];
  },
  langkah: gerak,
  pesta(dt, t, alat, bag) {
    gerak(dt, alat, bag);
    bag.kendaraan.mesh.lengan.rotation.x = -.3 + Math.sin(t * 6) * .3;
    for (let i = 0; i < bag.kotak.length; i++) if (bag.kotak[i].senang <= 0) bag.kotak[i].senang = .8;
  },
  bereskan(alat, bag) {
    for (let i = 0; i < 4; i++) { bag.wadah[i].kosong(); bag.balok[i].kosong(); }
    bag.kerucut.kosong(); bag.tanah.kosong();
    if (bag.kendaraan) bag.kendaraan.mesh.lengan.rotation.x = 0;
    bag.kotak.length = 0; bag.benda.length = 0; bag.kini = null; bag.kendaraan = null; bag.lengan = 0;
  }
};

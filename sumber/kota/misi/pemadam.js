// Misi Pemadam: datangi api kecil, tahan tombol air. Besar-kecil; api kecil dipadamkan dulu.
// Tidak ada orang atau rumah yang terancam: api hanya di tempat sampah dan api unggun.
import {MeshBasicMaterial} from 'three';
import {Bld} from '../geo.js';

// ── lajur kiri sebagai lintasan tertutup, untuk panah penuntun yang mengikuti jalan ──
const B = 11, JARI = 7.45, LURUS = 2 * B, BUSUR = JARI * Math.PI / 2, SISI = LURUS + BUSUR, KELILING = 4 * SISI;
const PUTAR = [[1, 0], [0, 1], [-1, 0], [0, -1]];
function titikLajur(u, o) {
  u = ((u % KELILING) + KELILING) % KELILING;
  const k = Math.floor(u / SISI) % 4, t = u - k * SISI, [c, s] = PUTAR[k];
  let x, z;
  if (t <= LURUS) { x = t - B; z = -(B + JARI); }
  else { const a = (t - LURUS) / JARI - Math.PI / 2; x = B + Math.cos(a) * JARI; z = -B + Math.sin(a) * JARI; }
  o.x = x * c - z * s; o.z = x * s + z * c;
  return o;
}
function jarakLintas(x, z) {
  // putar balik ke sisi atas (z negatif), lalu hitung jarak sepanjang lintasan
  let k = 0;
  if (Math.abs(x) > Math.abs(z)) k = x > 0 ? 1 : 3; else k = z > 0 ? 2 : 0;
  const [c, s] = PUTAR[k], lx = x * c + z * s, lz = -x * s + z * c;
  if (lx <= B) return k * SISI + Math.max(0, lx + B);
  return k * SISI + LURUS + Math.max(0, Math.min(BUSUR, (Math.atan2(lz + B, lx - B) + Math.PI / 2) * JARI));
}
function tuntun(s, st) {
  const u = jarakLintas(st.x, st.z);
  let d = jarakLintas(s.x, s.z) - u;
  if (d > KELILING / 2) d -= KELILING; else if (d < -KELILING / 2) d += KELILING;
  if (Math.abs(d) <= 10) { s.tunjuk.x = s.x; s.tunjuk.z = s.z; }
  else titikLajur(u + Math.sign(d) * 10, s.tunjuk);
}

// Tempat mobil berhenti di ujung jalan lurus; api ada di seberang tikungan, jadi selalu tampak di depan.
const TIMUR = [-21, -16].map(z => ({sx: 9, sz: -18.45, api: [[21.6, z]]}));
const SELATAN = [21, 16].map(z => ({sx: -9, sz: 18.45, api: [[-21.6, z]]}));
// dua api sekaligus: kiri layar dulu, lalu kanan
const BARAT = {sx: -18.45, sz: -9, api: [[-21.4, -21.6], [-15.6, -21.6]]};

const UKURAN = {kecil: {s: .85, lama: 2.4}, besar: {s: 1.65, lama: 4.4}};
const NAMA = ['tempat sampah', 'api unggun'];

function lidah() {
  const b = new Bld();
  b.cone('#ff5a1f', 0, .5, 0, .34, 1, 7); b.cone('#ff9a1f', .07, .38, .14, .25, .76, 7); b.cone('#ffe34d', -.04, .27, .26, .17, .54, 6);
  b.ball('#ff7a1f', 0, .08, 0, .32, 0, .6);
  return b.geometry();
}
function tong() {
  const b = new Bld();
  b.cyl('#3c8f6a', 0, .55, 0, .72, .6, 1.1, 12); b.torus('#2c6b50', 0, 1.1, 0, .72, .09, Math.PI / 2, 0, Math.PI * 2, 12);
  b.torus('#2c6b50', 0, .45, 0, .66, .06, Math.PI / 2, 0, Math.PI * 2, 12); b.cyl('#24302b', 0, 1.09, 0, .64, .64, .06, 12);
  b.cyl('#4aa67c', 1.05, .12, .55, .66, .66, .14, 12); b.box('#2c6b50', 1.05, .25, .55, .35, .14, .14, .05);
  return b.geometry();
}
function unggun() {
  const b = new Bld();
  for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9; b.ball(i % 2 ? '#9aa3b5' : '#b8c0d0', Math.cos(a) * .95, .14, Math.sin(a) * .95, .24, 0, .75); }
  for (let i = 0; i < 3; i++) b.rbox('#8a5a32', 0, .2 + i * .06, 0, 1.5, .24, .24, .08, 0, i * Math.PI / 3, 0);
  return b.geometry();
}

const api = s => `<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(32 58) scale(${s}) translate(-32 -58)"><path d="M32 4C40 18 52 26 52 40a20 18 0 0 1-40 0C12 30 18 26 20 18c4 4 6 8 6 12 6-6 8-14 6-26Z" fill="#ff5a1f"/><path d="M32 30c6 8 11 12 11 18a11 10 0 0 1-22 0c0-6 5-10 11-18Z" fill="#ffd21f"/></g></svg>`;
const API_SVG = {kecil: api(.6), besar: api(1.1)};

// gambar semua api: nyala bergoyang, mengecil sesuai air yang sudah mengenai
function nyala(dt, alat, bag) {
  const t = alat.waktu();
  for (let i = 0; i < bag.api.length; i++) {
    const f = bag.api[i];
    f.kejut = Math.max(0, f.kejut - dt);
    if (!f.tampil) continue;
    const sisa = f.sisa > 0 ? (.3 + .7 * f.sisa) * f.s * (1 + Math.sin(f.kejut * 18) * f.kejut * .35) : 0;
    for (let j = 0; j < 5; j++) {
      const a = j * 1.2566, r = j ? .34 * f.s : 0, denyut = 1 + Math.sin(t * 9 + i * 2 + j * 2.1) * .16;
      bag.lidah.taruh(i * 5 + j, f.x + Math.cos(a) * r, f.y, f.z + Math.sin(a) * r, t * 1.5 + j, sisa * (j ? .8 : 1.25) * denyut, 0, Math.sin(t * 6 + j) * .1);
    }
    // asap tipis, atau uap sebentar setelah padam
    f.asap -= dt;
    if (f.asap <= 0) {
      if (f.sisa > 0) { f.asap = .5; alat.partikel('#8d94a3', f.x, f.y + f.s * 1.3, f.z, Math.sin(t + i) * .3, 1.3, 0, .2 * f.s, 1.1, -.2); }
      else if (f.uap > 0) { f.uap--; f.asap = .14; alat.partikel('#ffffff', f.x + (Math.random() - .5), f.y, f.z + (Math.random() - .5), 0, 1.4, 0, .28, .9, -.3); }
      else f.asap = 1;
    }
  }
}

// semprotan dari atap mobil, melengkung tepat ke api
function semprot(aktif, dt, alat, bag, f) {
  if (!aktif) return;
  f.kena += dt; f.sisa = Math.max(0, 1 - f.kena / f.perlu); f.kejut = Math.max(f.kejut, .12);
  const st = bag.mobil.st, T = .55, G = 14, x = st.x + Math.sin(st.heading) * .6, z = st.z + Math.cos(st.heading) * .6, y = 3.4;
  const vx = (f.x - x) / T, vy = (f.y + .3 - y + .5 * G * T * T) / T, vz = (f.z - z) / T;
  for (let n = 0; n < 2; n++) {
    const d = n / 120;
    alat.partikel(n ? '#8fd8ff' : '#2f9bff', x + vx * d, y + vy * d, z + vz * d, vx + (Math.random() - .5) * .7, vy + (Math.random() - .5) * .7, vz + (Math.random() - .5) * .7, .2, T, G);
  }
  bag.desis -= dt;
  if (bag.desis <= 0) { bag.desis = .22; alat.nada(240 + Math.random() * 120, .2, 'sawtooth', .025, 160); }
}

// api ronde ini baru muncul saat ronde dimulai, jadi tidak ada api di dekat titik mulai
function muncul(bag, f) { f.tampil = true; bag.wadah[f.jenis].taruh(bag.wadah[f.jenis].ambil(), f.x, 0, f.z, f.putar); }
const antar = (ronde, q, say, text, daftar) => ({ronde, jenis: 'pergi', x: q.sx, z: q.sz, say, text, tunjuk: {x: q.sx, z: q.sz, y: 4.6},
  saatMulai(alat, bag) { for (const f of daftar) muncul(bag, f); },
  langkah(dt, alat, bag) { tuntun(this, bag.mobil.st); },
  bantu: ['Ikuti panah di jalan, ya.', 'Ayo terus. Api ada di depan.', 'Geser ke arah panah kuning. Kita hampir sampai.']});

function padamkan(ronde, q, f, say, text) {
  const besar = f.nama === 'besar';
  return {ronde, jenis: 'tahan', x: q.sx, z: q.sz, r: 6, lama: f.perlu, say, text,
    bantu: ['Tahan tombol air, ya.', 'Tekan tombol besar bergambar air. Jangan dilepas dulu.', 'Taruh jarimu di tombol air, lalu tunggu.'],
    saatMulai() { f.kejut = .6; },
    tiap: (k, aktif, dt, alat, bag) => semprot(aktif, dt, alat, bag, f),
    saatSelesai(alat) { f.sisa = 0; f.uap = 14; alat.nada(520, .3, 'sine', .14, 1040); },
    puji: {say: besar ? 'Padam! Api besar sudah mati.' : 'Padam! Api kecil sudah mati.', text: '💧 Padam!'}, sesudah: 2.4};
}

export const pemadam = {
  id: 'pemadam', bintang: 'kota_2', stiker: 1, ikon: 'pemadam', kendaraan: 'pemadam',
  penanda: {x: 13.2, z: -23.2, bentuk(b) {
    b.box('#e5333f', -.2, 0, 0, 1.2, .7, .7, .12); b.box('#e5333f', .62, .05, 0, .5, .8, .7, .14); b.box('#bfe9ff', .68, .2, 0, .42, .28, .76, .05);
    b.box('#dfe6f2', -.22, .46, 0, 1.2, .1, .36, .03); b.box('#35b4ff', .6, .53, 0, .24, .14, .36, .05);
    for (const x of [-.52, .52]) b.cyl('#2b3346', x, -.38, 0, .2, .2, .8, 10, Math.PI / 2);
  }},
  mulai: {x: -9, z: -18.45, h: Math.PI / 2},
  ajakan: {say: 'Mau jadi petugas pemadam? Tekan tombol besar!', text: 'Main pemadam!'},
  selesai: {say: 'Hebat! Semua api padam. Api dipadamkan petugas pemadam. Kalau lihat api, menjauh, dan panggil orang dewasa.', text: '🚒 Panggil orang dewasa!'},
  pasang(b, alat) {
    const nyalaMat = new MeshBasicMaterial({vertexColors: true});
    return {lidah: alat.kolam(lidah(), nyalaMat, 20), wadah: [alat.kolam(tong(), alat.lambert, 4), alat.kolam(unggun(), alat.lambert, 4)],
      api: [], mobil: null, desis: 0};
  },
  siapkan(acak, alat, bag) {
    const q1 = TIMUR[acak(2)], q2 = SELATAN[acak(2)], q3 = BARAT;
    bag.mobil = alat.kendaraan('pemadam'); bag.desis = 0; bag.api.length = 0;
    const besar1 = acak(2), kiriKecil = acak(2);
    const buat = ([x, z], nama) => {
      const jenis = acak(2), i = bag.api.length;
      for (let j = 0; j < 5; j++) bag.lidah.ambil();
      const f = {x, z, putar: acak(6), tampil: false, y: jenis ? .25 : 1.05, jenis, nama, s: UKURAN[nama].s, perlu: UKURAN[nama].lama, kena: 0, sisa: 1, uap: 0, asap: i * .13, kejut: 0};
      bag.api.push(f);
      return f;
    };
    const a = buat(q1.api[0], besar1 ? 'besar' : 'kecil'), c = buat(q2.api[0], besar1 ? 'kecil' : 'besar');
    const kiri = buat(q3.api[0], kiriKecil ? 'kecil' : 'besar'), kanan = buat(q3.api[1], kiriKecil ? 'besar' : 'kecil');
    const kecil = kiriKecil ? kiri : kanan, besar = kiriKecil ? kanan : kiri;
    const tiba = f => `Api ${f.nama}! Tahan tombol air sampai padam.`;
    nyala(0, alat, bag);
    return [
      antar(1, q1, `Ada api di ${NAMA[a.jenis]}! Memadamkan api itu tugas petugas pemadam. Ayo ke sana, ikuti panah.`, '🚒 Ke api!', [a]),
      padamkan(1, q1, a, tiba(a), `🔥 Api ${a.nama}!`),
      antar(2, q2, `Ada lagi, di ${NAMA[c.jenis]}. Ayo ke sana!`, '🚒 Ayo lagi!', [c]),
      padamkan(2, q2, c, tiba(c), `🔥 Api ${c.nama}!`),
      antar(3, q3, 'Sekarang ada dua api. Ayo ke sana!', '🚒 Dua api!', [kiri, kanan]),
      {ronde: 3, jenis: 'pilih', benar: 'kecil', say: 'Padamkan yang kecil dulu. Yang mana api kecil?', text: 'Mana yang kecil?',
        opsi: [kiri, kanan].map(f => ({n: f.nama, svg: API_SVG[f.nama], label: 'Api ' + f.nama})),
        bantu: ['Kecil itu yang pendek. Coba lihat lagi.', 'Lihat apinya. Cari yang paling kecil.', 'Yang ini, api kecil!'],
        saatSalah: () => { kecil.kejut = 1.2; }, puji: {say: 'Betul! Itu api kecil.', text: '👍 Kecil!'}, sesudah: 1.8},
      padamkan(3, q3, kecil, 'Tahan tombol air. Padamkan api kecil.', '🔥 Api kecil!'),
      padamkan(3, q3, besar, 'Sekarang api besar! Tahan lebih lama.', '🔥 Api besar!')
    ];
  },
  langkah: nyala,
  pesta: (dt, t, alat, bag) => nyala(dt, alat, bag),
  bereskan(alat, bag) { bag.lidah.kosong(); bag.wadah[0].kosong(); bag.wadah[1].kosong(); bag.api.length = 0; bag.mobil = null; }
};

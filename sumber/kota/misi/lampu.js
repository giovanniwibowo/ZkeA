// Misi Lampu: tiga lampu lalu lintas dengan mobil merah (lajur kiri), lalu menyeberang di zebra cross
import {Mesh,MeshBasicMaterial} from 'three';
import {Bld} from '../geo.js';
import {clamp, wrap} from '../inti/util.js';

const PI = Math.PI, TENGOK = {kanan: [-.1, 1.6, 3], kiri: [PI - .1, 2, -3]}, LAJU = 7, PELAN = 3.5, LAMA_MERAH = 4.5, LAMA_KUNING = 2.5;
// garis = koordinat garis henti di sumbu jalan; arah = tanda gerak di sumbu itu; (tx,tz) = tiang di trotoar KIRI pengemudi
const LAMPU = [
  {sb: 'x', garis: 4, arah: 1, lajur: -18.45, h: PI / 2, tx: 4.3, tz: -20.9, awal: 'merah'},
  {sb: 'x', garis: -7.5, arah: -1, lajur: 18.45, h: -PI / 2, tx: -7.8, tz: 20.9, awal: 'hijau'},
  {sb: 'z', garis: 2.5, arah: -1, lajur: -18.45, h: PI, tx: -20.9, tz: 3.9, awal: 'merah'}];
const titik = (L, u) => L.sb === 'x' ? {x: L.garis - L.arah * u, z: L.lajur} : {x: L.lajur, z: L.garis - L.arah * u};
const WARNA = ['merah', 'kuning', 'hijau'], TINGGI = [5.05, 3.9, 2.75]; // merah di atas, hijau di bawah
const ZEBRA = .5; // z tengah zebra cross di jalan sisi x = -17
// dua mobil lain berhenti di sebelum zebra: lajur dekat datang dari KANAN anak, lajur jauh dari kiri
const LAIN = [{x: -18.45, dari: 14, henti: 4.2, h: PI, cat: '#4aa8ff'}, {x: -15.55, dari: -11, henti: -3.6, h: 0, cat: '#ffd23f'}];

// salin bentuk lokal (menghadap +z) ke posisi dan arah tertentu
function tempel(b, lokal, x, z, ry) {
  const s = Math.sin(ry), c = Math.cos(ry), p = lokal.p, n = lokal.n;
  for (let i = 0; i < p.length; i += 3) {
    b.p.push(x + p[i] * c + p[i + 2] * s, p[i + 1], z - p[i] * s + p[i + 2] * c);
    b.n.push(n[i] * c + n[i + 2] * s, n[i + 1], -n[i] * s + n[i + 2] * c);
  }
  for (const v of lokal.c) b.c.push(v);
}
const piring = (b, warna, y, z, r, tebal = .1) => b.cyl(warna, 0, y, z, r, r, tebal, 20, PI / 2);

function tiang() {
  const b = new Bld();
  b.cyl('#5a6580', 0, 1.1, -.1, .16, .2, 2.2, 8);
  b.box('#ffc928', 0, 3.9, -.14, 1.66, 3.72, .34, .12); b.box('#2b3346', 0, 3.9, .02, 1.46, 3.52, .3, .1);
  ['#5c2630', '#5a4a20', '#1f4a30'].forEach((warna, i) => { piring(b, warna, TINGGI[i], .18, .47); b.box('#171d2b', 0, TINGGI[i] + .52, .3, .9, .09, .34, 0); });
  return b;
}
// lampu menyala: warna terang + gambar (tangan = berhenti, tanda seru = bersiap, panah = jalan)
function nyala(jenis) {
  const b = new Bld();
  piring(b, ['#ff2f45', '#ffd000', '#19d463'][jenis], 0, 0, .5);
  b.torus('#fff', 0, 0, .06, .53, .05, 0, 0, PI * 2, 24);
  if (jenis === 0) {
    b.box('#fff', 0, -.13, .09, .42, .3, .04, 0);
    for (let i = 0; i < 4; i++) b.box('#fff', -.165 + i * .11, .14 + (i === 1 || i === 2 ? .04 : 0), .09, .085, .3, .04, 0);
    b.rbox('#fff', -.27, -.08, .09, .09, .26, .04, 0, 0, 0, .7);
  } else if (jenis === 1) {
    b.box('#2b2238', 0, .08, .09, .14, .46, .04, 0); b.box('#2b2238', 0, -.29, .09, .14, .14, .04, 0);
  } else {
    b.box('#fff', 0, -.12, .09, .18, .34, .04, 0);
    b.tri('#fff', [-.32, .03, .11], [.32, .03, .11], [0, .38, .11]);
  }
  return b.geometry();
}
function mobilLain() {
  const b = new Bld();
  b.box('#ffffff', 0, .72, 0, 1.9, .62, 3.2, .28); b.box('#ffffff', 0, 1.3, -.25, 1.7, .66, 1.7, .25);
  b.box('#9fdcff', 0, 1.36, -.25, 1.76, .38, 1.4, .05); b.box('#9fdcff', 0, 1.36, -.25, 1.4, .38, 1.76, .05);
  for (const x of [-.9, .9]) for (const z of [-1.05, 1.05]) b.cyl('#222838', x, .46, z, .46, .46, .36, 12, 0, 0, PI / 2);
  for (const x of [-.58, .58]) b.box('#fff6b0', x, .82, 1.6, .4, .26, .08, 0);
  return b.geometry();
}
// orang dewasa; lengan kirinya (+x lokal) terulur ke tangan anak
function dewasa() {
  const b = new Bld();
  for (const x of [-.18, .18]) b.box('#33415f', x, .48, 0, .28, .96, .3, .08);
  b.box('#12998a', 0, 1.42, 0, .76, .94, .46, .16); b.ball('#e8b48c', 0, 2.2, 0, .34, 1); b.ball('#3a2a22', 0, 2.34, -.05, .34, 1, .8);
  for (const x of [-.13, .13]) b.ball('#2b2238', x, 2.22, .32, .045, 0);
  b.box('#12998a', -.48, 1.38, 0, .18, .8, .22, .07);
  b.rbox('#12998a', .52, 1.4, 0, .18, .72, .22, .07, 0, 0, .55); b.ball('#e8b48c', .73, 1.08, 0, .13, 0);
  return b.geometry();
}

const arah = (balik, label) => `<svg viewBox="0 0 64 64" aria-hidden="true"><path ${balik ? 'transform="matrix(-1 0 0 1 64 0)" ' : ''}d="M6 16h28V4l26 20-26 20V32H6Z" fill="#2457c5"/><text x="32" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#1d3557">${label}</text></svg>`;
const GANDENG = '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2457c5" stroke-width="6" fill="none" stroke-linecap="round"><circle cx="20" cy="12" r="7"/><path d="M20 20v22M20 42l-7 18M20 42l7 18M20 26l16 14"/><circle cx="48" cy="28" r="6"/><path d="M48 35v13M48 48l-5 12M48 48l5 12M48 38l-12 2"/></g></svg>';
const SENDIRI = '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#8b96ad" stroke-width="6" fill="none" stroke-linecap="round"><circle cx="38" cy="10" r="7"/><path d="M36 20L28 38M28 38l14 8-4 14M28 38L14 54M34 24l16 8M34 24l-18 2"/></g><path d="M8 8l48 48" stroke="#e8364f" stroke-width="7" stroke-linecap="round"/></svg>';

function nyalakan(bag, i, fase) {
  const L = LAMPU[i], k = WARNA.indexOf(fase);
  bag.fase[i] = fase;
  for (let j = 0; j < 3; j++) {
    const s = Math.sin(L.h + PI), c = Math.cos(L.h + PI);
    bag.lampu[j].taruh(i, L.tx + s * .27, j === k ? TINGGI[j] : -9, L.tz + c * .27, L.h + PI, j === k ? 1 : 0);
  }
}
function bicara(s, alat, say, text, bantu) {
  s.say = say; s.text = text; s.bantu = bantu;
  alat.ucap(say, text, 3);
}
const BANTU_MERAH = ['Merah, berhenti. Lepas jarimu.', 'Tunggu lampu hijau di bawah.', 'Diam dulu, ya.'];
const BANTU_HIJAU = ['Lampu hijau artinya jalan. Geser jarimu.', 'Ikuti panah. Hijau, ayo jalan.', 'Taruh jari, lalu dorong ke atas.'];

// satu lampu: anak mengemudi mendekat, lampu berganti sesuai posisi dan kesabaran
function langkahLampu(i, mobil) {
  const L = LAMPU[i], G = titik(L, -.2), T = titik(L, i === 1 ? -4.5 : -5), H = titik(L, 3.2);
  // lampu di layar baru berganti setelah tiang sebelumnya terlewati; sampai saat itu tetap hijau
  const P0 = LAMPU[i - 1];
  const layar = (alat, fase) => alat.lampu(P0 && Math.hypot(mobil.st.x - P0.tx, mobil.st.z - P0.tz) < 7 ? 'hijau' : fase);
  const ganti = (alat, bag, fase) => { nyalakan(bag, i, fase); layar(alat, fase); };
  return {ronde: i ? 2 : 1, jenis: 'patuh', garis: {x: G.x, z: G.z, r: 5}, henti: H, x: T.x, z: T.z, tunjuk: {x: L.tx, z: L.tz, y: 7.2},
    boleh: (alat, bag) => bag.boleh,
    saatMulai(alat, bag) { bag.boleh = false; bag.t = 0; bag.puji = false; ganti(alat, bag, L.awal); mobil.par.laju = LAJU; },
    langkah(dt, alat, bag) {
      const st = mobil.st, u = (L.garis - st[L.sb]) * L.arah, fase = bag.fase[i];
      layar(alat, fase);
      if (bag.boleh) return;
      const sunyi = !alat.bicara();
      if (fase === 'hijau') {
        // lampu kedua: hijau berubah kuning saat mobil mendekat
        if (u < 13 && (sunyi || u < 7) && Math.abs(st[L.sb === 'x' ? 'z' : 'x'] - L.lajur) < 3) {
          ganti(alat, bag, 'kuning'); bag.t = 0; mobil.par.laju = PELAN;
          bicara(this, alat, 'Lampu kuning! Pelan-pelan.', '🟡 Pelan!', BANTU_MERAH);
        }
      } else if (fase === 'kuning') {
        bag.t += dt;
        if (bag.t >= LAMA_KUNING && sunyi) { ganti(alat, bag, 'merah'); bag.t = 0; bicara(this, alat, 'Lampu merah. Berhenti.', '✋ Berhenti!', BANTU_MERAH); }
      } else if (u < 8 && Math.abs(st.speed) < 1) {
        // pujian berhenti hanya setelah jari dilepas
        if (!bag.puji && sunyi && alat.dorong() < .1) { bag.puji = true; bicara(this, alat, 'Bagus, kamu berhenti. Tunggu hijau.', '✋ Tunggu', BANTU_MERAH); }
        bag.t += dt;
        if (bag.t >= LAMA_MERAH && !alat.bicara()) {
          ganti(alat, bag, 'hijau'); bag.boleh = true; mobil.par.laju = LAJU;
          bicara(this, alat, 'Lampu hijau! Ayo jalan.', '⬆️ Jalan!', BANTU_HIJAU);
          alat.nada(660, .15, 'triangle', .14, 990);
        }
      }
    },
    ...[
      {say: 'Lampu merah, berhenti. Maju sampai garis putih.', text: '🚦 Lihat lampu!', bantu: BANTU_MERAH},
      {say: 'Lampu hijau. Ayo jalan.', text: '🚦 Lihat lampu!', bantu: BANTU_HIJAU},
      {say: 'Satu lampu lagi. Merah berhenti, hijau jalan.', text: '🚦 Satu lagi!', bantu: BANTU_MERAH}][i],
    puji: {say: ['Hebat! Merah berhenti, hijau jalan.', 'Pintar! Kuning bersiap, merah berhenti.', 'Kamu pengemudi yang sabar!'][i], text: '👍 Hebat!'}, sesudah: 2};
}

function pagar(bag, pagarAktif, gerbang) {
  for (const k of bag.pagar) k.mati = !pagarAktif;
  bag.gerbang.mati = !gerbang;
}
function pendamping(alat, bag) {
  if (!bag.gandeng) return;
  const p = alat.posisi();
  let x = p.x - Math.cos(p.h) * .85, z = p.z + Math.sin(p.h) * .85;
  // bila sisi itu menghadap kamera, orang dewasa digeser menjauh supaya anak tetap terlihat
  const k = alat.arahKamera(), fx = Math.sin(k), fz = Math.cos(k), dekat = -((x - p.x) * fx + (z - p.z) * fz);
  if (dekat > 0) { x += fx * dekat * 2.2; z += fz * dekat * 2.2; }
  bag.dewasa.taruh(0, x, 0, z, p.h);
}
// mobil lain: merayap saat anak menengok, lalu melambat dan berhenti
function lain(dt, bag) {
  if (!bag.jalan) return;
  for (let i = 0; i < 2; i++) {
    const m = LAIN[i], sisa = m.henti - bag.z[i], d = Math.abs(sisa);
    if (d > 0) {
      const maju = Math.min(d, (bag.jalan === 1 ? (d > 5 ? .6 : 0) : Math.min(5, d * 1.3 + .4)) * dt);
      bag.z[i] += Math.sign(sisa) * maju;
      bag.mobil.taruh(i, m.x, 0, bag.z[i], m.h);
    }
  }
}
function turunkanDiTrotoar(alat, bag) {
  bag.tahap = 'kaki';
  // naik dulu di tempat baru supaya kamera menghadap ke seberang jalan, lalu turun
  alat.naik('mobil', {x: -22.8, z: ZEBRA, h: PI / 2});
  alat.turun(-22.8, ZEBRA, PI / 2);
  pagar(bag, true, true);
  // '' = tidak ada lensa menyala
  nyalakan(bag, 2, '');
  bag.tiang3.visible = false;
  bag.dewasa.ambil(); bag.dewasa.taruh(0, -22.4, 0, ZEBRA + 1.2, PI / 2);
}

export const lampu = {
  id: 'lampu', bintang: 'kota_4', stiker: 3, ikon: 'lampu', kendaraan: 'mobil',
  par: {jalur: 1.45, laju: LAJU},
  penanda: {x: -12.6, z: 6, bentuk(b) {
    b.box('#2b3346', 0, .1, 0, .7, 1.5, .5, .12);
    ['#ff2f45', '#ffd000', '#19d463'].forEach((w, i) => { for (const z of [-.25, .25]) b.ball(w, 0, .56 - i * .46, z, .2, 1); });
  }},
  mulai: {x: -10, z: -18.45, h: PI / 2},
  ajakan: {say: 'Mau belajar lampu lalu lintas? Tekan tombol besar!', text: 'Main lampu!'},
  selesai: {say: 'Hebat! Merah berhenti, hijau jalan. Kalau menyeberang, selalu pegang tangan orang dewasa.', text: '🎉 Anak hebat!'},
  pasang(_, alat) {
    // tiang, garis henti, dan zebra hanya milik misi ini: mesh sendiri yang disembunyikan di luar misi
    const b = new Bld(), tg = tiang();
    // tiang ketiga berdiri di trotoar tempat menengok: mesh sendiri, disingkirkan saat jalan kaki
    const b3 = new Bld();
    for (const L of LAMPU) {
      tempel(L === LAMPU[2] ? b3 : b, tg, L.tx, L.tz, L.h + PI);
      // garis henti hanya melintang di lajur yang menuju lampu (kiri)
      const tengah = Math.sign(L.lajur) * 18.38;
      if (L.sb === 'x') b.box('#fff', L.garis, .053, tengah, .45, .014, 2.65, 0); else b.box('#fff', tengah, .053, L.garis, 2.65, .014, .45, 0);
    }
    // zebra cross: garis sejajar arah mobil, berjajar melintasi jalan
    for (let i = -2; i <= 2; i++) b.box('#fff', -17 + i * 1.12, .056, ZEBRA, .62, .014, 3.4, 0);
    b.box('#fff', -15.62, .053, -1.8, 2.65, .014, .35, 0);
    // pagar tak terlihat, hanya aktif saat bagian jalan kaki
    const kotak = (x0, x1, z0, z1) => { const k = {x0, x1, z0, z1, y0: 0, y1: 3, cam: false, mati: true}; alat.padat.push(k); return k; };
    const terang = new MeshBasicMaterial({vertexColors: true});
    const jalanan = alat.tambah(new Mesh(b.geometry(), alat.lambert));
    jalanan.visible = false;
    const tiang3 = alat.tambah(new Mesh(b3.geometry(), alat.lambert));
    tiang3.visible = false;
    const bag = {
      jalanan, tiang3,
      pagar: [kotak(-23.8, -11.2, ZEBRA + 1.5, ZEBRA + 1.9), kotak(-23.8, -11.2, ZEBRA - 1.9, ZEBRA - 1.5), kotak(-24, -23.6, -1.4, 2.4), kotak(-11.6, -11.2, -1.4, 2.4)],
      gerbang: kotak(-20.3, -19.9, -1.4, 2.4),
      lampu: [0, 1, 2].map(j => alat.kolam(nyala(j), terang, 3)),
      mobil: alat.kolam(mobilLain(), alat.lambert, 2),
      dewasa: alat.kolam(dewasa(), alat.lambert, 1),
      fase: ['', '', ''], z: [0, 0], jalan: 0, tahap: '', gandeng: false, boleh: false, t: 0, puji: false
    };
    for (let i = 0; i < 2; i++) bag.mobil.warna(i, LAIN[i].cat);
    return bag;
  },
  siapkan(acak, alat, bag) {
    const mobil = alat.kendaraan('mobil');
    Object.assign(bag, {st: mobil.st, tahap: 'mobil', jalan: 0, gandeng: false, boleh: false, t: 0});
    bag.jalanan.visible = bag.tiang3.visible = true;
    for (let i = 0; i < 3; i++) { for (const k of bag.lampu) k.ambil(); }
    LAMPU.forEach((L, i) => nyalakan(bag, i, L.awal));
    const tengok = (ke, say, bantu, puji) => ({ronde: 3, jenis: 'pilih', benar: ke, say, text: ke === 'kanan' ? '👉 Kanan?' : '👈 Kiri?',
      opsi: [{n: 'kiri', label: 'Kiri', svg: arah(true, 'KIRI')}, {n: 'kanan', label: 'Kanan', svg: arah(false, 'KANAN')}],
      bantu: [bantu, `${ke === 'kanan' ? 'Kanan' : 'Kiri'} itu panah yang ke ${ke}.`, `Ketuk yang ini, ${ke}.`], puji: {say: puji, text: '👀 Lihat!'}, sesudah: 3.2,
      saatMulai: alat => alat.lihat(PI / 2), saatSelesai: alat => alat.lihat(...TENGOK[ke])});
    const pegang = [{n: 'pegang', label: 'Pegang tangan', svg: GANDENG}, {n: 'lari', label: 'Lari sendiri', svg: SENDIRI}];
    if (acak(2)) pegang.reverse();
    return [
      langkahLampu(0, mobil), langkahLampu(1, mobil), langkahLampu(2, mobil),
      {ronde: 3, jenis: 'tunggu', t: 2.8, say: 'Sekarang kita mau menyeberang. Kita jalan kaki, ya.', text: '🚶 Jalan kaki'},
      {ronde: 3, jenis: 'pergi', x: -20.9, z: ZEBRA, r: .7, say: 'Ayo ke tepi zebra cross. Lalu berhenti.', text: '🦓 Ke zebra!', saatMulai: turunkanDiTrotoar},
      {ronde: 3, jenis: 'pilih', benar: 'pegang', opsi: pegang, say: 'Berhenti di tepi jalan. Menyeberang itu bagaimana?', text: 'Bagaimana?',
        bantu: ['Jangan lari sendiri. Cari tangan orang dewasa.', 'Pilih gambar anak yang bergandengan.', 'Yang ini, pegang tangan.'],
        saatSelesai: () => { bag.gandeng = true; }, puji: {say: 'Betul! Selalu pegang tangan orang dewasa saat menyeberang.', text: '🤝 Gandeng!'}, sesudah: 3},
      {...tengok('kanan', 'Tengok kanan dulu. Ketuk panah kanan.', 'Mobil terdekat datang dari kanan. Tengok kanan.', 'Di kanan ada mobil.'),
        saatMulai: a => { a.lihat(PI / 2); bag.jalan = 1; for (let i = 0; i < 2; i++) { bag.mobil.ambil(); bag.z[i] = LAIN[i].dari; bag.mobil.taruh(i, LAIN[i].x, 0, bag.z[i], LAIN[i].h); } }},
      tengok('kiri', 'Sekarang tengok kiri.', 'Lihat juga sebelah kiri.', 'Di kiri juga ada mobil.'),
      tengok('kanan', 'Tengok kanan sekali lagi.', 'Sekali lagi ke kanan.', 'Sudah tengok kanan dan kiri.'),
      {ronde: 3, jenis: 'tunggu', say: 'Tunggu sampai semua mobil berhenti. Diam dulu, ya.', text: '✋ Tunggu',
        saatMulai: a => { a.lihat(PI / 2); bag.jalan = 2; bag.t = 0; }, langkah: dt => { bag.t += dt; },
        sampai: () => bag.t > 2 && bag.z[0] === LAIN[0].henti && bag.z[1] === LAIN[1].henti,
        puji: {say: 'Mobilnya sudah berhenti. Kamu hebat, mau menunggu!', text: '👍 Sabar!'}, sesudah: 2.4},
      {ronde: 3, jenis: 'pergi', x: -13.2, z: ZEBRA, r: 1, rem: false, say: 'Ayo menyeberang di zebra cross. Jalan saja, jangan lari.', text: '🚶 Menyeberang!',
        bantu: ['Geser jarimu ke atas, pelan-pelan.', 'Ikuti panah sampai seberang.', 'Terus jalan lurus ke depan.'], saatMulai: () => { bag.gerbang.mati = true; }},
      {ronde: 3, jenis: 'tunggu', t: 1.5, say: 'Sudah sampai di seberang dengan selamat!', text: '🎉 Selamat!'}
    ];
  },
  langkah(dt, alat, bag) {
    if (bag.tahap === 'kaki') { lain(dt, bag); pendamping(alat, bag); return; }
    // jaga mobil tetap di lajur KIRI dan searah, supaya anak tidak tersesat atau melawan arus
    const st = bag.st;
    const dx = st.x - clamp(st.x, -11, 11), dz = st.z - clamp(st.z, -11, 11), d = Math.hypot(dx, dz);
    let nx = 0, nz = 0, off;
    if (d > .001) { nx = dx / d; nz = dz / d; off = d - 6; }
    else if (Math.abs(st.x) > Math.abs(st.z)) { nx = Math.sign(st.x); off = Math.abs(st.x) - 17; }
    else { nz = Math.sign(st.z); off = Math.abs(st.z) - 17; }
    const geser = (clamp(off, .8, 2.2) - off) * Math.min(1, 8 * dt);
    st.x += nx * geser; st.z += nz * geser;
    const beda = wrap(Math.atan2(-nz, nx) - st.heading);
    st.heading = wrap(st.heading + (Math.abs(beda) > .35 ? beda - Math.sign(beda) * .35 : beda * Math.min(1, 2 * dt)));
  },
  pesta: (dt, t, alat, bag) => pendamping(alat, bag),
  bereskan(alat, bag) {
    for (const k of bag.lampu) k.kosong();
    bag.mobil.kosong(); bag.dewasa.kosong();
    bag.jalanan.visible = bag.tiang3.visible = false;
    pagar(bag, false, false);
    Object.assign(bag, {tahap: '', jalan: 0, gandeng: false, boleh: false});
  }
};

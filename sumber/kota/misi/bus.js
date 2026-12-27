// Misi Bus: jemput hewan di halte, hitung 1-5, antar sampai tujuan
import {Bld} from '../geo.js';
import {WORDS} from '../inti/util.js';
import {KURSI,LANTAI} from '../kota/kendaraan3d.js';

// berhenti = titik bus di lajur kiri; tunggu = barisan penumpang di trotoar; h = arah hadap ke jalan
const HALTE = [
  {x: 10, z: -18.45, tx: 10, tz: -20.6, dx: 1.15, dz: 0, h: 0, atap: '#ff7aa8'},
  {x: 18.45, z: -6, tx: 20.7, tz: -6, dx: 0, dz: 1.15, h: -Math.PI / 2, atap: '#35b4ff'},
  {x: 3, z: 18.45, tx: 3, tz: 20.7, dx: 1.15, dz: 0, h: Math.PI, atap: '#7ed957'}];

function hewan(jenis) {
  const b = new Bld();
  const [bulu, muka, telinga] = [['#ff9f43', '#fff1dc', '#ff6b6b'], ['#f4f4ff', '#ffffff', '#ff9ec4'], ['#a9683c', '#e8c39a', '#7a4524']][jenis];
  b.box(bulu, 0, .34, 0, .66, .6, .5, .2); b.box(muka, 0, .3, .24, .36, .34, .06, .1);
  b.box(bulu, 0, .94, 0, .8, .66, .62, .26); b.box(muka, 0, .82, .3, .44, .28, .1, .1);
  for (const s of [-1, 1]) {
    b.ball('#2b2238', s * .18, 1.02, .32, .075, 1); b.ball('#fff', s * .18 + .025, 1.05, .39, .025, 0);
    b.box(bulu, s * .42, .46, .04, .18, .34, .22, .08); b.box(bulu, s * .2, .06, .08, .24, .14, .36, .06);
    if (jenis === 0) { b.cone(bulu, s * .26, 1.38, 0, .17, .34, 4); b.cone(telinga, s * .26, 1.34, .07, .09, .2, 4); }
    else if (jenis === 1) { b.box(bulu, s * .2, 1.55, -.02, .2, .68, .16, .08); b.box(telinga, s * .2, 1.55, .08, .09, .48, .03, 0); }
    else { b.ball(bulu, s * .31, 1.3, 0, .18, 1); b.ball(telinga, s * .31, 1.3, .12, .09, 0); }
  }
  b.ball(jenis === 2 ? '#4a2a1a' : '#e8607a', 0, .88, .37, .07, 0);
  return b.geometry();
}

// halte: atap warna-warni, dua tiang, bangku, dan tanda bus (tanpa kotak padat)
function halte(b, q) {
  const s = Math.sin(q.h), c = Math.cos(q.h), bx = q.tx - s * .9, bz = q.tz - c * .9;
  const bagian = (warna, lx, y, lz, w, h, d, ch = .05) => b.box(warna, bx + lx * c + lz * s, y, bz - lx * s + lz * c, w, h, d, ch, q.h);
  for (const lx of [-1.9, 1.9]) bagian('#5a6580', lx, 1.3, -.1, .14, 2.6, .14, 0);
  bagian(q.atap, 0, 2.7, .15, 4.4, .24, 1.3, .1); bagian('#fff', 0, 2.54, .78, 4.4, .14, .08, 0);
  bagian('#d9a15b', 0, .55, -.05, 2.8, .14, .5); for (const lx of [-1.2, 1.2]) bagian('#8a5a32', lx, .28, -.05, .12, .5, .4, 0);
  bagian('#5a6580', 2.55, 1, .5, .1, 2, .1, 0); bagian('#2457c5', 2.55, 2.2, .5, .7, .7, .12, .14); bagian('#ffc928', 2.55, 2.2, .58, .46, .26, .06, .04);
  b.box(q.atap, q.x, .052, q.z, q.dx ? 3.6 : 1.6, .012, q.dx ? 1.6 : 3.6, 0);
}

const lengkung = (a, b, k) => a + (b - a) * k;
// gerak penumpang: menunggu, melompat naik/turun, ikut bus, melambai
function gerak(dt, alat, bag) {
  const t = alat.waktu(), bus = alat.kendaraan('bus').st, s = Math.sin(bus.heading), c = Math.cos(bus.heading);
  bag.ulang -= dt;
  for (let n = 0; n < bag.list.length; n++) {
    const h = bag.list[n], q = HALTE[h.halte];
    let x = h.x, y = 0, z = h.z, ry = q.h, rz = 0;
    if (h.st === 'tunggu') y = Math.abs(Math.sin(t * 3 + n * 1.7)) * .14;
    else if (h.st === 'lambai') { y = Math.abs(Math.sin(t * 5 + n)) * .3; rz = Math.sin(t * 8 + n * 2) * .22; }
    else {
      const [lx, lz] = KURSI[h.kursi], sx = bus.x + lx * c + lz * s, sz = bus.z - lx * s + lz * c, sy = LANTAI + .2;
      if (h.st === 'duduk') {
        // bergantian melompat kecil saat anak diminta menghitung lagi
        const giliran = bag.ulang > 0 && Math.floor((2.4 - bag.ulang) / .48) === h.urut;
        x = sx; z = sz; y = sy + (giliran ? .5 : Math.abs(Math.sin(t * 2.4 + n)) * .04); ry = bus.heading;
      } else {
        h.k = Math.min(1, h.k + dt / .8);
        const naik = h.st === 'naik', k = naik ? h.k : 1 - h.k;
        x = lengkung(h.x, sx, k); z = lengkung(h.z, sz, k); y = lengkung(0, sy, k) + Math.sin(k * Math.PI) * 1.5; ry = naik ? bus.heading : q.h;
        if (h.k >= 1) h.st = naik ? 'duduk' : 'lambai';
      }
    }
    bag.kolam[h.jenis].taruh(h.i, x, y, z, ry, 1.05, 0, rz);
  }
}
function datang(bag, halteKe, jumlah) {
  const q = HALTE[halteKe];
  for (let n = 0; n < jumlah; n++) {
    const jenis = (bag.list.length + bag.geser) % 3, k = (n - (jumlah - 1) / 2);
    bag.list.push({jenis, i: bag.kolam[jenis].ambil(), halte: halteKe, x: q.tx + q.dx * k - Math.sin(q.h) * (n % 2) * .8, z: q.tz + q.dz * k - Math.cos(q.h) * (n % 2) * .8, st: 'tunggu', k: 0, kursi: bag.list.length, urut: bag.list.length});
  }
}
const naik = (alat, bag, dari) => i => { const h = bag.list[dari + i]; h.st = 'naik'; h.k = 0; alat.nada(420, .25, 'sine', .12, 900); };

export const bus = {
  id: 'bus', bintang: 'kota_1', stiker: 0, ikon: 'bus', kendaraan: 'bus',
  penanda: {x: -13, z: -23.2, bentuk(b) {
    b.box('#ffc928', 0, .05, 0, 1.7, .78, .7, .14); b.box('#e8364f', 0, -.12, 0, 1.74, .1, .74, 0);
    for (const x of [-.55, 0, .55]) b.box('#bfe9ff', x, .2, 0, .4, .3, .76, .05);
    for (const x of [-.52, .52]) b.cyl('#2b3346', x, -.36, 0, .2, .2, .8, 10, Math.PI / 2);
  }},
  mulai: {x: -8, z: -18.45, h: Math.PI / 2},
  ajakan: {say: 'Mau jadi sopir bus? Tekan tombol besar!', text: 'Main bus!'},
  selesai: {say: 'Hebat! Semua penumpang sampai dengan selamat. Kamu sopir yang baik!', text: '🎉 Sopir hebat!'},
  pasang(b, alat) {
    for (const q of HALTE) halte(b, q);
    return {kolam: [0, 1, 2].map(j => alat.kolam(hewan(j), alat.lambert, 5)), list: [], geser: 0, ulang: 0};
  },
  siapkan(acak, alat, bag) {
    const a = 1 + acak(3), c = 1 + acak(Math.min(2, 5 - a)), semua = a + c;
    bag.list.length = 0; bag.geser = acak(3); bag.ulang = 0;
    const tanya = (ronde, n) => ({ronde, jenis: 'pilih', opsi: alat.angkaDekat(n, 3), benar: n, say: 'Ada berapa penumpang di bus?', text: 'Ada berapa?',
      bantu: ['Coba hitung lagi, ya. Lihat hewan yang melompat.', 'Kita hitung pelan-pelan. Titik di balon sama banyaknya.', `Yang ini, ${WORDS[n - 1].toLowerCase()}!`],
      saatSalah: () => { bag.ulang = 2.4; }, puji: {say: `Betul! Ada ${WORDS[n - 1].toLowerCase()} penumpang.`, text: `👍 ${n}!`}, sesudah: 2.4});
    return [
      {ronde: 1, jenis: 'pergi', x: HALTE[0].x, z: HALTE[0].z, say: 'Ayo jemput penumpang di halte! Ikuti panah.', text: '🚌 Ke halte!', saatMulai: () => datang(bag, 0, a)},
      {ronde: 1, jenis: 'hitung', n: a, say: 'Penumpang naik. Ayo kita hitung!', text: 'Ayo hitung!', awal: 2.2, tiap: naik(alat, bag, 0)},
      tanya(1, a),
      {ronde: 2, jenis: 'pergi', x: HALTE[1].x, z: HALTE[1].z, say: 'Masih ada teman di halte berikutnya. Ayo ke sana!', text: '🚌 Halte lagi!', saatMulai: () => datang(bag, 1, c)},
      {ronde: 2, jenis: 'hitung', n: c, dari: a, say: 'Naik lagi. Lanjut hitung!', text: 'Lanjut hitung!', awal: 2, tiap: naik(alat, bag, a)},
      tanya(2, semua),
      {ronde: 3, jenis: 'pergi', x: HALTE[2].x, z: HALTE[2].z, say: 'Sekarang antar semuanya ke halte terakhir.', text: '🚌 Antar pulang!'},
      {ronde: 3, jenis: 'hitung', n: semua, say: 'Sudah sampai! Semua turun. Hitung lagi, yuk!', text: 'Turun satu-satu!', awal: 2.4, jeda: 1,
        tiap: i => { const h = bag.list[semua - 1 - i]; h.halte = 2; h.x = HALTE[2].tx + (i - (semua - 1) / 2) * 1.15; h.z = HALTE[2].tz; h.st = 'turun'; h.k = 0; alat.nada(900, .25, 'sine', .12, 420); }},
      {ronde: 3, jenis: 'tunggu', t: 2.6, say: 'Dadah! Mereka melambai. Terima kasih, Pak Sopir!', text: '👋 Dadah!'}
    ];
  },
  langkah: gerak,
  pesta: (dt, t, alat, bag) => gerak(dt, alat, bag),
  bereskan(alat, bag) { for (const k of bag.kolam) k.kosong(); bag.list.length = 0; }
};

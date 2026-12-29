// Misi "Panas atau Dingin?": tolong robot kecil dengan alat yang cocok. Kepanasan di sisi siang -> payung cermin;
// kedinginan di sisi malam -> selimut; (tingkat lanjut) takut gelap di kawah berbayang -> lampu.
// Belajar mengamati ciri lalu memilih sesuai kebutuhan. Tiga ronde; satu robot per ronde, dua di tingkat lanjut.
// Paling banyak satu salah per ronde. Bantuan bertahap menjamin selesai; diselesaikan dengan bantuan = 2 bintang.
import {R,S,P,PI,say,tone,big} from 'kota-inti';
import {progres,catatMain,stikerPlanet,ucapan,tungguSuara} from '../bersama.js';

export const POS = {x: 0, z: -10};
export const ALAT = [
  {id: 'payung', x: 3.6, z: -9, nama: 'Payung cermin.'},
  {id: 'selimut', x: -3.6, z: -9, nama: 'Selimut hangat.'},
  {id: 'lampu', x: 0, z: -13.5, nama: 'Lampu terang.'}
];
// tempat robot: cukup dekat pos alat supaya terlihat dari sana, dan jalurnya kosong (diantar tidak tersangkut)
export const TEMPAT = {
  panas: [[7, -17], [5.5, -23], [11, -12]],
  dingin: [[-7, -17], [-5.5, -23], [-11, -12]],
  gelap: [[8, -29], [13.5, -20]]
};
export const PERLU = {panas: 'payung', dingin: 'selimut', gelap: 'lampu'};
const TEKS = {
  panas: {perintah: 'Ada robot kepanasan di sisi siang! Ambilkan alat yang cocok.', balon: '🥵 Kepanasan', keluh: 'Aduh, panas! Aku berkeringat.',
    ciri: 'Robot itu merah dan berkeringat. Ia perlu berteduh.', tunjuk: 'Ambil payung cermin, ya.', puji: 'Sejuk! Payung memantulkan sinar Matahari.', fakta: 'Siang di Merkurius sangat panas.'},
  dingin: {perintah: 'Ada robot kedinginan di sisi malam! Ambilkan alat yang cocok.', balon: '🥶 Kedinginan', keluh: 'Brr, dingin! Aku menggigil.',
    ciri: 'Robot itu biru dan menggigil. Ia perlu kehangatan.', tunjuk: 'Ambil selimut hangat, ya.', puji: 'Hangat! Terima kasih selimutnya.', fakta: 'Malam di Merkurius sangat dingin.'},
  gelap: {perintah: 'Ada robot takut gelap di kawah! Ambilkan alat yang cocok.', balon: '🌑 Takut gelap', keluh: 'Gelap sekali! Aku takut.',
    ciri: 'Di kawah itu gelap. Ia perlu cahaya.', tunjuk: 'Ambil lampu, ya.', puji: 'Terang! Robot tidak takut lagi.', fakta: ''}
};

// kendali (dari zona): {bawa(id|''), tolong(robot), sorot(id|''), jalan(x,z,dt), siapkan(daftar), bersih()}
export function buatMisiSuhu(kendali) {
  const st = {aktif: false, robot: null, s: null, bawa: '', t: 0, bantu: 0, salah: false, dibantu: false, diam: 0, lewati: '', tSalah: 0, tanya: false, keluh: 0, antar: false, pernahBantu: false, dengar: 0, sudah: 0, perintah: ''};
  const suara = ucapan();
  let ulang = null, daftar = [];
  const bicara = (teks, pendek) => suara.ucap(teks, pendek, 2);
  const celetuk = (teks, pendek) => { if (!suara.sibuk()) { S.sayT = 0; S.queue = null; say(teks, pendek, 2); } };

  function letakkan() { st.bawa = ''; kendali.bawa(''); }
  function ambil(a) {
    st.bawa = a.id; kendali.bawa(a.id); st.tanya = false;
    tone(520, .2, 'sine', .14, 900);
    celetuk(a.nama, '🤲 ' + a.nama.replace('.', ''));
    if (a.id === PERLU[st.robot.jenis]) {
      // waktu bantuan diulang sekali saja per robot, supaya bolak-balik menukar alat tidak menunda bantuan selamanya
      if (!st.tepat && st.bantu < 2) st.t = 0;
      st.tepat = true; kendali.sorot('');
    }
  }
  function berhasil() {
    const q = st.robot, T = TEKS[q.jenis];
    q.selesai = true; kendali.tolong(q); letakkan(); kendali.sorot('');
    R.hooks.sound('correct'); big('👍');
    // pujian ditunggu sampai selesai (suara HP bisa lebih lambat dari perkiraan mesin misi), baru perintah berikutnya
    st.perintah = T.puji + (T.fakta ? ' ' + T.fakta : '');
    S.hintSay = st.perintah; bicara(st.perintah, '👍 Tertolong!');
    st.s.tunjuk = null; st.s.beres = true; st.sudah = 0;
  }
  function keliru() {
    const q = st.robot, a = ALAT.find(k => k.id === st.bawa), teks = TEKS[q.jenis].keluh + ' ' + a.nama.replace('.', '') + ' belum cocok.';
    letakkan(); st.lewati = a.id; st.tSalah = 0;
    suara.henti(); S.sayT = 0; S.queue = null;
    R.hooks.sound('wrong');
    // paling banyak satu salah per ronde, supaya mencoba-coba tidak lebih rugi daripada diam
    if (!st.salah) { st.salah = true; st.s.bantu.fill({say: teks, text: '🤔 Belum cocok'}); R.zona.alat.salah(); suara.tahan(teks); }
    else bicara(teks, '🤔 Belum cocok');
  }

  const misi = {
    id: 'suhu', ikon: 'mrk_suhu', kendaraan: null,
    penanda: {x: 0, z: -3, bentuk(b) { b.ball('#ffd21f', -.45, .1, 0, .42, 1); b.ball('#8fd8ff', .48, .1, 0, .42, 0); }},
    mulai: {x: 0, z: -4.5, h: PI},
    ajakan: {say: 'Ada robot minta tolong. Tekan tombol besar!', text: 'Tolong robot!'},
    selesai: {say: 'Hebat! Semua robot tertolong. Di Merkurius, siang panas sekali dan malam dingin sekali.', text: '🤖 Semua tertolong!'},
    st,
    pasang() { return {}; },
    siapkan(acak) {
      if (!ulang) {
        ulang = () => { if (st.aktif && S.dalamMisi) suara.tahan(S.hintSay); };
        R.ui.say.addEventListener('click', ulang);
      }
      const lanjut = progres().main.merkurius > 0, per = lanjut ? 2 : 1;
      let urut;
      if (lanjut) {
        urut = ['panas', 'dingin', 'gelap', 'panas', 'dingin', 'gelap'];
        for (let i = 5; i > 0; i--) { const j = acak(i + 1), t = urut[i]; urut[i] = urut[j]; urut[j] = t; }
      } else {
        urut = ['panas', 'dingin'];
        if (acak(2)) urut.reverse();
        urut.push(acak(2) ? 'panas' : 'dingin');
      }
      const sisa = {panas: TEMPAT.panas.slice(), dingin: TEMPAT.dingin.slice(), gelap: TEMPAT.gelap.slice()};
      daftar = urut.map(jenis => {
        const [x, z] = sisa[jenis].splice(acak(sisa[jenis].length), 1)[0];
        // y: tinggi panah petunjuk, di atas lambang robot
        return {jenis, x, z, y: 5.9, selesai: false};
      });
      kendali.siapkan(daftar, lanjut);
      Object.assign(st, {aktif: true, robot: null, s: null, bawa: '', dibantu: false, pernahBantu: false, antar: false});
      return daftar.map((q, i) => {
        const T = TEKS[q.jenis];
        return {
          ronde: 1 + Math.floor(i / per), jenis: 'tunggu', diam: false, say: '', text: T.balon, bantu: ['', '', ''], sesudah: .6,
          tunjuk: null, beres: false, // anak yang mengetuk balon terus-menerus tidak boleh menahan misi: paling lama 12 detik
          sampai() { return this.beres && (st.sudah > 12 || !suara.sibuk()); },
          saatMulai() {
            const baru = i % per === 0;
            Object.assign(st, {robot: q, s: this, bantu: 0, tepat: false, antar: false, lewati: '', tSalah: 0, tanya: false, keluh: 0,
              // sesudah dibantu dan stik tetap dibiarkan, bantuan berikutnya datang lebih cepat
              t: st.pernahBantu ? 10 : 0, dengar: 20, perintah: T.perintah});
            if (baru) st.salah = false;
            letakkan(); kendali.sorot('');
            bicara(T.perintah, T.balon);
          },
          saatSelesai() { st.robot = null; st.s = null; kendali.sorot(''); }
        };
      });
    },
    // diselesaikan dengan bantuan: 2 bintang; sendiri tanpa salah: 3. Salah mencoba tidak pernah di bawah diam.
    rekor(bintang) { catatMain('merkurius', bintang === 3 && !st.dibantu ? 3 : 2, st.dibantu); stikerPlanet(); },
    bereskan() {
      st.aktif = false; st.robot = null; st.s = null; suara.henti(); letakkan(); kendali.sorot(''); kendali.bersih();
    },
    pesta() {},

    // ── dipanggil zona tiap langkah (bukan "langkah": mesin misi memakai nama itu) ──
    pantau(dt, mag) {
      const bising = suara.sibuk(dt);
      if (!S.dalamMisi || !st.aktif) return;
      // suara HP lambat: mesin misi ikut menunggu, supaya pujian dan perintah tidak terpotong
      tungguSuara(dt);
      if (st.s) { S.hintSay = st.perintah; S.hintSiapa = 'moko'; }
      const s = st.s, q = st.robot;
      if (!s) return;
      if (s.beres) { st.sudah += dt; return; }
      if (mag > .2 && !st.antar) st.pernahBantu = false;
      // waktu bantuan baru berjalan sesudah perintah selesai diucapkan (paling lama ditunggu 20 detik)
      st.dengar = bising ? st.dengar - dt : 0;
      if (st.dengar <= 0) st.t += dt;
      st.tSalah += dt; st.keluh -= dt;
      const perlu = PERLU[q.jenis], T = TEKS[q.jenis];
      // ambil alat di pos (yang baru ditolak harus ditinggalkan dulu)
      for (const a of ALAT) {
        const d = Math.hypot(P.x - a.x, P.z - a.z);
        if (a.id === st.lewati && d > 2.4) st.lewati = '';
        if (d < 1.7 && st.bawa !== a.id && st.lewati !== a.id && kendali.ada(a.id) && (!st.antar || a.id === perlu)) ambil(a);
      }
      const jarak = Math.hypot(P.x - q.x, P.z - q.z);
      if (jarak < 2.8) {
        if (st.bawa === perlu) return berhasil();
        if (st.bawa) return keliru();
        // datang tanpa alat: robot menjelaskan, panah berpindah ke pos alat
        if (st.keluh <= 0 && !bising) { st.keluh = 9; st.tanya = true; say(T.keluh + ' Ambil alat di tengah.', '🧰 Ambil alat', 2); }
      }
      // petunjuk tidak memotong kalimat yang masih berbunyi, kecuali sudah jauh terlambat (balon diketuk terus)
      if (st.t >= 12 && st.bantu < 1 && (!bising || st.t >= 20)) { st.bantu = 1; st.perintah = T.ciri; bicara(T.ciri, T.balon); }
      if (st.t >= 20 && st.bantu < 2 && (!bising || st.t >= 28)) { st.bantu = 2; st.dibantu = true; st.perintah = T.tunjuk; kendali.sorot(perlu); bicara(T.tunjuk, '✨ ' + T.balon); }
      if (st.t >= 40 && !st.antar) { st.antar = true; st.dibantu = true; st.pernahBantu = true; bicara('Moko bantu antar, pelan-pelan.', '✨ Dibantu Moko'); }
      const alatnya = ALAT.find(a => a.id === perlu);
      // panah: ke robot; sudah bertanya tanpa alat atau bantuan 2: ke pos alat
      const t = st.bawa === perlu ? q : st.bantu >= 2 ? alatnya : st.tanya ? POS : q;
      s.tunjuk = t;
      if (st.antar) { s.diam = true; kendali.jalan(st.bawa === perlu ? q.x : alatnya.x, st.bawa === perlu ? q.z : alatnya.z, dt); }
    },
    lepas() { suara.henti(); if (ulang) R.ui.say.removeEventListener('click', ulang); ulang = null; }
  };
  return misi;
}

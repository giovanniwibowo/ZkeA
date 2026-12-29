// Misi "Pola Satelit": satelit berbentuk dan berwarna berjajar membentuk pola; pilih satelit berikutnya.
// Tingkat awal A-B-A-B (2 pilihan); sesudah pernah selesai A-A-B, A-B-C, A-B-B (3 pilihan). Di antara ronde:
// menangkap sampah antariksa (bebas, tanpa hukuman). Paling banyak satu salah per ronde; bantuan menjamin selesai.
import {R,S,say,tone,big} from 'kota-inti';
import {progres,catatMain,stikerPlanet,ucapan,penjaga} from '../bersama.js';

// jenis satelit: dibedakan oleh bentuk DAN warna
export const NAMA = ['bola kuning', 'kotak biru', 'segitiga merah'];
const FAKTA = ['Satelit berputar mengelilingi Bumi.', 'Satelit membantu kita melihat cuaca.', 'Satelit juga membantu kita menelepon.'];
const TANGKAP = 3, LAMA_SAMPAH = 16;
const besar = t => t[0].toUpperCase() + t.slice(1);

export function buatPola(acak, lanjut) {
  const kocok = a => { for (let i = a.length - 1; i > 0; i--) { const j = acak(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const unit = lanjut ? kocok([[0, 0, 1], [0, 1, 2], [0, 1, 1]]) : [[0, 1], [0, 1], [0, 1]];
  // deret yang tampak cukup panjang supaya tidak bisa dibaca lain: A-B-A-B minimal; tingkat lanjut selalu lima
  const panjang = lanjut ? [] : kocok([4, 4, 5]);
  return unit.map((u, r) => {
    const jenis = kocok([0, 1, 2]), n = lanjut ? 5 : panjang[r];
    const deret = Array.from({length: n}, (_, i) => jenis[u[i % u.length]]), jawab = jenis[u[n % u.length]];
    // tiga lajur; tingkat awal hanya dua yang berisi
    const isi = lanjut ? [0, 1, 2] : [jawab, jenis[0] === jawab ? jenis[1] : jenis[0]];
    const lajur = kocok([0, 1, 2]);
    return {deret, jawab, pilihan: isi.map((j, i) => ({jenis: j, lajur: lajur[i]}))};
  });
}
const bacaPola = deret => besar(deret.map(j => NAMA[j]).join(', ')) + ', lalu apa?';

// kendali: {pola(q) tampilkan, pasang(jenis) isi tempat kosong, tolak(p), sorot(p|null), sampah(ya), ke(lajur), bersih()}
export function buatMisiPola(kendali) {
  const st = {aktif: false, tahap: '', s: null, q: null, r: 0, t: 0, bantu: 0, salah: false, dibantu: false, tangkap: 0, tSampah: 0, sudah: 0, bunyi: 0, perintah: ''};
  const suara = ucapan(), jaga = penjaga(1);
  let ulang = null;
  const bicara = (teks, pendek) => suara.ucap(teks, pendek, 2);

  function benar(pesan) {
    const q = st.q;
    st.tahap = 'terpasang'; st.sudah = 0; st.s.tunjuk = null;
    kendali.sorot(null); kendali.pasang(q.jawab);
    R.hooks.sound('correct'); big('👍');
    st.perintah = (pesan || 'Benar, ' + NAMA[q.jawab] + '!') + ' ' + FAKTA[st.r];
    bicara(st.perintah, '👍 ' + besar(NAMA[q.jawab]) + '!');
  }

  const misi = {
    id: 'pola', ikon: 'bumi_mulai', kendaraan: null, udara: true,
    penanda: {x: 1e4, z: 1e4}, mulai: {x: 0, z: 0, h: 0},
    ajakan: {say: '', text: ''},
    selesai: {say: 'Hebat! Polamu tepat. Satelit mengelilingi Bumi, membantu kita melihat cuaca dan menelepon.', text: '🛰️ Hebat!'},
    st,
    pasang() { return {}; },
    siapkan(acak) {
      if (!ulang) {
        ulang = () => { if (st.aktif && S.dalamMisi) suara.tahan(S.hintSay); };
        R.ui.say.addEventListener('click', ulang);
      }
      const ronde = buatPola(acak, progres().main.bumi > 0), langkah = [];
      Object.assign(st, {aktif: true, tahap: '', s: null, q: null, dibantu: false});
      ronde.forEach((q, r) => {
        langkah.push({
          ronde: r + 1, jenis: 'tunggu', diam: false, say: '', text: '🛰️ Lalu apa?', bantu: ['', '', ''], tunjuk: null, sesudah: .6,
          // anak yang mengetuk balon terus-menerus tidak boleh menahan misi: paling lama 12 detik
          sampai() { return st.tahap === 'terpasang' && (st.sudah > 12 || !suara.sibuk()); },
          saatMulai() {
            Object.assign(st, {tahap: 'pola', s: this, q, r, t: 0, bantu: 0, salah: false,
              perintah: (r ? '' : 'Lihat polanya. ') + bacaPola(q.deret) + (r ? '' : ' Geser ke satelitnya, lalu tekan tombol besar.')});
            jaga.mulai();
            kendali.pola(q);
            bicara(st.perintah, '🛰️ Lalu apa?');
          },
          saatSelesai() { st.tahap = ''; st.s = null; }
        });
        if (r < ronde.length - 1) langkah.push({
          ronde: r + 1, jenis: 'tunggu', diam: false, say: '', text: '🥅 Tangkap sampah!', bantu: ['', '', ''], tunjuk: null, sesudah: .6,
          sampai() { return (st.tangkap >= TANGKAP || st.tSampah > LAMA_SAMPAH) && (st.tSampah > LAMA_SAMPAH + 6 || !suara.sibuk()); },
          saatMulai() {
            Object.assign(st, {tahap: 'sampah', s: this, tangkap: 0, tSampah: 0, perintah: 'Ada sampah antariksa! Ayo tangkap dengan jaring.'});
            kendali.sampah(true);
            bicara(st.perintah, '🥅 Tangkap sampah!');
          },
          saatSelesai() { st.tahap = ''; st.s = null; kendali.sampah(false); }
        });
      });
      return langkah;
    },
    // diselesaikan dengan bantuan: 2 bintang; sendiri tanpa salah: 3. Salah mencoba tidak pernah di bawah diam.
    rekor(bintang) { catatMain('bumi', bintang === 3 && !st.dibantu ? 3 : 2, st.dibantu); stikerPlanet(); },
    bereskan() { st.aktif = false; st.tahap = ''; st.s = null; st.q = null; suara.henti(); kendali.bersih(); },

    // ── dipanggil zona ──
    // anak memilih satelit pilihan p (lewat tombol besar atau ketuk langsung)
    pilih(p) {
      if (st.tahap !== 'pola' || !jaga.boleh()) return;
      jaga.mulai();
      // lajur kosong: diingatkan, tetapi kalimat yang sedang berbunyi tidak dipotong
      if (!p) { if (!suara.sibuk()) bicara('Geser dulu ke depan satelit yang kamu pilih.', '↔️ Geser dulu'); return; }
      // waktu bantuan (st.t) tidak diulang oleh ketukan: menekan asal tidak boleh menunda bantuan selamanya
      if (p.jenis === st.q.jawab) return benar();
      if (p.salah) { bicara('Yang itu belum cocok. Coba yang lain.', '🤔 Coba yang lain'); return; }
      kendali.tolak(p);
      const teks = besar(NAMA[p.jenis]) + ' belum cocok. ' + bacaPola(st.q.deret);
      suara.henti(); S.sayT = 0; S.queue = null;
      R.hooks.sound('wrong');
      if (!st.salah) { st.salah = true; st.bunyi = 0; st.s.bantu.fill({say: teks, text: '🤔 Belum cocok'}); R.zona.alat.salah(); suara.tahan(teks); }
      else bicara(teks, '🤔 Belum cocok');
    },
    tangkap() {
      if (st.tahap !== 'sampah') return;
      st.tangkap++;
      big(String(st.tangkap));
    },
    // dipanggil zona tiap langkah (bukan "langkah": mesin misi memakai nama itu)
    pantau(dt) {
      suara.sibuk(dt); jaga.langkah(dt);
      if (!S.dalamMisi || !st.aktif) return;
      if (st.s) { S.hintSay = st.perintah; S.hintSiapa = 'arci'; }
      if (st.tahap === 'sampah') { st.tSampah += dt; return; }
      if (st.tahap === 'terpasang') { st.sudah += dt; return; }
      if (st.tahap !== 'pola') return;
      st.t += dt;
      // bantuan tidak memotong kalimat panjang yang masih berbunyi. Bila berbunyi tanpa jeda 20 detik (balon diketuk
      // terus), bantuan tetap jalan.
      st.bunyi = window.speechSynthesis && window.speechSynthesis.speaking ? st.bunyi + dt : 0;
      if (st.bunyi > 0 && st.bunyi < 20) return;
      if (st.t >= 12 && st.bantu < 1) { st.bantu = 1; bicara(bacaPola(st.q.deret), '🛰️ Lalu apa?'); }
      if (st.t >= 20 && st.bantu < 2) { st.bantu = 2; st.dibantu = true; kendali.sorot(st.q.jawab); bicara('Lihat yang berdenyut. Itu jawabannya.', '✨ Lihat ini'); }
      if (st.t >= 40) { st.dibantu = true; tone(660, .2, 'sine', .12, 990); benar('Arci bantu pasang ' + NAMA[st.q.jawab] + ', ya.'); }
    },
    lepas() { suara.henti(); if (ulang) R.ui.say.removeEventListener('click', ulang); ulang = null; }
  };
  return misi;
}

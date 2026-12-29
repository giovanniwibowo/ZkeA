// Misi "Kumpulkan Es": ambil es sebanyak yang diminta, lalu tekan "Cukup!". Belajar berhitung sesuai jumlah.
// Tiga ronde; 3-5 es, dan 6-8 es sesudah pernah selesai. Kelebihan tidak dihukum. Bantuan bertahap menjamin selesai.
import {R,S,WORDS,say,big,tone,balon} from 'kota-inti';
import {progres,catatMain,stikerPlanet,ucapan,tungguSuara} from '../bersama.js';

export const LEBIH = 2;
// detik di awal ronde: es belum terambil dan Cukup belum berlaku (ketukan dobel pada Mulai tidak dihitung)
const AWAL = 2;
const KATA = n => WORDS[n - 1].toLowerCase();
const svg = (isi, vb = '0 0 64 64') => '<svg viewBox="' + vb + '" aria-hidden="true">' + isi + '</svg>';
export const KRISTAL = '<path d="M32 3l15 21-15 37-15-37Z" fill="#8fe6ff" stroke="#12507a" stroke-width="5" stroke-linejoin="round"/><path d="M32 3l-6 21 6 37 7-37Z" fill="#e9fcff"/>';
const KOSONG = '<path d="M32 3l15 21-15 37-15-37Z" fill="rgba(255,255,255,.08)" stroke="#cfd8ff" stroke-width="4" stroke-dasharray="7 5" stroke-linejoin="round"/>';

// penghitung besar di layar: angka, dan tempat es sebanyak yang diminta (terisi satu per satu)
function penghitung() {
  const el = document.createElement('div');
  el.id = 'satHitung'; el.setAttribute('role', 'status'); el.hidden = true;
  // <b> = jumlah sekarang, di sebelahnya jumlah yang diminta: target selalu terlihat
  const angka = document.createElement('b'), perlu = document.createElement('i'), deret = document.createElement('div');
  deret.setAttribute('aria-hidden', 'true');
  el.append(angka, perlu, deret);
  el.style.cssText = 'position:absolute;z-index:2;left:8px;bottom:14px;align-items:center;gap:8px;padding:6px 10px;border:3px solid #8fe6ff;border-radius:22px;background:rgba(20,16,64,.9);color:#fff;pointer-events:none;box-sizing:border-box';
  R.el.appendChild(el);
  let isi = '';
  return {
    el,
    tulis(n, target) {
      const kunci = n + '/' + target + '/' + R.el.clientWidth + 'x' + R.el.clientHeight;
      if (kunci === isi) return;
      isi = kunci;
      const besar = R.el.clientWidth >= 700 && R.el.clientHeight >= 600, sempit = R.el.clientWidth < 700;
      // layar pendek (HP mendatar): kotak dibuat ringkas supaya tidak menutupi kapal
      const rendah = R.el.clientHeight < 420;
      const total = Math.max(target, n), kolom = total > (rendah ? 3 : 5) ? Math.ceil(total / 2) : total, s = besar ? 40 : rendah || sempit && R.el.clientWidth < 400 ? 22 : 26;
      el.style.display = 'flex';
      angka.textContent = n;
      perlu.textContent = '/' + target;
      perlu.style.cssText = 'font:900 ' + (besar ? 46 : 28) + "px/1 'Fredoka','Nunito',sans-serif;color:#cfe9ff;margin-left:-6px";
      angka.style.cssText = 'font:900 ' + (besar ? 84 : 52) + "px/1 'Fredoka','Nunito',sans-serif;min-width:.7em;text-align:center;color:" + (n === target ? '#7dffa0' : n > target ? '#ffd21f' : '#fff');
      deret.style.cssText = 'display:grid;gap:3px;grid-template-columns:repeat(' + kolom + ',' + s + 'px)';
      let h = '';
      for (let i = 0; i < total; i++) h += '<span style="display:block;width:' + s + 'px;height:' + s + 'px' + (i >= target ? ';border-radius:50%;background:#ffd21f' : '') + '">' + svg(i < n ? KRISTAL : KOSONG) + '</span>';
      deret.innerHTML = h;
      el.setAttribute('aria-label', n + ' es dari ' + target);
    },
    // kedipkan tempat ke-i saat dihitung ulang
    kedip(i) {
      const q = deret.children[i];
      if (q && q.animate && !R.reduced) q.animate([{transform: 'scale(1)'}, {transform: 'scale(1.6)'}, {transform: 'scale(1)'}], 600);
    },
    tampil(v) { if (el.hidden === v) { el.hidden = !v; el.style.display = v ? 'flex' : 'none'; isi = v ? isi : ''; } }
  };
}

// kendali: {lepas(k) es berlebih melayang pergi, kedip(k) es ke-k berkilau, tujuan() es terdekat di depan}
export function buatMisiEs(kendali) {
  const st = {tahap: '', jumlah: 0, target: 0, pas: false, s: null, t: 0, tPas: 0, tDiam: 0, tAwal: 0, tStik: 0, bantuan: 0, tunggu: 0, tBatu: 0, sentuh: false, tunda: false, dibantu: false, perintah: ''};
  let hud = null, ulang = null;
  const suara = ucapan();
  // yang diulang saat balon diketuk: perintah ronde beserta jumlah sekarang
  const perintahUlang = () => 'Ambil ' + KATA(st.target) + ' es.' + (st.jumlah ? ' Sudah ' + KATA(st.jumlah) + '.' : '');
  const pendek = () => '🧊 ' + st.jumlah + '/' + st.target;
  const ucapHitung = () => say(WORDS[st.jumlah - 1] + '!', pendek(), 3);
  const tombolDiam = () => { const a = R.ui.act; a.style.animation = ''; a.style.boxShadow = ''; };
  const sorotTombol = () => {
    const a = R.ui.act;
    if (R.reduced) a.style.boxShadow = '0 0 0 9px #7dffa0';
    else a.style.animation = 'kotaSorotDarat .9s ease-in-out infinite';
  };
  const ganti = (teks, pendek) => suara.ucap(teks, pendek, 2);

  function selesaiKumpul(teks, pendek) {
    st.pas = true; st.tunda = false; st.s.tunjuk = null; tombolDiam(); suara.henti();
    S.sayT = 0; S.queue = null; say(teks, pendek, 3);
  }
  // kelebihan dikembalikan dengan ramah
  function kembalikan() {
    const lebih = st.jumlah - st.target;
    while (st.jumlah > st.target) kendali.lepas(--st.jumlah);
    hud.tulis(st.jumlah, st.target);
    return lebih;
  }

  const misi = {
    id: 'es', ikon: 'sat_mulai', kendaraan: null, udara: true,
    penanda: {x: 1e4, z: 1e4}, mulai: {x: 0, z: 0, h: 0},
    ajakan: {say: '', text: ''},
    selesai: {say: 'Hebat! Kamu pandai berhitung. Cincin Saturnus dari es dan batu.', text: '🧊 Hebat!'},
    st,
    pasang() { return {}; },
    siapkan(acak) {
      hud = hud || penghitung();
      const dasar = progres().main.saturnus > 0 ? [6, 7, 8] : [3, 4, 5], urut = [];
      while (dasar.length) urut.push(dasar.splice(acak(dasar.length), 1)[0]);
      st.jumlah = 0; st.tahap = ''; st.dibantu = false; st.salah = 0;
      if (!ulang) {
        ulang = () => { if (st.tahap !== '' && S.dalamMisi) suara.tahan(S.hintSay); };
        R.ui.say.addEventListener('click', ulang);
      }
      const langkah = [];
      urut.forEach((n, r) => {
        const perintah = 'Ambil ' + KATA(n) + ' es!';
        langkah.push({
          ronde: r + 1, jenis: 'tunggu', diam: false, target: n, tunjuk: null,
          // perintah diucapkan di saatMulai (bukan oleh mesin misi) supaya bisa ditunggu sampai selesai
          say: '', text: '🧊 Ambil ' + n + '!',
          bantu: ['', '', ''], sampai: () => st.pas,
          saatMulai() {
            kendali.lepasSemua();
            Object.assign(st, {tahap: 'kumpul', jumlah: 0, target: n, pas: false, s: this, t: 0, tPas: 0, tDiam: 0, tAwal: 0, tStik: 0, bantuan: 0, tunggu: 0, tBatu: 0, sentuh: false, tunda: false, salahRonde: false, nTekan: 0,
              perintah: r ? 'Sekarang, ambil ' + KATA(n) + ' es!' : perintah + ' Lalu tekan Cukup.'});
            hud.tulis(0, n);
            suara.ucap(st.perintah, '🧊 Ambil ' + n + '!', 2);
          },
          saatSelesai() { st.tahap = 'hitung'; st.s = null; tombolDiam(); }
        }, {
          ronde: r + 1, jenis: 'hitung', n, awal: .5, jeda: .9, sesudah: .6,
          tiap(k) { kendali.kedip(k); hud.kedip(k); },
          puji: {say: 'Pas! ' + WORDS[n - 1] + ' es.', text: '👍 ' + n + ' es!'}
        });
      });
      return langkah;
    },
    // 3 bintang hanya bila mandiri tanpa salah; selebihnya 2, sama dengan anak diam (mencoba tidak pernah lebih rugi)
    rekor(bintang) { catatMain('saturnus', bintang === 3 && !st.dibantu ? 3 : 2); stikerPlanet(); },
    bereskan() {
      st.tahap = ''; st.s = null; st.jumlah = 0; st.tunda = false; suara.henti(); tombolDiam(); kendali.lepasSemua();
      if (hud) hud.tampil(false);
    },

    // ── dipanggil zona ──
    // sudah cukup dan stik dibiarkan: es tidak diambil lagi (anak diam tidak kelebihan)
    penuh() { return st.tahap === 'kumpul' && !st.pas && st.jumlah >= st.target && st.tStik > 1.5; },
    bolehAmbil() { return st.tahap === 'kumpul' && !st.pas && st.tAwal >= AWAL && st.jumlah < st.target + LEBIH && !this.penuh(); },
    ambil() {
      const n = ++st.jumlah;
      st.t = st.sentuh || st.bantuan < 2 ? 0 : 15;
      st.sentuh = false; st.bantuan = st.t ? 1 : 0; st.tDiam = 0;
      st.s.tunjuk = null;
      hud.tulis(n, st.target);
      big(String(n)); tone(520 + n * 70, .22, 'square', .08);
      // ucapan penting sedang berjalan: cukup angka besar dan bunyi, angka terbaru diucapkan sesudahnya
      if (suara.sibuk()) { st.tunda = true; balon(pendek()); }
      else { S.queue = null; ucapHitung(); }
      S.hintSay = perintahUlang();
    },
    sentuhBatu() {
      // jeda sendiri, supaya tombol Cukup tidak ikut tertahan sesudah menyentuh batu
      if (st.tBatu > 0 || st.tahap !== 'kumpul' || st.pas) return;
      st.tBatu = 1;
      if (!suara.sibuk()) say('Itu batu, bukan es.', '🪨 Batu!', 2);
    },
    cukup() {
      if (st.tahap !== 'kumpul' || st.pas || st.tunggu > 0 || st.tAwal < AWAL) return;
      st.tunggu = 1.6;
      const n = st.jumlah, m = st.target;
      st.tunda = false;
      if (!n) {
        // belum mengambil apa pun: hanya diingatkan, tidak dihitung salah
        suara.ucap('Belum ada es. Ambil ' + KATA(m) + ' es dulu, ya.', '🧊 Ambil ' + m + '!', 2);
        st.s.tunjuk = kendali.tujuan();
      } else if (n < m) {
        const teks = 'Baru ' + KATA(n) + ', perlu ' + KATA(m) + '.', q = {say: teks, text: '🧊 ' + n + ' dari ' + m};
        // salah dihitung paling banyak sekali per ronde, hanya bila ada es baru sejak tekanan sebelumnya,
        // dan paling banyak dua kali per misi supaya bintang di layar tidak pernah di bawah dua
        const hitung = n > st.nTekan && !st.salahRonde && st.salah < 2;
        st.nTekan = n;
        R.hooks.sound('wrong');
        if (hitung) {
          st.salahRonde = true; st.salah++;
          st.s.bantu.fill(q);
          S.sayT = 0; S.queue = null;
          R.zona.alat.salah();
          suara.tahan(teks);
        } else if (!suara.sibuk()) suara.ucap(teks, q.text, 2);
        st.s.tunjuk = kendali.tujuan();
      } else if (n > m) {
        const lebih = kembalikan();
        selesaiKumpul(WORDS[lebih - 1] + ' lebih, kita lepas lagi, ya. Sekarang kita hitung.', '👋 Pas ' + m);
      } else selesaiKumpul('Cukup! Sekarang kita hitung.', '👍 Cukup!');
    },
    // dipanggil zona tiap langkah simulasi; -> 0 tanpa bantuan, 1 es ditarik, 2 kapal diantar.
    // Sengaja bukan bernama "langkah": mesin misi memanggil def.langkah(dt, alat, bag) sendiri, sehingga waktu terhitung dua kali.
    pantau(dt, sentuh) {
      st.tunggu -= dt; st.tBatu -= dt; st.tAwal += dt; st.tStik = sentuh ? 0 : st.tStik + dt;
      if (S.dalamMisi) tungguSuara(dt);
      const bicara = suara.sibuk(dt);
      if (hud) hud.tampil(S.dalamMisi && st.tahap !== '');
      if (hud && S.dalamMisi && st.tahap !== '') hud.tulis(st.jumlah, st.target);
      if (S.dalamMisi && st.tahap !== '') { S.hintSay = perintahUlang(); S.hintSiapa = 'arci'; }
      if (st.tahap !== 'kumpul' || st.pas || !st.s) return 0;
      if (st.tunda && !bicara) { st.tunda = false; if (st.jumlah) ucapHitung(); }
      if (sentuh) st.sentuh = true;
      const m = st.target;
      if (st.jumlah < m) {
        st.tPas = st.tDiam = 0; st.t += dt; tombolDiam();
        if (st.t >= 12 && st.bantuan < 1) { st.bantuan = 1; ganti('Cari yang bening dan runcing. Geser ke sana.', '🧊 Ikuti panah'); }
        if (st.t >= 12) st.s.tunjuk = kendali.tujuan();
        if (st.t >= 20 && st.bantuan < 2) { st.bantuan = 2; ganti('Arci tarik esnya, ya.', '✨ Dibantu Arci'); }
        if (st.t >= 20) st.dibantu = true;
        return st.t >= 40 ? 2 : st.t >= 20 ? 1 : 0;
      }
      // ajakan menekan tombol dihitung sejak jumlahnya pas; selesai sendiri hanya sesudah anak benar-benar diam
      st.tPas += dt; st.tDiam = sentuh ? 0 : st.tDiam + dt; st.t = 0; st.s.tunjuk = null;
      if (st.tPas >= 6 && st.bantuan < 3) {
        st.bantuan = 3;
        // angka yang diucapkan selalu jumlah yang tampak di layar
        ganti(st.jumlah > m ? 'Ada ' + KATA(st.jumlah) + ', perlu ' + KATA(m) + '. Tekan tombol besar, kita lepas yang lebih.'
          : 'Sudah ' + KATA(m) + '! Tekan tombol besar.', '✋ Cukup!');
      }
      if (st.tPas >= 12) sorotTombol();
      if (st.tDiam >= 20) {
        st.dibantu = true;
        const lebih = kembalikan();
        selesaiKumpul((lebih ? WORDS[lebih - 1] + ' lebih, kita lepas lagi. ' : '') + 'Sudah ' + KATA(m) + '. Kita simpan, ya!', '👍 ' + m + ' es');
      }
      return 0;
    },
    lepas() { tombolDiam(); suara.henti(); if (ulang) R.ui.say.removeEventListener('click', ulang); ulang = null; if (hud) hud.el.remove(); hud = null; }
  };
  return misi;
}

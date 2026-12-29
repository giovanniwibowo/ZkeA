// Misi "Besar atau Kecil?": membandingkan dan mengurutkan ukuran planet. Anak mendatangi planet yang diminta.
// Tiga ronde: paling besar, paling kecil, lalu urutkan dari kecil ke besar. Sesudah pernah selesai: 4 planet.
// Menyentuh yang salah tidak menghukum: planetnya bergoyang, dan paling banyak satu salah dihitung per ronde (dua per misi).
import {R,S,tone,big} from 'kota-inti';
import {progres,catatMain,stikerPlanet,ucapan,ulangBalon} from '../bersama.js';
import {PLANET} from '../data.js';

// urutan ukuran yang sebenarnya (tidak skala)
export const UKURAN = ['merkurius', 'mars', 'venus', 'bumi', 'neptunus', 'uranus', 'saturnus', 'jupiter'];
// jari-jari di layar menurut peringkat dalam satu ronde: bedanya sengaja jelas
const JARI = {3: [1.15, 2.2, 3.7], 4: [1.05, 1.75, 2.65, 3.7]};
// pasangan yang nyaris sama besar (atau bercincin sehingga tampak menipu) tidak dipakai bersama
const KEMBAR = [['venus', 'bumi'], ['neptunus', 'uranus'], ['saturnus', 'jupiter']];
const nama = id => PLANET.find(p => p.id === id).nama;
const urutUkuran = ids => ids.slice().sort((a, b) => UKURAN.indexOf(a) - UKURAN.indexOf(b));
const svg = isi => '<svg viewBox="0 0 64 64" aria-hidden="true">' + isi + '</svg>';

export function pilihPlanet(n, acak) {
  if (n === 3) {
    const satu = a => a[acak(a.length)];
    return [satu(['merkurius', 'mars']), satu(['venus', 'bumi', 'neptunus', 'uranus']), satu(['saturnus', 'jupiter'])];
  }
  const sisa = UKURAN.slice(), out = [];
  while (out.length < n) {
    const id = sisa.splice(acak(sisa.length), 1)[0];
    if (!KEMBAR.some(k => k.includes(id) && k.some(x => out.includes(x)))) out.push(id);
  }
  return out;
}

// kartu tugas di layar: gambar lingkaran menunjukkan apa yang dicari, tanpa perlu membaca
function kartu() {
  const el = document.createElement('div');
  el.id = 'jupTugas'; el.setAttribute('role', 'status'); el.hidden = true;
  el.style.cssText = 'position:absolute;z-index:2;left:8px;bottom:14px;display:none;align-items:flex-end;gap:5px;padding:7px 10px;border:3px solid #ffc928;border-radius:20px;background:rgba(60,30,10,.92);pointer-events:none;box-sizing:border-box';
  R.el.appendChild(el);
  let isi = '';
  const bola = (d, warna, teks, nyala) => '<span style="display:flex;align-items:center;justify-content:center;width:' + d + 'px;height:' + d + 'px;border-radius:50%;box-sizing:border-box;' +
    (warna ? 'background:radial-gradient(circle at 35% 30%,' + warna[0] + ' 0 40%,' + warna[1] + ' 100%);border:2px solid #fff' : 'border:3px ' + (nyala ? 'solid #ffe34d;background:rgba(255,227,77,.35)' : 'dashed #ffe9c4')) +
    ";color:#fff;font:900 " + Math.max(13, d * .5 | 0) + "px/1 Fredoka,Nunito,sans-serif;text-shadow:0 1px 3px #000\">" + teks + '</span>';
  return {
    el,
    tulis(st) {
      const lebar = R.el.clientWidth, tinggi = R.el.clientHeight, kunci = st.jenis + st.urut.length + st.n + lebar + 'x' + tinggi + st.ronde;
      if (kunci === isi) return;
      isi = kunci;
      const k = lebar >= 700 && tinggi >= 600 ? 1.6 : tinggi < 420 ? .72 : lebar < 400 ? .8 : 1;
      let h = '';
      if (st.jenis === 'urut') {
        for (let i = 0; i < st.n; i++) { const id = st.urut[i]; h += bola((26 + i * 9) * k | 0, id && PLANET.find(p => p.id === id).warna, i + 1, i === st.urut.length); }
      } else {
        const besar = st.jenis === 'besar';
        h = bola((besar ? 14 : 50) * k | 0, null, '', false) + bola(30 * k | 0, null, '', false) + bola((besar ? 50 : 14) * k | 0, null, '', false);
        // yang dicari menyala
        const sp = document.createElement('div'); sp.innerHTML = h;
        const q = [...sp.children].sort((a, b) => parseInt(a.style.width) - parseInt(b.style.width))[besar ? 2 : 0];
        q.style.border = '3px solid #fff'; q.style.background = '#ffe34d';
        h = [...sp.children].sort((a, b) => parseInt(a.style.width) - parseInt(b.style.width)).map(e => e.outerHTML).join('');
      }
      el.innerHTML = h;
      el.setAttribute('aria-label', st.jenis === 'urut' ? `Urutkan ${st.n} planet, sudah ${st.urut.length}` : st.jenis === 'besar' ? 'Cari yang paling besar' : 'Cari yang paling kecil');
    },
    tampil(v) { el.hidden = !v; el.style.display = v ? 'flex' : 'none'; if (!v) isi = ''; }
  };
}

// dunia: {susun(daftar) menaruh bola planet, goyang(b), nyala(b,nomor), bersih(), tunjuk(id) -> {x,y,z}, kilau(b)}
export function buatMisiUkur(dunia) {
  const st = {tahap: '', jenis: '', ronde: 0, n: 3, ids: [], minta: '', urut: [], s: null, t: 0, bantuan: 0, salah: false, jumSalah: 0, dibantu: false, adaSalah: false, perintah: '', tunda: false, lama: 0, ambil: false};
  let hud = null, lepasUlang = null;
  const suara = ucapan();
  const ucapPerintah = () => suara.ucap(st.perintah, st.pendek, 2);
  const mintaBerikut = () => st.jenis === 'urut' ? urutUkuran(st.ids)[st.urut.length] : st.minta;

  function benar(id) {
    st.s.tunjuk = null; st.t = 0; st.lama = 0; st.ambil = false; st.bantuan = 0;
    R.hooks.sound('correct'); dunia.kilau(id);
    if (st.jenis === 'urut') {
      st.urut.push(id); dunia.nyala(id, st.urut.length); big(String(st.urut.length)); hud.tulis(st);
      if (st.urut.length < st.n) {
        st.perintah = 'Sekarang cari yang lebih besar.'; st.pendek = '🔍 Lebih besar!';
        if (!suara.sibuk()) suara.ucap(nama(id) + '. ' + st.perintah, st.pendek, 2); else st.tunda = true;
        return;
      }
    } else dunia.nyala(id, 0);
    st.tahap = 'jeda';
  }

  const misi = {
    id: 'ukur', ikon: 'jup_ukur', kendaraan: null, udara: true,
    penanda: {x: 1e4, z: 1e4}, mulai: {x: 0, z: 0, h: 0},
    ajakan: {say: '', text: ''},
    selesai: {say: 'Hebat! Kamu pandai membandingkan. Jupiter adalah planet paling besar.', text: '🪐 Hebat!'},
    st,
    pasang() { return {}; },
    siapkan(acak) {
      if (!hud) hud = kartu();
      if (!lepasUlang) lepasUlang = ulangBalon(suara, () => S.dalamMisi);
      const n = progres().main.jupiter > 0 ? 4 : 3;
      Object.assign(st, {dibantu: false, adaSalah: false, jumSalah: 0, tahap: '', n});
      return ['besar', 'kecil', 'urut'].map((jenis, r) => {
        const ids = pilihPlanet(n, acak);
        // diacak letaknya
        for (let i = ids.length - 1; i > 0; i--) { const j = acak(i + 1), t = ids[i]; ids[i] = ids[j]; ids[j] = t; }
        const urut = urutUkuran(ids), jawab = jenis === 'besar' ? urut[n - 1] : urut[0];
        const teks = jenis === 'besar' ? 'Cari planet yang paling besar!' : jenis === 'kecil' ? 'Sekarang, cari yang paling kecil!' : 'Urutkan dari yang kecil ke yang besar. Mulai dari yang paling kecil.';
        const pendek = jenis === 'besar' ? '🔍 Paling besar!' : jenis === 'kecil' ? '🔍 Paling kecil!' : '🔢 Kecil ke besar';
        return {
          ronde: r + 1, jenis: 'tunggu', diam: false, say: '', text: pendek, bantu: ['', '', ''], tunjuk: null, sesudah: .5,
          puji: jenis === 'urut' ? {say: 'Benar! ' + urut.map(nama).join(', ') + '. Makin lama makin besar.', text: '👍 Urut!'}
            : {say: 'Benar! ' + nama(jawab) + ' yang paling ' + jenis + '.', text: '👍 ' + nama(jawab) + '!'},
          sampai: () => st.tahap === 'jeda',
          saatMulai() {
            Object.assign(st, {tahap: 'cari', jenis, ronde: r + 1, ids, minta: jawab, urut: [], s: this, t: 0, bantuan: 0, salah: false, perintah: teks, pendek, tunda: false, lama: 0, ambil: false});
            dunia.susun(urutUkuran(ids).map((id, k) => ({id, jari: JARI[n][k], tempat: ids.indexOf(id)})));
            hud.tulis(st); hud.tampil(true);
            ucapPerintah();
          },
          saatSelesai() { st.tahap = 'jeda'; st.s = null; }
        };
      });
    },
    // bintang: main sendiri tanpa salah 3; salah atau dibantu 2 (mencoba tidak pernah lebih rugi daripada diam)
    rekor(bintang) { catatMain('jupiter', st.adaSalah || st.dibantu || bintang < 3 ? 2 : 3); stikerPlanet(); },
    bereskan() { st.tahap = ''; st.s = null; st.tunda = false; suara.henti(); dunia.bersih(); if (hud) hud.tampil(false); },

    // ── dipanggil zona ──
    diminta: () => mintaBerikut(),
    // anak sampai di planet id
    datang(id) {
      if (st.tahap !== 'cari' || !st.s || st.urut.includes(id)) return;
      if (id === mintaBerikut()) return benar(id);
      // salah: planet bergoyang; dihitung sekali per ronde, dan paling banyak dua kali supaya bintang di layar tidak di bawah dua
      dunia.goyang(id);
      R.hooks.sound('wrong');
      st.adaSalah = true;
      if (!st.salah && st.jumSalah < 2) { st.salah = true; st.jumSalah++; R.zona.alat.salah(); }
      if (!suara.sibuk()) {
        const lebih = st.jenis === 'besar' ? 'Cari yang lebih besar.' : st.jenis === 'kecil' ? 'Cari yang lebih kecil.' : 'Cari yang lebih kecil dulu.';
        suara.ucap('Itu ' + nama(id) + '. ' + lebih, '🔁 ' + nama(id), 2);
      }
    },
    // -> 0: tanpa bantuan, 2: balon diterbangkan ke jawaban
    pantau(dt, aktif) {
      const bicara = suara.sibuk(dt);
      if (hud && st.tahap !== '') hud.tulis(st);
      if (st.tahap !== 'cari' || !st.s) return 0;
      S.hintSay = st.perintah; S.hintSiapa = 'arci';
      if (st.tunda && !bicara) { st.tunda = false; ucapPerintah(); }
      st.t += dt; st.lama += dt;
      // bantuan bertahap: diam 10 dtk diberi petunjuk, 20 dtk diterbangkan. Yang terus berputar juga dibantu (45 dtk)
      if ((st.t >= 10 || st.lama >= 30) && st.bantuan < 1) {
        st.bantuan = 1;
        if (!bicara) suara.ucap('Lihat yang ditunjuk panah. ' + st.perintah, st.pendek, 2);
      }
      if (st.bantuan >= 1) st.s.tunjuk = dunia.tunjuk(mintaBerikut());
      // menyetir membuat hitungan 20 detik mulai lagi
      if (aktif) st.t = Math.min(st.t, 10);
      // 45 detik belum juga sampai (misalnya stik ditahan terus): Arci mengambil alih, stik diabaikan
      if (st.lama >= 45 && !st.ambil) { st.ambil = true; suara.ucap('Arci bantu antar, pelan-pelan.', '✨ Dibantu Arci', 2); }
      if (st.t >= 20 || st.ambil) { st.dibantu = true; return 2; }
      return 0;
    },
    lepas() { suara.henti(); if (lepasUlang) lepasUlang(); lepasUlang = null; if (hud) hud.el.remove(); hud = null; }
  };
  return misi;
}

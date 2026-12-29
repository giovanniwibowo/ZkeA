// Dipakai semua bundel planet (tersalin ke tiap bundel). Keadaan bersama ada di R.planet, bukan variabel modul.
import {R,S,say,ICONS,stikerZona,pasangModus,muat,pasang,pemanas,masuk,tambahBerkas} from 'kota-inti';
import {PLANET} from './data.js';

export const cariPlanet = id => PLANET.find(p => p.id === id);
const keadaan = () => R.planet || (R.planet = {data: null, mentah: {}, bolehTulis: true, pindah: null});

// ── simpanan: kunci sendiri, isi localStorage dianggap tidak tepercaya (pola inti/simpan.js) ──
const KUNCI = 'zkea_planet', VERSI_DATA = 1;
const angka = v => Number.isInteger(v) && v >= 0 && v <= 9999;
const objek = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {};
function petaAngka(o) {
  const out = {};
  o = objek(o);
  for (const p of PLANET) if (Object.prototype.hasOwnProperty.call(o, p.id) && angka(o[p.id])) out[p.id] = o[p.id];
  return out;
}
// -> {kunjung: {id: 1}, main: {mars: n, saturnus: n}}
export function progres() {
  const k = keadaan();
  if (k.data) return k.data;
  try { k.mentah = objek(JSON.parse(localStorage.getItem(KUNCI))); } catch (e) {}
  // data dari versi lebih baru dibaca seperlunya, tidak pernah ditimpa
  if (typeof k.mentah.v === 'number' && k.mentah.v > VERSI_DATA) k.bolehTulis = false;
  return k.data = {kunjung: petaAngka(k.mentah.kunjung), main: petaAngka(k.mentah.main)};
}
function tulis() {
  const k = keadaan();
  if (!k.bolehTulis) return;
  try { localStorage.setItem(KUNCI, JSON.stringify({...k.mentah, v: VERSI_DATA, kunjung: k.data.kunjung, main: k.data.main})); } catch (e) {}
}
// planet yang dikunjungi: 3/6/8 = 1/2/3 bintang pln_0. -> jumlah planet yang pernah dikunjungi
export function catatKunjung(id) {
  const d = progres();
  if (cariPlanet(id) && !d.kunjung[id]) { d.kunjung[id] = 1; tulis(); }
  const n = PLANET.filter(p => d.kunjung[p.id]).length, b = n >= 8 ? 3 : n >= 6 ? 2 : n >= 3 ? 1 : 0;
  if (b) R.hooks.bintang('pln_0', b);
  return n;
}
// dibantu = misi diselesaikan dengan bantuan: bintang paling banyak 2
export function catatMain(id, bintang, dibantu) {
  const d = progres(), p = cariPlanet(id);
  if (!p || !p.bintang) return;
  d.main[id] = Math.min(9999, (d.main[id] || 0) + 1);
  tulis();
  R.hooks.bintang(p.bintang, Math.max(1, Math.min(dibantu ? 2 : 3, bintang | 0)));
}

// ── ikon dan tiga tempat stiker ──
const SVG = isi => '<svg viewBox="0 0 64 64" aria-hidden="true">' + isi + '</svg>';
ICONS.tatasurya = SVG('<ellipse cx="32" cy="32" rx="27" ry="13" fill="none" stroke="#2457c5" stroke-width="4" transform="rotate(-18 32 32)"/><circle cx="32" cy="32" r="12" fill="#ffc928" stroke="#e08a1a" stroke-width="3"/><circle cx="55" cy="22" r="7" fill="#e0633a"/>');
ICONS.pln_mars = SVG('<circle cx="32" cy="32" r="24" fill="#e0633a"/><circle cx="24" cy="25" r="6" fill="#a8401f"/><circle cx="41" cy="40" r="8" fill="#a8401f"/>');
ICONS.pln_jupiter = SVG('<circle cx="32" cy="32" r="25" fill="#e0b078"/><path d="M11 20h42M7 32h50M11 45h42" stroke="#b9713f" stroke-width="5" fill="none"/><ellipse cx="42" cy="39" rx="8" ry="5" fill="#c4462a"/>');
ICONS.pln_bumi = SVG('<circle cx="32" cy="32" r="25" fill="#2b8fe8"/><path d="M13 22q12-13 21-3t-5 15q-13 3-16-12ZM40 34q13-5 13 5t-13 14q-8-9 0-19Z" fill="#4fc45c"/>');
ICONS.pln_merkurius = SVG('<circle cx="32" cy="32" r="20" fill="#a9a6a0"/><circle cx="25" cy="26" r="6" fill="#827f7a"/><circle cx="40" cy="38" r="4" fill="#827f7a"/><circle cx="28" cy="43" r="3" fill="#827f7a"/>');
ICONS.pln_saturnus = SVG('<circle cx="32" cy="32" r="17" fill="#e8c060"/><ellipse cx="32" cy="33" rx="29" ry="9" fill="none" stroke="#b08640" stroke-width="5" transform="rotate(-16 32 33)"/>');
// di angkasa: semua stiker (tata surya + lima tempat). Di sebuah planet: hanya stiker tempat itu, supaya tidak menutupi tombol.
const STIKER = ['tatasurya', 'mars', 'saturnus', 'jupiter', 'bumi', 'merkurius'];
export function stikerPlanet() {
  const d = progres(), di = R.zona && R.zona.id;
  const daftar = STIKER.indexOf(di) > 0 ? [di] : STIKER;
  const ada = daftar.map(id => id === 'tatasurya' ? PLANET.filter(p => d.kunjung[p.id]).length >= 3 : d.main[id] > 0);
  stikerZona(daftar.map((id, i) => `<span class="${ada[i] ? 'ada' : ''}">${ada[i] ? ICONS[id === 'tatasurya' ? id : 'pln_' + id] : ''}</span>`).join(''),
    `${ada.filter(Boolean).length} dari ${daftar.length} stiker planet`);
}

// ── pindah zona di balik tirai ──
const tunggu = ms => new Promise(ok => setTimeout(ok, ms));
function buatTirai(p) {
  const t = document.createElement('div');
  t.id = 'kotaTirai';
  t.setAttribute('role', 'status');
  t.style.cssText = 'position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:#141040;color:#fff;font:900 34px/1.2 Fredoka,Nunito,sans-serif;text-align:center';
  const bola = document.createElement('div');
  bola.setAttribute('aria-hidden', 'true');
  const warna = p ? p.warna : ['#ffd21f', '#ff8c1f'];
  bola.style.cssText = 'width:min(44vw,38vh);height:min(44vw,38vh);border-radius:50%;background:radial-gradient(circle at 35% 30%,' + warna[0] + ' 0 45%,' + warna[1] + ' 100%)';
  const teks = document.createElement('div');
  teks.textContent = p ? 'Ke ' + p.nama + '!' : 'Ke angkasa!';
  t.append(bola, teks);
  R.el.appendChild(t);
  return t;
}
function selesai(job) {
  job.tirai.remove();
  const k = keadaan();
  if (k.pindah === job) k.pindah = null;
}
export function batalPindah() {
  const job = keadaan().pindah;
  if (!job || job.sedangMasuk) return;
  job.batal = true;
  selesai(job);
}
export const sedangPindah = () => !!keadaan().pindah;
// satu-satunya jalan pindah zona. -> Promise<boolean>. id harus 'tatasurya' atau planet yang bisa didarati.
export function pindahKe(id) {
  const k = keadaan(), p = cariPlanet(id);
  if (k.pindah || !R.running || R.paused || !R.zona || R.zona.id === id || (id !== 'tatasurya' && !(p && p.darat))) return Promise.resolve(false);
  tambahBerkas(id);
  const job = k.pindah = {batal: false, sedangMasuk: false, tirai: buatTirai(p)};
  let zona = R.zona;
  // keluar permainan (atau zona diganti pihak lain) saat tirai: tirai dilepas, permainan itu tidak disentuh
  const basi = () => {
    if (!job.batal && R.running && R.zona === zona) return false;
    if (!job.batal) selesai(job);
    return true;
  };
  window.KOTA.pause(true);
  const mulai = performance.now();
  return (async () => {
    let bahan;
    try {
      await muat(id);
      if (basi()) return false;
      // bagian berat dirakit sepotong-sepotong selagi zona lama masih utuh
      const it = pasang.bertahap(id);
      for (;;) {
        await tunggu(0);
        if (basi()) return false;
        const r = it.next();
        if (r.done) { bahan = r.value; break; }
      }
    } catch (e) {
      if (basi()) return false;
      console.warn(e);
      selesai(job);
      window.KOTA.pause(false);
      S.queue = null; S.sayT = 0;
      say((p ? p.nama : 'Tata surya') + ' belum bisa dikunjungi. Nanti coba lagi, ya.', 'Belum bisa', 3);
      if (document.hidden) R.hooks.hidden();
      return false;
    }
    try {
      S.queue = null; S.sayT = 0; S.hello = null;
      job.sedangMasuk = true;
      masuk(id, bahan);
      job.sedangMasuk = false;
      zona = R.zona;
      const unggah = pemanas();
      for (;;) {
        await tunggu(0);
        if (basi()) return false;
        if (unggah.next().done) break;
      }
      const sisa = 900 - (performance.now() - mulai);
      if (sisa > 0) await tunggu(sisa);
      if (basi()) return false;
      window.KOTA.pause(false);
      window.KOTA.tick(1 / 60);
      window.KOTA.dev.render();
      selesai(job);
      if (document.hidden) R.hooks.hidden();
      return true;
    } catch (e) {
      // zona lama sudah dilepas: tawarkan buka ulang, jangan biarkan layar macet
      console.error(e);
      job.sedangMasuk = false;
      selesai(job);
      window.KOTA.stop();
      R.hooks.lost();
      return false;
    }
  })();
}

// ucapan penting (perintah, salam, ajakan) yang harus selesai terdengar: pemanggil menahan celetukan selama sibuk(dt).
// Selesai saat suara melapor selesai; bila tidak pernah melapor, sesudah batas waktu menurut panjang teks.
export function ucapan() {
  let jalan = false, t = 0, batas = 0, no = 0;
  const mulai = teks => { jalan = true; t = 0; batas = 2.5 + teks.length * .1; return ++no; };
  return {
    ucap(teks, pendek, pri = 2) {
      const k = mulai(teks);
      S.sayT = 0; S.queue = null;
      say(teks, pendek, pri, () => { if (k === no) jalan = false; });
    },
    // suara diputar pihak lain (anak mengetuk balon): cukup ditunggu
    tahan(teks) { mulai(teks); },
    henti() { jalan = false; no++; },
    sibuk(dt = 0) {
      if (!jalan) return false;
      t += dt;
      // suara HP bisa lebih lambat dari perkiraan: selama masih berbunyi ditunggu, paling lama 12 detik
      if (t >= 12 || (t >= batas && !(window.speechSynthesis && window.speechSynthesis.speaking))) jalan = false;
      return jalan && !R.hooks.muted();
    }
  };
}

// tombol balon mengulang S.hintSay (tulis perintah yang berlaku di situ); selama diputar ulang, celetukan ditahan.
// -> fungsi pelepas, panggil di lepas() zona
export function ulangBalon(suara, aktif) {
  const putar = () => { if (aktif()) suara.tahan(S.hintSay); };
  R.ui.say.addEventListener('click', putar);
  return () => R.ui.say.removeEventListener('click', putar);
}
// suara HP yang lambat: selama masih berbunyi, mesin misi diminta menunggu (hitung ulang, pujian, perintah berikutnya).
// Panggil tiap langkah selama misi. Paling lama 8 detik sejak ucapan terakhir dimulai, supaya HP yang melaporkan "berbunyi" terus tidak membuat macet.
export function tungguSuara(dt) {
  const k = keadaan(), s = window.speechSynthesis;
  // S.sayT naik = ucapan baru: hitungan 8 detik mulai dari awal
  k.lamaBunyi = s && s.speaking && !R.hooks.muted() ? (S.sayT > k.sayLalu ? 0 : k.lamaBunyi || 0) + dt : 0;
  if (k.lamaBunyi > 0 && k.lamaBunyi < 8) S.sayT = Math.max(S.sayT, .2);
  k.sayLalu = S.sayT;
}
// penahan tekan dobel: mulai() di awal misi/ronde, langkah(dt) tiap langkah, tombol diabaikan selama !boleh()
export function penjaga(lama = 2) {
  let t = 0;
  return {mulai() { t = 0; }, langkah(dt) { t += dt; }, boleh: () => t >= lama};
}

// tombol #kotaPulang (gaya dari kota.css); sekali tekan = pulang ke tata surya
export function tombolPulang() {
  const b = document.createElement('button');
  b.id = 'kotaPulang'; b.type = 'button'; b.setAttribute('aria-label', 'Kembali ke tata surya');
  b.innerHTML = ICONS.tatasurya;
  const pulang = () => { if (R.paused) return; R.hooks.audio(); pindahKe('tatasurya'); };
  b.addEventListener('pointerdown', e => { e.preventDefault(); pulang(); });
  b.addEventListener('click', e => { if (!e.detail) pulang(); });
  R.el.appendChild(b);
  return {tampil(v) { if (b.hidden === !!v) b.hidden = !v; }, lepas() { b.remove(); }};
}

// ── dasar zona: mengisi bidang wajib ARSITEKTUR.md; isi hanya yang berbeda ──
const diam = () => {};
export function dasarZona(z) {
  const gelap = '#141040';
  const tujuan = {x: 0, y: 0, z: 0, tampil: false};
  const hasil = {
    padat: [], lis: [], pudar: [], kendaraan: [], misi: [], sapaan: [], jalan: null,
    tanah: () => 0,
    mulai: {x: 0, z: 0, yaw: 0},
    // jauh sekali: jalur roket kota tidak pernah tersentuh
    landasan: {x: 1e4, z: 1e4, turun: 6, parkir: {x: 0, z: 0, h: 0}},
    tercebur: {say: '', text: ''},
    sesi: diam, halo: () => ({say: '', text: '', boleh: () => false}),
    langkah: diam, gambar: diam, sudahNyetir: diam, meluncur: diam, pulang: diam,
    petunjuk: () => ({say: 'Jalan-jalan sesukamu, ya.', text: '✨ Jelajahi'}),
    tujuan: () => tujuan,
    tampil(v) { z.grup.visible = v; },
    ...z,
    fisika: {gravitasi: 7, lompat: 8, laju: 6, batas: 140, tepi: 140, pagar: 0, lowong: 140, amanBatas: 140, aman: {x: 0, z: 0}, ...z.fisika},
    // kubah wajib punya position.copy; zona yang punya kubah langit sendiri menimpanya
    langit: {tetap: true, bg: gelap, senja: gelap, malam: gelap, dekat: 75, jauh: 400, kubah: {position: {copy: diam}}, ...z.langit},
    keluar() { batalPindah(); if (z.keluar) z.keluar(); },
    lepas() {
      if (z.lepas) z.lepas();
      pasangModus(null);
      R.ui.darat.hidden = true; R.ui.darat.classList.remove('sorot'); R.ui.horn.hidden = true;
    }
  };
  return hasil;
}

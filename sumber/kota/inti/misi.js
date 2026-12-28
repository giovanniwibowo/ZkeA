// Mesin misi: sepi -> main -> pesta -> sepi. Antarmuka misi: lihat src/misi/README di ARSITEKTUR.md.
import {Group,Mesh,MeshBasicMaterial} from 'three';
import {Bld} from '../geo.js';
import {R,S,P,cam,input,pulangkan} from './keadaan.js';
import {TAU,WORDS,clamp,wrap} from './util.js';
import {say,tone,utter,engineOff,pemandu,NAMA} from './suara.js';
import * as hud from './hud.js';
import {freeSpot,groundAt} from './tabrak.js';
import {catatMisi,simpanan} from './simpan.js';

export const M = {fase: 'sepi', def: null, bag: null, langkah: null, i: -1, st: null, t: 0, n: 0, wrong: 0, help: 0, idle: 0, lama: 0, jeda: 0, kunci: 0,
  diam: false, tahan: false, bawa: false, umur: 0, mandek: 0, dekat: 0, tuju: null, salah: 0, antar: false, contoh: 0, tolong: 0,
  mag: 0, puji: null, lamaJeda: 0, berikut: 0, lolos: false, paksa: 0, dihitung: false, bintang: 0, jarak: '', par: null, ajak: null};
export const bicara = () => S.sayT > 0 || !!S.queue;
const acak = n => Math.floor(Math.random() * n);
const jarakKe = o => Math.hypot(P.x - o.x, P.z - o.z);

// ── alat yang boleh dipakai misi ──
export function buatAlat(dasar) {
  const pos = {x: 0, z: 0, h: 0, speed: 0};
  const alat = {
    ...dasar,
    Bld,
    ucap(teks, pendek = '', pri = 2) { say(teks, pendek, pri); },
    nada: tone,
    bunyi: t => R.hooks.sound(t),
    partikel(warna, x, y, z, vx, vy, vz, ukuran, umur, grav) { R.parts.emit(warna, x, y, z, vx, vy, vz, ukuran, umur, grav); },
    kembangApi(x, y, z) { for (let i = 0; i < 24; i++) { const a = i * TAU / 24, v = 3 + (i % 3); R.parts.emit(['#ffd21f', '#ff6b9d', '#35b4ff', '#7ed957', '#ff8c1f'][i % 5], x, y, z, Math.cos(a) * v, 2 + Math.random() * 4, Math.sin(a) * v, .24, 1.3, 8); } },
    acak,
    // k pilihan angka 1..5 yang berdekatan, selalu memuat n, urutan acak
    angkaDekat(n, k) {
      const lain = [n - 1, n + 1, n - 2, n + 2, n + 3, n - 3].filter(v => v >= 1 && v <= 5).slice(0, k - 1), a = [n, ...lain];
      for (let i = a.length - 1; i > 0; i--) { const j = acak(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; }
      return a.map(v => ({n: v}));
    },
    // objek yang sama dipakai ulang: baca segera, jangan disimpan
    posisi() { const k = S.kend; pos.x = P.x; pos.z = P.z; pos.h = k ? k.st.heading : P.yaw; pos.speed = k ? k.st.speed : Math.hypot(P.vx, P.vz); return pos; },
    kendaraan: id => R.zona.kendaraan.find(v => v.id === id),
    naik: (id, di) => naikkan(alat.kendaraan(id), di),
    turun: (x, z, yaw) => turunkan(x, z, yaw),
    waktu: () => S.t,
    // ada ucapan yang belum selesai; langkah dan pujian menunggu ini (S.sayT selalu habis, juga tanpa TTS)
    bicara,
    dorong: () => M.mag,
    // arahkan pandangan kamera sementara (null = otomatis lagi)
    lihat: (h, ox = 0, oz = 0) => { cam.lihat = h; cam.ox = ox; cam.oz = oz; },
    arahKamera: () => cam.yaw,
    lampu: hud.lampu,
    // jawaban salah pada langkah buatan zona: hitungan salah dan bantuan naik
    salah() { if (M.st) bantu(true); }
  };
  return alat;
}

function naikkan(v, di) {
  if (v.kotak) v.kotak.mati = true;
  if (di) Object.assign(v.st, {x: di.x, z: di.z, heading: di.h, speed: 0, spin: 0, roll: 0, pitch: 0, steer: 0});
  S.mode = 'car'; S.kend = v; S.actLock = .6; S.cut = true;
  P.x = v.st.x; P.z = v.st.z; P.y = 0; P.vx = P.vy = P.vz = 0; P.yaw = cam.yaw = v.st.heading;
  R.ui.horn.hidden = true;
}
// anak berdiri di (x,z) atau tempat kosong terdekat; kendaraan yang dinaiki pulang
function turunkan(x = P.x, z = P.z, yaw = P.yaw) {
  const v = S.kend;
  if (v) pulangkan(v);
  S.mode = 'walk'; S.kend = null; S.actLock = .6;
  for (let r = 0; r < 12; r += .7) for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12, px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r;
    if (freeSpot(px, pz)) { r = 99; x = px; z = pz; break; }
  }
  P.x = x; P.z = z; P.y = groundAt(x, z, .5); P.yaw = yaw; P.vx = P.vy = P.vz = 0; P.grounded = true; S.cut = true;
  engineOff(); R.ui.horn.hidden = true;
}

// ── penanda melayang di dekat kendaraan misi ──
export function pasangPenanda(alat, def) {
  const b = new Bld(), mat = new MeshBasicMaterial({vertexColors: true});
  b.cyl('#ffffff', 0, -.62, 0, 1.15, 1.15, .14, 18); b.torus('#ffc928', 0, -.55, 0, 1.15, .16, Math.PI / 2, 0, TAU, 18);
  b.cone('#ffc928', 0, -1.15, 0, .45, .7, 8);
  if (def.penanda.bentuk) def.penanda.bentuk(b);
  const m = new Mesh(b.geometry(true), mat);
  // kerucut dibalik agar menunjuk ke bawah
  const p = m.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) < -.75) p.setY(i, -2.3 - p.getY(i));
  mat.side = 2; m.computeBoundingSphere && m.computeBoundingSphere();
  const g = new Group(); g.add(m); g.position.set(def.penanda.x, 3.4, def.penanda.z); alat.tambah(g);
  return g;
}

// misi yang ditawarkan di posisi sekarang (atau null), beserta jaraknya
export function tawaran() {
  if (M.fase !== 'sepi' || S.mode === 'rocket' || P.y > 1.5) return null;
  if (S.mode === 'car' && Math.abs(S.kend.st.speed) > 3) return null;
  let best = null, d = 3.2;
  for (const def of R.zona.misi) {
    const j = jarakKe(def.penanda);
    // baru selesai: menjauh dulu supaya tidak terulang tanpa sengaja
    if (M.jarak === def.id) { if (j > 6) M.jarak = ''; continue; }
    if (j < d) { best = def; d = j; }
  }
  M.ajak = best;
  return best;
}

export const mulaiMisi = d => mulai(d);
export function mulai(def) {
  if (M.fase !== 'sepi' || !def) return;
  const z = R.zona;
  if (S.mode === 'car') turunkan(S.kend.st.x, S.kend.st.z);
  for (const v of z.kendaraan) if (v.bebas) pulangkan(v);
  Object.assign(M, {fase: 'main', def, bag: z.bag[def.id], i: -1, t: 0, wrong: 0, help: 0, idle: 0, lama: 0, jeda: 0, diam: false, tahan: false, par: null, tolong: 0, puji: null, mag: 0});
  S.dalamMisi = true; S.queue = null; S.sayT = 0; S.hello = null; S.left = null;
  hud.flash();
  if (z.misiMulai) z.misiMulai(def);
  if (def.kendaraan) {
    const v = z.kendaraan.find(k => k.id === def.kendaraan);
    if (def.par) { M.par = v.par; v.par = {...v.par, ...def.par}; }
    naikkan(v, def.mulai);
  }
  // misi udara: pesawat lepas landas sendiri, anak tidak dipindahkan
  else if (def.udara) R.modus.mulaiMisi();
  else turunkan(def.mulai.x, def.mulai.z, def.mulai.h);
  M.langkah = def.siapkan(acak, z.alat, M.bag);
  tone(520, .15, 'triangle', .16, 780); tone(780, .2, 'triangle', .16, 1040, .16);
  lanjut();
}

function lanjut() {
  const s = M.langkah[++M.i];
  M.jeda = 0;
  if (!s) return pesta();
  M.st = s; M.t = 0; M.n = 0; M.help = 0; M.idle = 0; M.lama = 0; M.diam = false; M.bawa = false; M.lolos = false; M.paksa = 0; M.dihitung = false;
  Object.assign(M, {umur: 0, mandek: 0, dekat: Infinity, tuju: null, salah: 0, antar: false, contoh: 0, berikut: s.awal !== undefined ? s.awal : 1.4});
  cam.lihat = null; cam.ox = cam.oz = 0; hud.lampu('');
  if (s.saatMulai) s.saatMulai(R.zona.alat, M.bag);
  if (s.say) { say(s.say, s.text, 2); S.hintSay = s.say; }
  hud.misi({ronde: s.ronde || 1, dari: M.langkah.reduce((a, b) => Math.max(a, b.ronde || 1), 1)});
  if (s.jenis === 'pilih') { M.kunci = S.t + .5; hud.pilih(s.opsi, pilihKe); } else hud.pilih(null);
}

function selesaiLangkah() {
  const s = M.st;
  if (s.saatSelesai) s.saatSelesai(R.zona.alat, M.bag);
  // jawaban yang diketuk langsung dipuji; selain itu tunggu panduan selesai diucapkan
  M.puji = s.puji || null; M.lamaJeda = 0; M.antar = false; M.contoh = 0;
  if (M.puji && s.jenis === 'pilih') ucapPuji();
  hud.pilih(null);
  M.diam = true; M.tahan = false; input.tahan = false;
  M.jeda = s.sesudah !== undefined ? s.sesudah : s.puji ? 1.8 : .5;
  M.st = null;
}

function ucapPuji() { say(M.puji.say, M.puji.text, 3); M.puji = null; }

// bantuan makin jelas; salah = true menambah hitungan salah
function bantu(salah) {
  if (salah) { M.wrong++; M.salah++; }
  M.help = Math.min(3, M.help + 1); M.idle = 0;
  // pada 'tahan', lama = kemajuan menahan: tidak boleh hilang karena bantuan
  if (M.st.jenis !== 'tahan') M.lama = 0;
  const s = M.st, b = s.bantu && s.bantu[M.help - 1];
  // hanya jawaban salah yang diketuk boleh memotong ucapan
  const pri = salah && s.jenis === 'pilih' ? 3 : 2;
  if (b) say(b.say || b, b.text || s.text, pri); else say(s.say, s.text, pri);
  if (s.jenis === 'pilih' && M.help >= 3) hud.sorot(s.opsi.findIndex(o => o.n === s.benar));
  S.demo = 4;
}

export function pilihKe(i) {
  const s = M.st;
  if (M.fase !== 'main' || !s || s.jenis !== 'pilih' || R.paused || S.t < M.kunci || !s.opsi[i]) return;
  M.kunci = S.t + .9; M.idle = 0; S.idle = 0;
  if (s.opsi[i].n === s.benar) { R.hooks.sound('correct'); selesaiLangkah(); }
  else {
    R.hooks.sound('wrong'); hud.goyang(i);
    if (s.saatSalah) s.saatSalah(i, R.zona.alat, M.bag);
    bantu(true);
  }
}
export function tekan(b) { M.tahan = b; if (b) M.idle = 0; }

// mag = dorongan joystick yang sebenarnya
export function langkahMisi(dt, mag) {
  if (M.fase === 'sepi') return;
  M.mag = mag;
  const alat = R.zona.alat, def = M.def;
  if (M.fase === 'pesta') {
    M.t += dt; M.n -= dt;
    if (M.n <= 0) {
      M.n = .6;
      alat.kembangApi(P.x + (Math.random() - .5) * 7, 4 + Math.random() * 2, P.z + (Math.random() - .5) * 7);
      tone(660, .28, 'square', .05, 880); tone(880, .28, 'square', .05, 660, .29);
    }
    if (def.pesta) def.pesta(dt, M.t, alat, M.bag);
    if (M.t >= 4) usai();
    return;
  }
  if (def.langkah) def.langkah(dt, alat, M.bag);
  const s = M.st;
  if (!s) {
    M.jeda -= dt; M.lamaJeda += dt;
    const sunyi = !bicara() || M.lamaJeda > 10;
    if (M.puji) { if (sunyi) { ucapPuji(); M.lamaJeda = 0; } }
    else if (M.jeda <= 0 && sunyi) lanjut();
    return;
  }
  M.t += dt;
  if (s.langkah) s.langkah(dt, alat, M.bag);
  if (mag && !M.diam) M.idle = 0; else M.idle += dt;
  if (s.jenis !== 'hitung' && s.jenis !== 'tunggu' && pandu(dt, s)) return;
  const speed = alat.posisi().speed;
  switch (s.jenis) {
    case 'pergi': {
      const dekat = jarakKe(s) <= (s.r || 3.5);
      // berhenti sendiri di tujuan
      M.diam = dekat && s.rem !== false;
      if (dekat && (s.rem === false || Math.abs(speed) < 1.5)) return selesaiLangkah();
      break;
    }
    case 'hitung': {
      M.diam = true; M.idle = 0;
      const jeda = s.jeda || 1.1;
      // hitungan menunggu ucapan sebelumnya selesai (batas 8 dtk)
      if (M.t < M.berikut || (bicara() && M.t < M.berikut + 8)) return;
      if (M.n < s.n) {
        const k = M.n++;
        M.berikut = M.t + jeda;
        if (s.tiap) s.tiap(k, alat, M.bag);
        const kata = WORDS[(s.dari || 0) + k];
        hud.big(String((s.dari || 0) + k + 1)); utter(kata + '!', kata + '!', 3); tone(520 + k * 80, .2, 'square', .08);
      } else return selesaiLangkah();
      return;
    }
    case 'pilih': M.diam = true; break;
    case 'tahan': {
      const dekat = s.x === undefined || jarakKe(s) <= (s.r || 4);
      M.diam = dekat && s.x !== undefined;
      const aktif = (M.tahan || M.contoh > 0) && dekat;
      if (aktif) { M.lama += dt; M.idle = 0; }
      if (s.tiap) s.tiap(clamp(M.lama / s.lama, 0, 1), aktif, dt, alat, M.bag);
      if (M.lama >= s.lama) return selesaiLangkah();
      break;
    }
    case 'antar': {
      const r = s.r || 3, h = alat.posisi().h;
      if (!M.bawa) {
        if (M.lolos) { if (jarakKe(s.benda) > r + 1) M.lolos = false; }
        else if (jarakKe(s.benda) <= r) { M.bawa = true; M.idle = 0; if (s.ambil) s.ambil(alat, M.bag); }
      } else {
        if (s.bawa) s.bawa(P.x, P.z, h, alat, M.bag);
        const t = s.tujuan.find(o => jarakKe(o) <= r);
        // salah hanya bila berhenti di kotak itu atau masuk pusatnya, bukan sekadar lewat
        if (!t || (t.warna !== s.benda.warna && (M.antar || (jarakKe(t) > r * .5 && Math.abs(alat.posisi().speed) > .5)))) M.paksa = 0;
        else if (t.warna === s.benda.warna) { if (s.taruh) s.taruh(t, alat, M.bag); return selesaiLangkah(); }
        else if (!M.paksa) { M.paksa = 1; M.bawa = false; M.lolos = true; R.hooks.sound('wrong'); if (s.kembali) s.kembali(t, alat, M.bag); if (s.saatSalah) s.saatSalah(t, alat, M.bag); bantu(true); }
      }
      break;
    }
    case 'patuh': {
      const diGaris = jarakKe(s.garis) <= (s.garis.r || 3.5), boleh = s.boleh(alat, M.bag);
      if (!diGaris) { M.paksa = 0; M.dihitung = false; M.tunggu = false; }
      else if (boleh) M.lolos = true;
      M.diam = diGaris && !M.lolos && !boleh;
      // hanya dihitung salah bila terus mendorong saat harus berhenti
      if (M.diam && mag && !M.antar) { M.paksa += dt; if (M.paksa > 1.5 && !M.dihitung) { M.dihitung = true; if (s.saatSalah) s.saatSalah(alat, M.bag); bantu(true); } }
      if (M.diam) M.idle = 0;
      if (M.lolos && jarakKe(s) <= (s.r || 3.5)) return selesaiLangkah();
      break;
    }
    case 'tunggu': {
      if (s.diam !== false) M.diam = true;
      M.idle = 0;
      if ((s.sampai ? s.sampai(alat, M.bag) : M.t >= s.t) && (!bicara() || M.t > 15)) return selesaiLangkah();
      break;
    }
  }
  M.lama += s.jenis === 'pergi' || s.jenis === 'antar' ? dt : 0;
  if (M.idle > 12 || (M.lama > 30 && (s.jenis === 'pergi' || s.jenis === 'antar'))) bantu(false);
}

// tempat yang harus didatangi pada langkah ini (null = tidak perlu berpindah)
function sasaran(s) {
  if (s.jenis === 'pergi') return s;
  if (s.jenis === 'antar') return M.bawa ? s.tujuan.find(q => q.warna === s.benda.warna) : s.benda;
  if (s.jenis === 'patuh') return M.lolos ? s : s.henti || s.garis;
  if (s.jenis === 'tahan' && s.x !== undefined && jarakKe(s) > (s.r || 4)) return s;
  return null;
}
// Tidak ada kegagalan, bertingkat: 20 dtk tanpa kemajuan atau 2 salah = panah tujuan benar + kalimat;
// 40 dtk atau 3 salah = pemandu mengantar pelan-pelan sampai langkah selesai. Langkah pilih/tahan menunggu
// sampai 45 dtk lalu pemandu memberi contoh. Batas umur langkah (20/30 dtk) menahan anak yang berputar-putar.
// Mengembalikan true bila langkah diselesaikan di sini.
function pandu(dt, s) {
  const t = sasaran(s), pindah = !!t;
  if (pindah) {
    if (M.tuju !== t) { M.tuju = t; M.dekat = Infinity; }
    const d = jarakKe(t);
    if (d < M.dekat - 2) { M.dekat = d; M.mandek = 0; }
  }
  // menunggu lampu dengan diam di garis bukan macet
  if (s.jenis === 'patuh' && M.diam) M.mandek = 0;
  else { M.mandek += dt; M.umur += dt; }
  const pilih = s.jenis === 'pilih';
  if (M.help < 3 && (M.salah >= 2 || M.mandek >= 20 || M.umur >= (s.sabar ? s.sabar - 8 : pindah ? 20 : 25))) {
    M.help = 3;
    const b = s.bantu && s.bantu[2];
    say(b ? b.say || b : s.say, (b && b.text) || s.text, 2);
    if (pilih) hud.sorot(s.opsi.findIndex(o => o.n === s.benar));
  }
  if (pindah) {
    if (!M.antar && (M.salah >= 3 || M.mandek >= 40 || M.umur >= (s.sabar || 26))) {
      M.antar = true; M.tolong++;
      const n = NAMA[pemandu()];
      say(n + ' bantu antar, pelan-pelan.', '✨ Dibantu ' + n, 2);
    }
    if (M.antar) bawaKe(dt, t);
  } else {
    // anak yang sudah mencoba (salah atau sempat menyemprot) dibantu lebih cepat daripada yang diam
    if (!M.contoh && (M.salah >= 3 || M.umur >= (s.sabar || (M.salah || M.lama ? 30 : 45)))) {
      M.contoh = 3.5; M.tolong++;
      const b = s.bantu && s.bantu[2];
      const n = NAMA[pemandu()];
      say(n + (pilih ? ' contohkan. ' + (b ? b.say || b : '') : ' bantu semprot.'), '✨ Dibantu ' + n, 3);
      if (pilih) hud.sorot(s.opsi.findIndex(o => o.n === s.benar));
    }
    if (pilih && M.contoh && (M.contoh -= dt) <= 0) { selesaiLangkah(); return true; }
  }
  return false;
}
const titikAntar = {x: 0, z: 0};
// gerakkan anak/kendaraan ke tujuan; joystick diabaikan selama M.antar
function bawaKe(dt, t) {
  // di udara pesawat terbang sendiri ke tujuan
  if (M.def.udara) return R.modus.antar(t);
  const mobil = S.mode === 'car', st = mobil ? S.kend.st : null;
  const d = jarakKe(t);
  if (mobil) { st.speed = 0; cam.lihat = st.heading; }
  if (d < .4) return;
  const q = mobil && R.zona.antar ? R.zona.antar(P.x, P.z, t, titikAntar) : t;
  const dx = q.x - P.x, dz = q.z - P.z, l = Math.hypot(dx, dz) || 1, v = Math.min((mobil ? 7 : 3.2) * dt, l), h = Math.atan2(dx, dz);
  const lama = mobil ? st.heading : P.yaw, arah = lama + clamp(wrap(h - lama), -4 * dt, 4 * dt);
  P.x += dx / l * v; P.z += dz / l * v;
  if (mobil) { st.x = P.x; st.z = P.z; st.heading = arah; }
  else { P.yaw = arah; if (P.grounded) P.y = groundAt(P.x, P.z, .5); P.vx = P.vz = 0; }
}

function pesta() {
  const def = M.def;
  Object.assign(M, {fase: 'pesta', st: null, t: 0, n: 0, diam: true, help: 0});
  M.bintang = M.wrong === 0 ? 3 : M.wrong <= 2 ? 2 : 1;
  // misi dengan rekor sendiri (pesawat) tidak memakai stiker dan bintang misi kota
  if (def.rekor) def.rekor(M.bintang);
  else {
    catatMisi(def.id, def.stiker);
    // zona selain kota punya tempat stiker dan rekornya sendiri
    if (R.zona.stiker) R.zona.stiker(def);
    else { hud.stiker(simpanan().stiker, def.stiker); R.hooks.bintang(def.bintang, M.bintang); }
  }
  R.hooks.sound('win');
  hud.pilih(null); hud.lampu(''); cam.lihat = null; cam.ox = cam.oz = 0;
  // antrean lama dibuang: pesan penutup yang terakhir terdengar dan tampil
  S.queue = null; S.sayT = 0; M.puji = null; M.antar = false;
  if (def.selesai) say(def.selesai.say, def.selesai.text, 3);
  S.wave = 4;
}

// bereskan semuanya; dipakai saat selesai, "Selesai dulu", pindah zona, dan stop
function usai(diam) {
  if (M.fase === 'sepi') return;
  const def = M.def, z = R.zona, v = z.kendaraan.find(k => k.id === def.kendaraan);
  cam.lihat = null; cam.ox = cam.oz = 0; hud.lampu(''); M.antar = false; M.puji = null;
  M.fase = 'sepi'; M.st = null; M.diam = false; M.tahan = false; input.tahan = false; M.jarak = def.id;
  if (def.bereskan) def.bereskan(z.alat, M.bag);
  if (S.mode === 'car') turunkan(S.kend.st.x, S.kend.st.z);
  if (v) pulangkan(v);
  if (M.par) { v.par = M.par; M.par = null; }
  S.dalamMisi = false;
  if (z.misiUsai) z.misiUsai(def);
  hud.misi(null); hud.pilih(null);
  if (!diam && !def.udara) hud.flash();
  M.def = M.bag = M.langkah = null;
}
export function batal(diam) {
  if (M.fase === 'sepi') return;
  if (!diam) { S.queue = null; S.sayT = 0; }
  usai(diam);
  if (!diam) say('Oke, sudah dulu. Kamu bisa main lagi kapan saja.', '👋 Selesai!', 3);
}
export function mulaiSesiMisi() { M.jarak = ''; M.ajak = null; }

// tujuan panah petunjuk selama misi
export function tujuanMisi(o) {
  const s = M.st;
  o.tampil = false;
  if (M.fase !== 'main' || !s) return o;
  let t = s.tunjuk || null;
  if (!t && (s.jenis === 'pergi' || s.jenis === 'tahan' && s.x !== undefined || s.jenis === 'patuh')) t = s;
  if (s.jenis === 'antar') t = !M.bawa ? s.benda : M.help >= 3 || s.tunjukBenar ? s.tujuan.find(q => q.warna === s.benda.warna) : null;
  if (t) { o.x = t.x; o.z = t.z; o.y = t.y || 4.6; o.tampil = !(M.diam && s.jenis !== 'patuh'); }
  return o;
}
export function keadaanMisi() {
  if (M.fase === 'sepi') return null;
  const s = M.st;
  return {id: M.def.id, fase: M.fase, step: M.i, round: s ? s.ronde || 1 : 0, wrong: M.wrong, help: M.help, jenis: s ? s.jenis : '', diam: M.diam,
    target: s ? (s.jenis === 'antar' ? (M.bawa ? s.tujuan.find(q => q.warna === s.benda.warna) : s.benda) : s.x !== undefined ? {x: s.x, z: s.z} : null) : null,
    benar: s && s.jenis === 'pilih' ? s.opsi.findIndex(o => o.n === s.benar) : -1, bintang: M.fase === 'pesta' ? M.bintang : 0, tolong: M.tolong,
    panah: s && s.tunjuk ? {x: s.tunjuk.x, z: s.tunjuk.z} : null};
}

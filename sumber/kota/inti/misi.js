// Mesin misi: sepi -> main -> pesta -> sepi. Antarmuka misi: lihat src/misi/README di ARSITEKTUR.md.
import {Group,Mesh,MeshBasicMaterial} from 'three';
import {Bld} from '../geo.js';
import {R,S,P,cam,input,pulangkan} from './keadaan.js';
import {TAU,WORDS,clamp} from './util.js';
import {say,tone,utter,engineOff} from './suara.js';
import * as hud from './hud.js';
import {freeSpot,groundAt} from './tabrak.js';
import {catatMisi,simpanan} from './simpan.js';

export const M = {fase: 'sepi', def: null, bag: null, langkah: null, i: -1, st: null, t: 0, n: 0, wrong: 0, help: 0, idle: 0, lama: 0, jeda: 0, kunci: 0,
  diam: false, tahan: false, bawa: false, umur: 0, cekT: 0, cekX: 0, cekZ: 0, dorong: 0, tolong: 0, lolos: false, paksa: 0, dihitung: false, bintang: 0, jarak: '', par: null, ajak: null};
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
    waktu: () => S.t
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

export function mulai(def) {
  if (M.fase !== 'sepi' || !def) return;
  const z = R.zona;
  if (S.mode === 'car') turunkan(S.kend.st.x, S.kend.st.z);
  for (const v of z.kendaraan) if (v.bebas) pulangkan(v);
  Object.assign(M, {fase: 'main', def, bag: z.bag[def.id], i: -1, t: 0, wrong: 0, help: 0, idle: 0, lama: 0, jeda: 0, diam: false, tahan: false, par: null, tolong: 0});
  S.dalamMisi = true; S.queue = null; S.sayT = 0; S.hello = null; S.left = null;
  hud.flash();
  if (z.misiMulai) z.misiMulai(def);
  if (def.kendaraan) {
    const v = z.kendaraan.find(k => k.id === def.kendaraan);
    if (def.par) { M.par = v.par; v.par = {...v.par, ...def.par}; }
    naikkan(v, def.mulai);
  } else turunkan(def.mulai.x, def.mulai.z, def.mulai.h);
  M.langkah = def.siapkan(acak, z.alat, M.bag);
  tone(520, .15, 'triangle', .16, 780); tone(780, .2, 'triangle', .16, 1040, .16);
  lanjut();
}

function lanjut() {
  const s = M.langkah[++M.i];
  M.jeda = 0;
  if (!s) return pesta();
  M.st = s; M.t = 0; M.n = 0; M.help = 0; M.idle = 0; M.lama = 0; M.diam = false; M.bawa = false; M.lolos = false; M.paksa = 0; M.dihitung = false; M.umur = 0; M.cekT = 0; M.cekX = P.x; M.cekZ = P.z; M.dorong = 0;
  if (s.saatMulai) s.saatMulai(R.zona.alat, M.bag);
  if (s.say) { say(s.say, s.text, 2); S.hintSay = s.say; }
  hud.misi({ronde: s.ronde || 1, dari: M.langkah.reduce((a, b) => Math.max(a, b.ronde || 1), 1)});
  if (s.jenis === 'pilih') { M.kunci = S.t + .5; hud.pilih(s.opsi, pilihKe); } else hud.pilih(null);
}

function selesaiLangkah() {
  const s = M.st;
  if (s.saatSelesai) s.saatSelesai(R.zona.alat, M.bag);
  if (s.puji) say(s.puji.say, s.puji.text, 3);
  hud.pilih(null);
  M.diam = true; M.tahan = false; input.tahan = false;
  M.jeda = s.sesudah !== undefined ? s.sesudah : s.puji ? 1.8 : .5;
  M.st = null;
}

// bantuan makin jelas; salah = true menambah hitungan salah
function bantu(salah) {
  if (salah) M.wrong++;
  M.help = Math.min(3, M.help + 1); M.idle = 0;
  // pada 'tahan', lama = kemajuan menahan: tidak boleh hilang karena bantuan
  if (M.st.jenis !== 'tahan') M.lama = 0;
  const s = M.st, b = s.bantu && s.bantu[M.help - 1];
  if (b) say(b.say || b, b.text || s.text, 3); else say(s.say, s.text, 2);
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
  if (!s) { M.jeda -= dt; if (M.jeda <= 0) lanjut(); return; }
  M.t += dt;
  if (s.langkah) s.langkah(dt, alat, M.bag);
  if (mag && !M.diam) M.idle = 0; else M.idle += dt;
  if (!M.diam && (s.jenis === 'pergi' || s.jenis === 'antar' || s.jenis === 'patuh' || (s.jenis === 'tahan' && s.x !== undefined))) tolong(dt, mag, s);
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
      const jeda = s.jeda || 1.1, awal = s.awal !== undefined ? s.awal : 1.4;
      if (M.n < s.n && M.t >= awal + M.n * jeda) {
        const k = M.n++;
        if (s.tiap) s.tiap(k, alat, M.bag);
        const kata = WORDS[(s.dari || 0) + k];
        hud.big(String((s.dari || 0) + k + 1)); utter(kata + '!', kata + '!', 3); tone(520 + k * 80, .2, 'square', .08);
      } else if (M.n >= s.n && M.t >= awal + s.n * jeda) return selesaiLangkah();
      return;
    }
    case 'pilih': M.diam = true; break;
    case 'tahan': {
      const dekat = s.x === undefined || jarakKe(s) <= (s.r || 4);
      M.diam = dekat && s.x !== undefined;
      const aktif = M.tahan && dekat;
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
        if (!t) M.paksa = 0;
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
      if (M.diam && mag) { M.paksa += dt; if (M.paksa > 1.5 && !M.dihitung) { M.dihitung = true; if (s.saatSalah) s.saatSalah(alat, M.bag); bantu(true); } }
      if (M.diam) M.idle = 0;
      if (M.lolos && jarakKe(s) <= (s.r || 3.5)) return selesaiLangkah();
      break;
    }
    case 'tunggu': {
      if (s.diam !== false) M.diam = true;
      M.idle = 0;
      if (s.sampai ? s.sampai(alat, M.bag) : M.t >= s.t) return selesaiLangkah();
      break;
    }
  }
  M.lama += s.jenis === 'pergi' || s.jenis === 'antar' ? dt : 0;
  if (M.idle > 12 || (M.lama > 30 && (s.jenis === 'pergi' || s.jenis === 'antar'))) bantu(false);
}

// Tidak ada kegagalan: kendaraan tersangkut (didorong 4 dtk tanpa berpindah) atau langkah yang lewat 90 dtk
// diantar Tara ke tujuan langkah
function tolong(dt, mag, s) {
  M.umur += dt; M.cekT += dt;
  if (mag > .3) M.dorong += dt;
  let macet = false;
  if (M.cekT >= 4) {
    macet = S.mode === 'car' && M.dorong > 3 && Math.hypot(P.x - M.cekX, P.z - M.cekZ) < 1.2;
    M.cekT = M.dorong = 0; M.cekX = P.x; M.cekZ = P.z;
  }
  if (!macet && M.umur < 90) return;
  const t = s.jenis === 'antar' ? (M.bawa ? s.tujuan.find(q => q.warna === s.benda.warna) : s.benda) : s.jenis === 'patuh' && !M.lolos ? s.garis : s;
  M.umur = M.cekT = M.dorong = 0; M.tolong++;
  if (s.jenis === 'antar') M.lolos = false;
  if (S.mode === 'car') { const st = S.kend.st; st.x = P.x = t.x; st.z = P.z = t.z; st.speed = 0; } else { P.x = t.x; P.z = t.z; P.y = groundAt(t.x, t.z, .5); P.vx = P.vz = 0; }
  S.cut = true; hud.flash();
  say('Tara bantu, ya. Sudah dekat!', '✨ Dibantu Tara', 3);
}

function pesta() {
  const def = M.def;
  Object.assign(M, {fase: 'pesta', st: null, t: 0, n: 0, diam: true, help: 0});
  M.bintang = M.wrong === 0 ? 3 : M.wrong <= 2 ? 2 : 1;
  catatMisi(def.id, def.stiker);
  hud.stiker(simpanan().stiker, def.stiker);
  R.hooks.bintang(def.bintang, M.bintang);
  R.hooks.sound('win');
  hud.pilih(null);
  if (def.selesai) say(def.selesai.say, def.selesai.text, 3);
  S.wave = 4;
}

// bereskan semuanya; dipakai saat selesai, "Selesai dulu", pindah zona, dan stop
function usai(diam) {
  if (M.fase === 'sepi') return;
  const def = M.def, z = R.zona, v = z.kendaraan.find(k => k.id === def.kendaraan);
  M.fase = 'sepi'; M.st = null; M.diam = false; M.tahan = false; input.tahan = false; M.jarak = def.id;
  if (def.bereskan) def.bereskan(z.alat, M.bag);
  if (S.mode === 'car') turunkan(S.kend.st.x, S.kend.st.z);
  if (v) pulangkan(v);
  if (M.par) { v.par = M.par; M.par = null; }
  S.dalamMisi = false;
  if (z.misiUsai) z.misiUsai(def);
  hud.misi(null); hud.pilih(null);
  if (!diam) hud.flash();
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
  if (s.jenis === 'antar') t = !M.bawa ? s.benda : M.help >= 3 ? s.tujuan.find(q => q.warna === s.benda.warna) : null;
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

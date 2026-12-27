// Hitung mundur, terbang, pemandangan angkasa, dan mendarat
import {Color} from 'three';
import {makeSpace} from '../space.js';
import {buatSumber} from './sumber.js';
import {PI,TAU,clamp,smooth,WORDS} from './util.js';
import {say,tone,utter} from './suara.js';
import {big,flash,pilih} from './hud.js';
import {muat,pasang,pasangKosong,lepas,terapkanLangit,pemanas,tahanProgram} from './zona.js';
import {mulaiSesiMisi,bicara} from './misi.js';
import {TUJUAN} from '../icons.js';
import {masukZona} from './keadaan.js';
import {stepCamera} from './kamera.js';
import {R,P,S,cam} from './keadaan.js';

const angkasa = buatSumber();
const dayBg = new Color(), duskBg = new Color(), nightBg = new Color();
export function startRocket() {
  // joystick yang sedang ditahan tidak dilepas: setelah mendarat langsung aktif lagi
  S.mode = 'rocket'; S.kend = null; S.actLock = 1; R.ghost.visible = false;
  S.rk = {phase: 'wait', said: false, t: 0, air: 0, n: 4, canSkip: false, line: 0, noise: 0, reduce: R.reduced};
  P.vx = P.vy = P.vz = 0; R.kid.g.visible = false; R.ui.horn.hidden = true;
  R.ui.stage.classList.add('flying');
  // mobil yang diparkir di landasan dipinggirkan dulu
  const PAD = R.zona.landasan, pk = PAD.parkir;
  for (const v of R.zona.kendaraan) if (v.bebas && Math.hypot(v.st.x - PAD.x, v.st.z - PAD.z) < 8) { flash(); Object.assign(v.st, {x: pk.x, z: pk.z, heading: pk.h, speed: 0}); }
  const k = S.rk;
  // Bulan hanya ditawarkan bila halaman induk memintanya (hooks.jelajah); bundel Bulan dimuat lebih awal di latar
  k.dari = R.zona.id; k.jelajah = !!R.hooks.jelajah && k.dari === 'kota';
  if (k.jelajah) muat('bulan').catch(() => {});
  buatAngkasa();
  S.sayT = 0; S.queue = null; S.hello = null;
  say('Masuk roket! Siap-siap.', '🚀 Siap!', 3, () => { k.said = true; });
}
export function skipRocket() {
  const k = S.rk;
  if (k.phase !== 'up' && k.phase !== 'space') return;
  k.canSkip = false; flash();
  if (k.dari === 'bulan') { if (k.phase === 'up') keAngkasa(k); k.lewati = true; }
  else if (k.jelajah) { if (k.phase === 'up') keAngkasa(k); tawarkan(k); }
  else turunkan(k);
}
function turunkan(k) { k.phase = 'down'; k.t = 0; enterCity(); }
function keAngkasa(k) {
  k.phase = 'space'; k.t = 0; R.parts.clear();
  R.zona.tampil(false); R.space.g.visible = true; skyMix(1);
  R.space.moon.scale.setScalar(1);
  // pulang dari Bulan: Bulan dilepas, lalu kota dibangun sedikit demi sedikit di balik adegan terbang
  if (k.dari === 'bulan') { k.bangun = bangunZona('kota'); }
}
// langkah demi langkah: lepas zona, rakit kota per bagian, pasang, lalu unggah ke GPU sekelompok-sekelompok
function* bangunZona(id) {
  lepas(); pasangKosong();
  yield;
  const dunia = yield* pasang.bertahap(id);
  yield;
  lepas(); pasang(id, dunia); siapkanZona(); R.zona.tampil(false);
  yield;
  yield* pemanas();
}
function siapkanZona() {
  const rk = S.rk;
  masukZona(); mulaiSesiMisi();
  if (R.zona.sesi) R.zona.sesi();
  Object.assign(S, {mode: 'rocket', rk, actLock: 1});
  P.vx = P.vy = P.vz = 0; R.kid.g.visible = false;
  R.rocket.g.position.set(R.zona.landasan.x, 0, R.zona.landasan.z);
}
function tawarkan(k) {
  k.phase = 'pilih'; k.t = 0; k.sunyi = 0; k.ulang = false;
  const opsi = [{n: 'bulan', svg: TUJUAN.bulan, label: 'Terbang ke Bulan'}, {n: 'kota', svg: TUJUAN.kota, label: 'Pulang ke kota'}];
  pilih(opsi, pilihTujuan, 'tujuan');
  say('Mau ke mana? Tekan gambar Bulan. Atau gambar rumah untuk pulang.', 'Bulan atau rumah?', 3);
}
export function pilihTujuan(i) {
  const k = S.rk;
  if (!R.running || R.paused || !k || k.phase !== 'pilih' || k.t < .5 || i > 1) return;
  pilih(null); R.hooks.sound('correct');
  if (i === 1) { say('Ayo pulang ke kota.', '🏠 Pulang!', 3); k.line = 4; return turunkan(k); }
  k.phase = 'menuju'; k.t = 0; k.siap = false; k.gagal = false; k.dirakit = false;
  say('Ke Bulan! Pegangan, ya.', '🌕 Ke Bulan!', 3);
  muat('bulan').then(() => { k.siap = true; }, () => { k.gagal = true; });
}
function mendaratDiBulan(k) {
  flash();
  R.space.g.visible = false; R.rocket.g.rotation.set(0, 0, 0);
  terapkanLangit();
  k.phase = 'down'; k.t = 0; k.line = 3; R.zona.tampil(true);
}
// adegan angkasa hanya ada selama terbang
function buatAngkasa() { if (!R.space) { R.space = makeSpace(); angkasa.pohon(R.space.g); R.scene.add(R.space.g); } }
export function lepasAngkasa() { if (R.space) { tahanProgram(); R.scene.remove(R.space.g); angkasa.lepas(); R.space = null; } }
export function enterCity() { R.zona.tampil(true); if (R.space) R.space.g.visible = false; R.rocket.g.rotation.set(0, 0, 0); }
export function skyMix(k) {
  // 0 = siang, 1 = luar angkasa
  const L = R.zona.langit, scene = R.scene;
  // zona berlangit tetap (Bulan): tidak ada siang
  if (L.tetap) return;
  dayBg.set(L.bg); duskBg.set(L.senja); nightBg.set(L.malam);
  if (k < .5) scene.background.copy(dayBg).lerp(duskBg, k * 2); else scene.background.copy(duskBg).lerp(nightBg, k * 2 - 1);
  L.kubah.material.opacity = clamp(1 - k * 1.8, 0, 1); L.kubah.visible = k < .56;
  scene.fog.near = L.dekat + k * 300; scene.fog.far = L.jauh + k * 600; scene.fog.color.copy(scene.background);
}
export function smoke(dt, y, spread) {
  const PAD = R.zona.landasan;
  // di Bulan tidak ada asap: hanya debu dekat tanah yang terlempar lalu jatuh
  if (R.zona.langit.tetap) {
    if (y < 3) for (let i = 0; i < 2; i++) { const a = Math.random() * TAU; R.parts.emit('#e4e6ee', PAD.x + Math.cos(a) * 1.5, .25, PAD.z + Math.sin(a) * 1.5, Math.cos(a) * 5, 1.5, Math.sin(a) * 5, .18, .6, 6); }
    return;
  }
  S.emit += dt * 34;
  while (S.emit >= 1) {
    S.emit--;
    const a = Math.random() * TAU, v = 1 + Math.random() * spread;
    R.parts.emit(Math.random() < .3 ? '#ffd9a0' : '#fff', PAD.x + Math.cos(a) * .7, Math.max(.4, y), PAD.z + Math.sin(a) * .7, Math.cos(a) * v, y < 4 ? .4 : -3, Math.sin(a) * v, .5 + Math.random() * .6, 1.5);
  }
}
export function stepRocket(dt) {
  const k = S.rk, short = k.reduce, {rocket, camera, space, parts, hooks} = R;
  let PAD = R.zona.landasan;
  k.t += dt;
  // satu atau beberapa potongan pembangunan kota per langkah, paling banyak beberapa milidetik
  if (k.bangun && k.bangun.next().done) k.bangun = null;
  const g = rocket.g;
  let cx, cy, cz, lx, ly, lz;
  // hitung mundur menunggu ucapan "Siap-siap" selesai
  if (k.phase === 'wait' && ((k.said && k.t > 1) || k.t > (hooks.muted() ? 1 : 2.4))) { k.phase = 'count'; k.t = 0; }
  if (k.phase === 'wait') {
    g.position.set(PAD.x, 0, PAD.z);
    cx = PAD.x + 7; cy = 4.5; cz = PAD.z + 17; lx = PAD.x; ly = 4.8; lz = PAD.z;
  } else if (k.phase === 'count') {
    const n = 3 - Math.floor(k.t - .5);
    if (k.t >= .5 && n < k.n && n >= 1) { k.n = n; big(String(n)); utter(WORDS[n - 1], '', 3); tone(520, .25, 'square', .1); }
    g.position.set(PAD.x + (short || k.t < 1.5 ? 0 : Math.sin(k.t * 55) * .04), 0, PAD.z);
    if (k.t > 2.2) smoke(dt, .5, 4);
    cx = PAD.x + 7; cy = 4.5; cz = PAD.z + 17; lx = PAD.x; ly = 4.8; lz = PAD.z;
    if (k.t >= 3.5) { k.phase = 'up'; k.t = 0; S.launched = true; utter('Meluncur!', '🚀 Meluncur!', 3); tone(90, 1.6, 'sawtooth', .12, 260); hooks.sound('launch'); R.zona.meluncur(); }
    rocket.flame.visible = k.t > 2.6 || k.phase === 'up';
  } else if (k.phase === 'up') {
    const D = short ? 2.2 : 3.6, u = k.t / D, y = u * u * 62;
    g.position.set(PAD.x, y, PAD.z); rocket.flame.visible = true;
    smoke(dt, y - .3, 2);
    skyMix(smooth((u - .25) / .75));
    cx = PAD.x + 9; cy = 3 + y * .8; cz = PAD.z + 19 + u * 3; lx = PAD.x; ly = y + 3.5; lz = PAD.z;
    if (k.t >= D) { flash(); keAngkasa(k); }
  } else if (k.phase === 'space' || k.phase === 'pilih' || k.phase === 'menuju') {
    const D = short ? 5 : 8.6, u = k.phase === 'space' ? k.t / D : 1, narrow = Math.min(1, camera.aspect * 1.05), T = k.phase === 'space' ? k.t : D + k.t;
    g.position.set(Math.sin(T * .9) * .5 * narrow, short ? 0 : Math.sin(T * 1.7) * .25, 0); g.rotation.z = -.22 * narrow + Math.sin(T * .8) * .05;
    rocket.flame.visible = true;
    const e = smooth(u), m = (u - .12) / .62, q = (u - .45) / .6;
    if (k.dari === 'bulan') {
      // pulang: Bumi membesar, Bulan menjauh
      space.earth.position.set((-4 + e * 2) * narrow, -34 + e * 14, -50 + e * 36); space.earth.scale.setScalar(.6 + e * .5);
      space.moon.position.set((7 + e * 5) * narrow, 9 + e * 16, -9 - e * 30); space.ringed.position.set(-14 * narrow, 30, -60);
    } else {
      space.earth.position.set((-5 - e * 3) * narrow, -17 - e * 4, -8 - e * 40); space.earth.scale.setScalar(1 - e * .35);
      space.moon.position.set((9.5 + m) * narrow, 24 - m * 38, -9);
      space.ringed.position.set((-12 + q * 2) * narrow, 34 - q * 32, -24);
    }
    space.earth.rotation.y = T * .15; space.moon.rotation.y = T * .2; space.ringed.rotation.y = T * .25;
    cx = Math.sin(u * 1.1 - .5) * (short ? 2 : 6); cy = 4; cz = 23; lx = 0; ly = 4.2; lz = 0;
    if (k.phase === 'space') {
      if (k.dari === 'bulan') {
        if (k.line < 2 && u > .06) { k.line = 2; say('Lihat, itu Bumi! Dari Bulan, Bumi tampak biru.', '🌍 Bumi biru!', 3); }
      } else {
        if (k.line === 0 && u > .06) { k.line = 1; say('Wah, luar angkasa! Itu Bumi, rumah kita.', '🌍 Bumi!', 3); }
        if (k.line === 1 && u > .42) { k.line = 2; say('Itu Bulan! Besar sekali.', '🌕 Bulan!', 3); }
        if (k.line === 2 && u > .72) { k.line = 3; say('Planet bercincin! Indah, ya.', '🪐 Planet cincin!', 3); }
      }
      // ucapan diselesaikan dulu (paling lama 8 dtk tambahan)
      if (k.jelajah) { if (u >= 1 && (!bicara() || k.t > D + 8)) tawarkan(k); }
      else if (!k.bangun && (k.lewati || k.t >= D && (k.dari !== 'bulan' || !bicara() || k.t > D + 8))) { k.phase = 'down'; k.t = 0; flash(); PAD = R.zona.landasan; enterCity(); }
    } else if (k.phase === 'pilih') {
      // Bulan tampak di atas, diam sambil menunggu pilihan
      space.moon.position.set(5 * narrow, 14, -12);
      // waktu memilih baru dihitung setelah ucapan selesai
      if (!bicara()) k.sunyi += dt;
      if (!k.ulang && k.sunyi > 6) { k.ulang = true; say('Mau ke Bulan? Tekan gambar Bulan.', 'Bulan atau rumah?', 3); }
      // diam saja: pulang seperti biasa
      if (k.sunyi > 12 || k.t > 40) { pilih(null); turunkan(k); }
    } else {
      // Bulan mendekat sampai memenuhi layar, lalu mendarat
      const w = smooth(clamp(k.t / 2.6, 0, 1));
      space.moon.position.set((5 - 5 * w) * narrow, 14 - 11 * w, -12 + 14 * w); space.moon.scale.setScalar(1 + w * 1.4);
      if (k.gagal || k.t > 20) { say('Bulan belum bisa dikunjungi sekarang. Kita pulang dulu, ya. Nanti kita coba lagi.', '🏠 Nanti lagi, ya', 3); k.line = 4; k.gagalPulang = true; turunkan(k); }
      else if (k.siap && !k.dirakit) { k.dirakit = true; k.bangun = bangunZona('bulan'); }
      else if (k.dirakit && !k.bangun && k.t >= 2.6 && (!bicara() || k.t > 10)) { mendaratDiBulan(k); PAD = R.zona.landasan; }
    }
  } else {
    const D = short ? 3 : 4.6, u = clamp(k.t / D, 0, 1), y = 42 * (1 - u) * (1 - u);
    g.position.set(PAD.x, y, PAD.z); rocket.flame.visible = u < .96;
    if (u < .96) smoke(dt * .7, y - .3, y < 4 ? 5 : 1.5);
    skyMix(1 - smooth(u * 1.5));
    cx = PAD.x + 6; cy = 7 + y * .75; cz = PAD.z + 20; lx = PAD.x; ly = y * .9 + 3.5; lz = PAD.z;
    if (k.line < 4) { k.line = 4; const t = R.zona.mendarat || {say: 'Sekarang kita pulang. Pelan-pelan, ya.', text: '🏠 Pulang!'}; say(t.say, t.text, 3); }
    if (u >= 1) return endRocket();
  }
  if (k.phase === 'up' || k.phase === 'space') { k.air += dt; k.canSkip = k.air > 6 && !k.lewati; }
  else k.canSkip = false;
  k.noise -= dt;
  if (rocket.flame.visible && k.noise <= 0) { k.noise = 1; hooks.sound('launch'); }
  rocket.flame.scale.set(1, 1 + Math.sin(S.t * 40) * (short ? .03 : .12), 1);
  const narrow = camera.aspect < .8 ? 1.12 : 1;
  camera.position.set(cx * narrow, cy, lz + (cz - lz) * narrow);
  camera.lookAt(lx, ly, lz);
}
export function endRocket() {
  const PAD = R.zona.landasan, {rocket, parts, hooks} = R;
  // sesudah gagal ke Bulan, sapaan antre agar pesan gagalnya terdengar utuh
  const pri = S.rk.gagalPulang ? 2 : 3;
  S.mode = 'walk'; S.rk = null; S.actLock = 1.2;
  rocket.g.position.set(PAD.x, 0, PAD.z); rocket.flame.visible = false; skyMix(0); enterCity();
  Object.assign(P, {x: PAD.x, y: .22, z: PAD.z + PAD.turun, yaw: 0, vx: 0, vy: 0, vz: 0, grounded: true});
  cam.yaw = PI; stepCamera(0, 0, 0, true);
  R.kid.g.visible = true; S.wave = 2.5;
  R.ui.stage.classList.remove('flying');
  hooks.sound('win');
  const sambut = R.zona.sambutan || {say: 'Selamat datang kembali! Kamu astronot hebat!', text: '🎉 Hebat!'};
  say(sambut.say, sambut.text, pri);
  for (let i = 0; i < 40; i++) parts.emit(['#ffd21f', '#ff6b9d', '#35b4ff', '#7ed957'][i % 4], P.x, 3, P.z, (Math.random() - .5) * 8, 3 + Math.random() * 6, (Math.random() - .5) * 8, .18, 1.6, 9);
  R.zona.pulang();
  lepasAngkasa();
}

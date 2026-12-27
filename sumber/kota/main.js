import {WebGLRenderer,Scene,PerspectiveCamera,HemisphereLight,DirectionalLight,Fog,Color,Object3D} from 'three';
import {buildWorld,solids,eaves,faders,sights,STAR_SPOTS,PAD,WASH,ROAD,ROAD_R,LIMIT,FENCE} from './world.js';
import {makeKid,makeCar,makeRocket,makeBlobs,makeStars,makeParticles,makeArrows,makeGhost} from './actors.js';
import {makeSpace} from './space.js';
import {ICONS} from './icons.js';

const PI = Math.PI, TAU = PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const ease = (k, dt) => 1 - Math.exp(-k * dt);
const smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const R_KID = .45, R_CAR = 1.3;
const WORDS = ['Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh'];

let renderer = null, lost = false, scene, camera, world, kid, car, rocket, blobs, stars, parts, arrows, ghost, space, built = false;
const occ = [];
let sayId = 0;
let hooks, el, ui = {}, offs = [], raf = 0, lastT = 0, running = false, paused = false, ro = null;
const dummy = new Object3D(), dayBg = new Color('#cdefff'), duskBg = new Color('#6a4fb8'), nightBg = new Color('#0b1035');

// ── keadaan permainan ──
let S;
const P = {x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, grounded: true};
const C = {x: 0, z: 0, heading: 0, speed: 0, spin: 0, roll: 0, pitch: 0, steer: 0};
const cam = {rate: 0, yaw: PI, pitch: .42, dist: 9, tx: 0, ty: 1.3, tz: 12};
const input = {x: 0, y: 0, jx: 0, jy: 0, keys: new Set(), joyId: null, ax: 0, ay: 0};

function reset() {
  S = {mode: 'walk', t: 0, got: 0, stars: STAR_SPOTS.map(([x, z, h]) => ({x, y: h + 1.1, z, got: false, pop: 0})), drove: false, launched: false,
    action: 'jump', actLock: 0, coyote: 0, jumpBuf: 0, idle: 0, play: 0, nextBreak: 600, walk: 0, wave: 2.2, squash: 0, step: 0,
    safeX: 0, safeZ: 12, sayT: 0, sayPri: 0, queue: null, hello: null, hint: '', hintSay: '', goal: 'stars', drivenFrom: 0, inWash: false, sparkle: 0, saw: sights.map(() => false),
    splashT: 0, left: null, moved: false, tapped: false, demo: 0, tapUntil: 0, rk: null, emit: 0, bumpAt: 0, honkAt: 0, savedStars: 0, nearCarTold: false, nearPadTold: ''};
  Object.assign(P, {x: 0, y: 0, z: 11, vx: 0, vy: 0, vz: 0, yaw: PI, grounded: true});
  Object.assign(C, {x: 4.2, z: 5.6, heading: PI, speed: 0, spin: 0, roll: 0, pitch: 0, steer: 0});
  Object.assign(cam, {rate: 0, yaw: PI, pitch: .42, dist: 9, tx: P.x, ty: 1.3, tz: P.z});
}

// ── suara ──
let engine = null;
function tone(f, dur, type = 'sine', vol = .15, to = 0, delay = 0) {
  if (!hooks || hooks.muted()) return;
  const a = hooks.audio(); if (!a) return;
  const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + .02);
}
function engineSet(level, speed) {
  if (!engine) {
    if (!level || hooks.muted()) return;
    const a = hooks.audio(); if (!a) return;
    const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain();
    o.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 320; g.gain.value = 0;
    o.connect(f); f.connect(g); g.connect(a.destination); o.start();
    engine = {o, g, a};
  }
  engine.g.gain.setTargetAtTime(hooks.muted() ? 0 : level, engine.a.currentTime, .08);
  engine.o.frequency.setTargetAtTime(55 + speed * 7, engine.a.currentTime, .1);
}
function engineOff() { if (engine) { try { engine.g.gain.value = 0; engine.o.stop(); engine.o.disconnect(); engine.g.disconnect(); } catch (e) {} engine = null; } }

// Satu suara pada satu waktu. pri: 1 = celetukan/hitungan, 2 = petunjuk, 3 = peristiwa (roket, Byur).
// Ucapan yang lebih penting memotong; petunjuk setara atau kurang penting antre (hanya satu).
function say(text, short, pri = 2, done) {
  if (S.sayT > 0 && (pri < S.sayPri || (pri === S.sayPri && pri === 2))) {
    if (!S.queue || pri >= S.queue.pri) S.queue = {text, short, pri, done};
    return;
  }
  utter(text, short, pri, done);
}
function utter(text, short, pri, done) {
  const id = ++sayId;
  S.sayT = hooks.muted() ? 1 : Math.min(7, .7 + text.length * .07); S.sayPri = pri;
  if (short) { S.hint = short; S.hintSay = text; ui.sayText.textContent = short; ui.say.classList.remove('pop'); void ui.say.offsetWidth; ui.say.classList.add('pop'); }
  hooks.say(text, false, () => { if (id !== sayId) return; S.sayT = Math.min(S.sayT, .25); if (done) done(); });
}
const chatter = (text, short) => { if (S.sayT <= 0) say(text, short, 1); };

const keyboardOnly = () => window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
function goalHint() {
  const move = keyboardOnly() ? 'Tekan tombol panah' : 'Geser jarimu';
  switch (S.goal) {
    case 'stars': return S.got ? ['Cari bintang lagi! Ikuti panah.', '⭐ Cari bintang!'] : [`Ayo cari bintang! ${move}, ikuti panah kuning.`, '⭐ Cari bintang!'];
    case 'car': return ['Ayo naik mobil merah! Ikuti panah.', '🚗 Naik mobil!'];
    case 'rocket': return S.mode === 'car' ? ['Jalan ke roket, yuk! Ikuti panah.', '🚀 Ke roket!'] : ['Ayo ke roket besar! Ikuti panah.', '🚀 Ke roket!'];
    default: return ['Hebat! Sekarang bebas jalan-jalan.', '🎉 Bebas main!'];
  }
}
function updateGoal(speak) {
  const g = S.got < 5 ? 'stars' : !S.drove ? 'car' : !S.launched ? 'rocket' : S.got < 10 ? 'stars' : 'free';
  if (g === S.goal) return;
  S.goal = g;
  if (speak) { const [s, t] = goalHint(); say(s, t); }
}
function saveStars() {
  const n = S.got >= 5 ? (S.drove ? (S.launched ? 3 : 2) : 1) : 0;
  if (n > S.savedStars) { S.savedStars = n; hooks.setStars(n); }
}
function hud() {
  ui.stars.innerHTML = S.got < 5 ? '<b>' + '★'.repeat(S.got) + '</b>' + '★'.repeat(5 - S.got) : `<b>★</b> ${S.got}`;
  ui.stars.setAttribute('aria-label', `${S.got} bintang`);
}

// ── tabrakan ──
const hit = {nx: 0, nz: 0, x: 0, z: 0, n: false};
// Dorong lingkaran keluar dari kotak
function pushOut(x, z, r, s) {
  const cx = clamp(x, s.x0, s.x1), cz = clamp(z, s.z0, s.z1);
  let dx = x - cx, dz = z - cz, d = dx * dx + dz * dz;
  if (d >= r * r) return false;
  if (d > 1e-8) { d = Math.sqrt(d); hit.nx = dx / d; hit.nz = dz / d; hit.x = cx + hit.nx * r; hit.z = cz + hit.nz * r; }
  else {
    const l = x - s.x0, rr = s.x1 - x, t = z - s.z0, b = s.z1 - z, m = Math.min(l, rr, t, b);
    hit.nx = m === l ? -1 : m === rr ? 1 : 0; hit.nz = hit.nx ? 0 : m === t ? -1 : 1;
    hit.x = hit.nx ? (hit.nx < 0 ? s.x0 - r : s.x1 + r) : x; hit.z = hit.nz ? (hit.nz < 0 ? s.z0 - r : s.z1 + r) : z;
  }
  return true;
}
const onPad = (x, z) => (x - PAD.x) ** 2 + (z - PAD.z) ** 2 < 32;
function groundAt(x, z, y) {
  let g = onPad(x, z) ? .22 : 0;
  for (const s of solids) if (s.y1 > g && s.y0 === 0 && s.y1 <= y + .55 && x > s.x0 - .3 && x < s.x1 + .3 && z > s.z0 - .3 && z < s.z1 + .3) g = s.y1;
  return g;
}
function freeSpot(x, z) {
  if (Math.abs(x) > 31.6 || Math.abs(z) > 31.6) return false;
  for (const s of solids) if (s.y0 < 1.5 && s.y1 > .5 && x > s.x0 - .55 && x < s.x1 + .55 && z > s.z0 - .55 && z < s.z1 + .55) return false;
  return true;
}

// ── aksi ──
function currentAction() {
  if (S.splashT > 0) return 'jump';
  if (S.mode === 'car') return 'exit';
  if (S.mode === 'rocket') return 'launch';
  const toPad = Math.hypot(P.x - PAD.x, P.z - PAD.z), toCar = Math.hypot(P.x - C.x, P.z - C.z);
  const pad = toPad < 4.6, near = toCar < 3.1 && P.y < 1.5;
  // baru saja turun di dekat roket: tombol tetap "masuk roket" sampai anak melangkah
  if (S.left && pad && Math.hypot(P.x - S.left.x, P.z - S.left.z) < 1) return 'launch';
  S.left = null;
  // bila keduanya dekat, yang paling menempel yang dipilih
  if (near && (!pad || toCar - 1.65 < toPad - 2.2)) return 'enter';
  return pad ? 'launch' : 'jump';
}
function setIcon() {
  const skip = !(S.mode === 'rocket' && S.rk.canSkip);
  if (ui.skip.hidden !== skip) ui.skip.hidden = skip;
  const k = S.mode === 'rocket' ? 'rocket' : S.action;
  if (ui.act.dataset.k === k) return;
  ui.act.dataset.k = k;
  ui.act.innerHTML = ICONS[k];
  ui.act.setAttribute('aria-label', {jump: 'Lompat', enter: 'Naik mobil', exit: 'Turun dari mobil', launch: 'Masuk roket', rocket: 'Roket terbang'}[k]);
}
function act() {
  if (!running || paused) return;
  S.idle = 0; S.tapped = true;
  if (S.mode === 'rocket' || S.actLock > 0) return;
  S.action = currentAction();
  if (S.action === 'jump') S.jumpBuf = .18;
  else if (S.action === 'enter') enterCar();
  else if (S.action === 'exit') exitCar();
  else startRocket();
}
function enterCar() {
  S.mode = 'car'; S.actLock = .6; C.speed = 0; P.vx = P.vy = P.vz = 0;
  S.drivenFrom = 0;
  tone(300, .16, 'triangle', .18, 600);
  say(S.drove ? 'Brum brum!' : 'Brum brum! Tunjuk arahnya, mobilnya jalan.', '🚗 Brum brum!', S.drove ? 1 : 2);
  ui.horn.hidden = false;
}
function exitCar() {
  let found = false;
  // dekat roket: turun di sisi yang paling dekat dengan roket
  if (Math.hypot(C.x - PAD.x, C.z - PAD.z) < 7.5) {
    let best = 1e9;
    for (let i = 0; i < 24; i++) for (let r = 1.9; r < 2.9; r += .4) {
      const a = i * TAU / 24, x = C.x + Math.sin(a) * r, z = C.z + Math.cos(a) * r, d = Math.hypot(x - PAD.x, z - PAD.z);
      if (d < best && freeSpot(x, z)) { best = d; P.x = x; P.z = z; P.yaw = Math.atan2(PAD.x - x, PAD.z - z); found = true; }
    }
  }
  for (let r = 2.3; r < 9 && !found; r += .7) for (const a of [PI / 2, -PI / 2, PI, PI * .75, -PI * .75, 0, PI / 4, -PI / 4]) {
    const x = C.x + Math.sin(C.heading + a) * r, z = C.z + Math.cos(C.heading + a) * r;
    if (freeSpot(x, z)) { P.x = x; P.z = z; P.yaw = C.heading; found = true; break; }
  }
  if (!found) { P.x = C.x; P.z = C.z; }
  S.mode = 'walk'; S.actLock = .6; C.speed = 0; P.vx = P.vz = 0; P.vy = 3.5; P.y = groundAt(P.x, P.z, .5) + .02; P.grounded = false;
  S.left = Math.hypot(P.x - PAD.x, P.z - PAD.z) < 4.6 ? {x: P.x, z: P.z} : null;
  tone(600, .16, 'triangle', .18, 300);
  if (S.left) { S.nearPadTold = 'walk'; S.sayT = 0; S.queue = null; say('Tekan tombol besar untuk masuk roket!', '🚀 Masuk!'); }
  engineOff();
  ui.horn.hidden = true;
}
function honk() {
  if (!running || paused || S.mode !== 'car' || S.t - S.honkAt < .35) return;
  S.honkAt = S.t; S.idle = 0;
  tone(392, .22, 'square', .09); tone(494, .22, 'square', .09);
  tone(392, .28, 'square', .09, 0, .27); tone(494, .28, 'square', .09, 0, .27);
}

// ── roket ──
function startRocket() {
  // joystick yang sedang ditahan tidak dilepas: setelah mendarat langsung aktif lagi
  S.mode = 'rocket'; S.actLock = 1; ghost.visible = false;
  S.rk = {phase: 'wait', said: false, t: 0, air: 0, n: 4, canSkip: false, line: 0, noise: 0, reduce: hooks.reduced};
  P.vx = P.vy = P.vz = 0; kid.g.visible = false; ui.horn.hidden = true;
  ui.stage.classList.add('flying');
  // mobil yang diparkir di landasan dipinggirkan dulu
  if (Math.hypot(C.x - PAD.x, C.z - PAD.z) < 8) { flash(); Object.assign(C, {x: 9.4, z: -21.8, heading: -PI / 2, speed: 0}); }
  const k = S.rk;
  S.sayT = 0; S.queue = null; S.hello = null;
  say('Masuk roket! Siap-siap.', '🚀 Siap!', 3, () => { k.said = true; });
}
function skipRocket() { const k = S.rk; if (k.phase === 'up' || k.phase === 'space') { k.phase = 'down'; k.t = 0; k.canSkip = false; flash(); enterCity(); } }
function flash() { ui.fade.classList.remove('go'); void ui.fade.offsetWidth; ui.fade.classList.add('go'); }
function enterCity() { world.group.visible = true; car.g.visible = true; stars.visible = true; space.g.visible = false; rocket.g.rotation.set(0, 0, 0); }
function skyMix(k) {
  // 0 = siang, 1 = luar angkasa
  if (k < .5) scene.background.copy(dayBg).lerp(duskBg, k * 2); else scene.background.copy(duskBg).lerp(nightBg, k * 2 - 1);
  world.sky.material.opacity = clamp(1 - k * 1.8, 0, 1); world.sky.visible = k < .56;
  scene.fog.near = 60 + k * 300; scene.fog.far = 170 + k * 600; scene.fog.color.copy(scene.background);
}
function smoke(dt, y, spread) {
  S.emit += dt * 34;
  while (S.emit >= 1) {
    S.emit--;
    const a = Math.random() * TAU, v = 1 + Math.random() * spread;
    parts.emit(Math.random() < .3 ? '#ffd9a0' : '#fff', PAD.x + Math.cos(a) * .7, Math.max(.4, y), PAD.z + Math.sin(a) * .7, Math.cos(a) * v, y < 4 ? .4 : -3, Math.sin(a) * v, .5 + Math.random() * .6, 1.5);
  }
}
function stepRocket(dt) {
  const k = S.rk, short = k.reduce;
  k.t += dt;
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
    if (k.t >= 3.5) { k.phase = 'up'; k.t = 0; S.launched = true; utter('Meluncur!', '🚀 Meluncur!', 3); tone(90, 1.6, 'sawtooth', .12, 260); hooks.sound('launch'); updateGoal(false); saveStars(); }
    rocket.flame.visible = k.t > 2.6 || k.phase === 'up';
  } else if (k.phase === 'up') {
    const D = short ? 2.2 : 3.6, u = k.t / D, y = u * u * 62;
    g.position.set(PAD.x, y, PAD.z); rocket.flame.visible = true;
    smoke(dt, y - .3, 2);
    skyMix(smooth((u - .25) / .75));
    cx = PAD.x + 9; cy = 3 + y * .8; cz = PAD.z + 19 + u * 3; lx = PAD.x; ly = y + 3.5; lz = PAD.z;
    if (k.t >= D) {
      k.phase = 'space'; k.t = 0; flash(); parts.clear();
      world.group.visible = false; car.g.visible = false; stars.visible = false; space.g.visible = true; skyMix(1);
    }
  } else if (k.phase === 'space') {
    const D = short ? 5 : 8.6, u = k.t / D, narrow = Math.min(1, camera.aspect * 1.05);
    g.position.set(Math.sin(k.t * .9) * .5 * narrow, short ? 0 : Math.sin(k.t * 1.7) * .25, 0); g.rotation.z = -.22 * narrow + Math.sin(k.t * .8) * .05;
    rocket.flame.visible = true;
    const e = smooth(u);
    space.earth.position.set((-5 - e * 3) * narrow, -17 - e * 4, -8 - e * 40); space.earth.rotation.y = k.t * .15; space.earth.scale.setScalar(1 - e * .35);
    const m = (u - .12) / .62;
    space.moon.position.set((9.5 + m) * narrow, 24 - m * 38, -9); space.moon.rotation.y = k.t * .2;
    const q = (u - .45) / .6;
    space.ringed.position.set((-12 + q * 2) * narrow, 34 - q * 32, -24); space.ringed.rotation.y = k.t * .25;
    cx = Math.sin(u * 1.1 - .5) * (short ? 2 : 6); cy = 4; cz = 23; lx = 0; ly = 4.2; lz = 0;
    if (k.line === 0 && u > .06) { k.line = 1; say('Wah, luar angkasa! Itu Bumi, rumah kita.', '🌍 Bumi!', 3); }
    if (k.line === 1 && u > .42) { k.line = 2; say('Itu Bulan! Besar sekali.', '🌕 Bulan!', 3); }
    if (k.line === 2 && u > .72) { k.line = 3; say('Planet bercincin! Indah, ya.', '🪐 Planet cincin!', 3); }
    if (k.t >= D) { k.phase = 'down'; k.t = 0; flash(); enterCity(); }
  } else {
    const D = short ? 3 : 4.6, u = clamp(k.t / D, 0, 1), y = 42 * (1 - u) * (1 - u);
    g.position.set(PAD.x, y, PAD.z); rocket.flame.visible = u < .96;
    if (u < .96) smoke(dt * .7, y - .3, y < 4 ? 5 : 1.5);
    skyMix(1 - smooth(u * 1.5));
    cx = PAD.x + 6; cy = 7 + y * .75; cz = PAD.z + 20; lx = PAD.x; ly = y * .9 + 3.5; lz = PAD.z;
    if (k.line < 4) { k.line = 4; say('Sekarang kita pulang. Pelan-pelan, ya.', '🏠 Pulang!', 3); }
    if (u >= 1) return endRocket();
  }
  if (k.phase === 'up' || k.phase === 'space') { k.air += dt; k.canSkip = k.air > 6; }
  else k.canSkip = false;
  k.noise -= dt;
  if (rocket.flame.visible && k.noise <= 0) { k.noise = 1; hooks.sound('launch'); }
  rocket.flame.scale.set(1, 1 + Math.sin(S.t * 40) * (short ? .03 : .12), 1);
  const narrow = camera.aspect < .8 ? 1.12 : 1;
  camera.position.set(cx * narrow, cy, lz + (cz - lz) * narrow);
  camera.lookAt(lx, ly, lz);
}
function endRocket() {
  S.mode = 'walk'; S.rk = null; S.actLock = 1.2;
  rocket.g.position.set(PAD.x, 0, PAD.z); rocket.flame.visible = false; skyMix(0); enterCity();
  Object.assign(P, {x: PAD.x, y: .22, z: PAD.z + 6.4, yaw: 0, vx: 0, vy: 0, vz: 0, grounded: true});
  cam.yaw = PI; stepCamera(0, 0, 0, true);
  kid.g.visible = true; S.wave = 2.5;
  ui.stage.classList.remove('flying');
  hooks.sound('win');
  say('Selamat datang kembali! Kamu astronot hebat!', '🎉 Hebat!', 3);
  for (let i = 0; i < 40; i++) parts.emit(['#ffd21f', '#ff6b9d', '#35b4ff', '#7ed957'][i % 4], P.x, 3, P.z, (Math.random() - .5) * 8, 3 + Math.random() * 6, (Math.random() - .5) * 8, .18, 1.6, 9);
  updateGoal(false); saveStars();
}
function big(t) { ui.big.textContent = t; ui.big.classList.remove('go'); void ui.big.offsetWidth; ui.big.classList.add('go'); }

// ── gerak ──
function readInput() {
  const k = input.keys;
  let x = (k.has('r') ? 1 : 0) - (k.has('l') ? 1 : 0), y = (k.has('d') ? 1 : 0) - (k.has('u') ? 1 : 0);
  if (x || y) { const l = Math.hypot(x, y); x /= l; y /= l; }
  else { x = input.jx; y = input.jy; }
  input.x = x; input.y = y;
}
function stepWalk(dt, mag, rel) {
  if (S.splashT > 0) {
    // sebentar mengapung di air supaya cipratannya terlihat, lalu kembali
    S.splashT -= dt;
    P.y += (-.8 + Math.sin(S.t * 9) * .08 - P.y) * ease(10, dt);
    if (S.splashT <= 0) { P.x = S.safeX; P.z = S.safeZ; P.y = 2.5; P.vy = 0; P.grounded = false; S.cut = true; flash(); }
    return;
  }
  const want = cam.yaw - rel, speed = 6.4 * mag;
  const a = ease(P.grounded ? 11 : 5, dt);
  P.vx += (Math.sin(want) * speed - P.vx) * a; P.vz += (Math.cos(want) * speed - P.vz) * a;
  if (mag) P.yaw += wrap(want - P.yaw) * ease(13, dt);
  const px = P.x, pz = P.z;
  P.x += P.vx * dt; P.z += P.vz * dt;
  // mobil yang diparkir
  if (P.y < 1.5) {
    const dx = P.x - C.x, dz = P.z - C.z, d = Math.hypot(dx, dz), m = R_CAR + R_KID - .15;
    if (d < m && d > .001) { P.x = C.x + dx / d * m; P.z = C.z + dz / d * m; }
  }
  for (const s of solids) if (s.y0 < P.y + 1.6 && s.y1 > P.y + .55 && pushOut(P.x, P.z, R_KID, s)) { P.x = hit.x; P.z = hit.z; }
  // pagar menahan; hanya lompatan yang bisa melewatinya
  if (P.y < .7) {
    if (Math.abs(px) <= LIMIT) P.x = clamp(P.x, -LIMIT, LIMIT);
    if (Math.abs(pz) <= LIMIT) P.z = clamp(P.z, -LIMIT, LIMIT);
  }
  P.x = clamp(P.x, -35.5, 35.5); P.z = clamp(P.z, -35.5, 35.5);

  S.coyote = P.grounded ? .12 : S.coyote - dt;
  S.jumpBuf -= dt;
  if (S.jumpBuf > 0 && S.coyote > 0) {
    P.vy = 9.2; P.grounded = false; S.coyote = 0; S.jumpBuf = 0; S.squash = -.16;
    tone(330, .2, 'sine', .16, 760);
  }
  const g = groundAt(P.x, P.z, P.y);
  if (!P.grounded || g < P.y - .5) { P.grounded = false; P.vy -= 25 * dt; P.y += P.vy * dt; }
  else P.y += (g - P.y) * ease(22, dt);
  if (!P.grounded && P.vy <= 0 && P.y <= g) {
    P.y = g; P.grounded = true; S.squash = Math.min(.22, -P.vy * .018); P.vy = 0;
    for (let i = 0; i < 6; i++) parts.emit('#f1e6cc', P.x, P.y + .15, P.z, Math.cos(i) * 2, .6, Math.sin(i) * 2, .16, .4);
  }
  if (P.grounded) {
    if (Math.abs(P.x) > FENCE + .1 || Math.abs(P.z) > FENCE + .1) splash();
    else if (Math.abs(P.x) < 30 && Math.abs(P.z) < 30 && P.y < .3) { S.safeX = P.x; S.safeZ = P.z; }
  }
}
function splash() {
  for (let i = 0; i < 36; i++) parts.emit(i % 3 ? '#8fdcff' : '#fff', P.x, .2, P.z, (Math.random() - .5) * 7, 3 + Math.random() * 6, (Math.random() - .5) * 7, .28, 1, 14);
  tone(700, .45, 'triangle', .14, 90); hooks.sound('boom');
  say('Byur! Ayo kembali ke kota.', '💦 Byur!', 3);
  S.splashT = 1; P.vx = P.vz = P.vy = 0; P.grounded = false;
}

// Bantuan jalan raya: saat stik lurus ke depan di atas jalan, mobil ikut tikungan
function roadAssist(want, rel) {
  if (Math.abs(rel) > .5) return want;
  const x = C.x + Math.sin(C.heading) * 2.2, z = C.z + Math.cos(C.heading) * 2.2, b = ROAD - ROAD_R;
  let dx = x - clamp(x, -b, b), dz = z - clamp(z, -b, b), d = Math.hypot(dx, dz), nx, nz, off;
  if (d > .001) { nx = dx / d; nz = dz / d; off = d - ROAD_R; }
  else if (Math.abs(x) > Math.abs(z)) { nx = Math.sign(x); nz = 0; off = Math.abs(x) - ROAD; }
  else { nx = 0; nz = Math.sign(z); off = Math.abs(z) - ROAD; }
  if (Math.abs(off) > 3.2) return want;
  let tx = -nz, tz = nx;
  if (tx * Math.sin(C.heading) + tz * Math.cos(C.heading) < 0) { tx = -tx; tz = -tz; }
  const k = clamp(off * .22, -.6, .6), road = Math.atan2(tx - nx * k, tz - nz * k);
  if (Math.abs(wrap(road - C.heading)) > 1) return want;
  return road + wrap(want - road) * .2;
}
function stepCar(dt, mag, rel) {
  let target = 0, turn = 0;
  if (mag) {
    const want = roadAssist(cam.yaw - rel, rel), diff = wrap(want - C.heading);
    turn = clamp(diff * 5, -3, 3);
    C.heading = wrap(C.heading + turn * dt);
    target = 11 * mag * Math.max(.3, Math.cos(diff));
  }
  const before = C.speed;
  C.speed += (target - C.speed) * ease(target > C.speed ? 2 : 3, dt);
  const fx = Math.sin(C.heading), fz = Math.cos(C.heading);
  const px = C.x, pz = C.z;
  C.x += fx * C.speed * dt; C.z += fz * C.speed * dt;
  let impact = 0;
  for (let pass = 0; pass < 2; pass++) for (const s of solids) if (s.y0 < 1.5 && pushOut(C.x, C.z, R_CAR, s)) { C.x = hit.x; C.z = hit.z; impact = Math.max(impact, -(fx * hit.nx + fz * hit.nz) * C.speed); }
  const L = LIMIT - R_CAR + .5;
  if (Math.abs(C.x) > L) { impact = Math.max(impact, fx * Math.sign(C.x) * C.speed); C.x = clamp(C.x, -L, L); }
  if (Math.abs(C.z) > L) { impact = Math.max(impact, fz * Math.sign(C.z) * C.speed); C.z = clamp(C.z, -L, L); }
  if (impact > 4.5) {
    C.speed = -C.speed * .28;
    if (S.t - S.bumpAt > .5) { S.bumpAt = S.t; tone(150, .2, 'sine', .25, 70); for (let i = 0; i < 6; i++) parts.emit('#fff', C.x + fx * 1.4, .9, C.z + fz * 1.4, Math.cos(i) * 3, 2, Math.sin(i) * 3, .16, .4, 6); }
  } else if (impact > 0) C.speed *= Math.exp(-impact * .25 * dt);
  S.drivenFrom += Math.hypot(C.x - px, C.z - pz);
  if (!S.drove && S.drivenFrom > 8) { S.drove = true; updateGoal(true); saveStars(); }
  C.spin += C.speed * dt / .46;
  C.steer += (clamp(turn * .2, -.5, .5) - C.steer) * ease(10, dt);
  C.roll += ((hooks.reduced ? 0 : -turn * C.speed * .0045) - C.roll) * ease(6, dt);
  C.pitch += ((hooks.reduced ? 0 : clamp((C.speed - before) / Math.max(dt, .001) * -.006, -.07, .07)) - C.pitch) * ease(5, dt);
  P.x = C.x; P.z = C.z; P.y = 0; P.yaw = C.heading; P.vx = fx * C.speed; P.vz = fz * C.speed; P.grounded = true;
  if (Math.abs(C.speed) > 4) {
    S.emit += dt * Math.abs(C.speed) * 1.6;
    while (S.emit >= 1) { S.emit--; const s = Math.random() < .5 ? -.9 : .9; parts.emit('#efe2c4', C.x - fx * 1.5 + fz * s, .2, C.z - fz * 1.5 - fx * s, -fx + (Math.random() - .5), .8, -fz + (Math.random() - .5), .2, .55); }
  }
  engineSet(.028 + Math.abs(C.speed) * .0022, Math.abs(C.speed));
}

// ── kamera ──
// Jarak tidak pernah diperpendek: kamera naik melewati bangunan, sedangkan pohon, kanopi, dan tempat cuci dipudarkan.
function clearFrac(ax, ay, az, bx, by, bz) {
  // bagian garis pemain→kamera yang tidak terhalang (0..1)
  let best = 1;
  for (let i = 0; i < occ.length; i++) { const t = entry(occ[i], ax, ay, az, bx - ax, by - ay, bz - az, .1, best); if (t > 0) best = t; }
  return best;
}
// titik masuk garis ke kotak (0 = tidak kena)
function entry(s, ax, ay, az, dx, dy, dz, m, max) {
  let t0 = 0, t1 = max;
  if (Math.abs(dx) < 1e-6) { if (ax < s.x0 - m || ax > s.x1 + m) return 0; }
  else { let a = (s.x0 - m - ax) / dx, b = (s.x1 + m - ax) / dx; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; }
  if (Math.abs(dy) < 1e-6) { if (ay < s.y0 - m || ay > s.y1 + m) return 0; }
  else { let a = (s.y0 - m - ay) / dy, b = (s.y1 + m - ay) / dy; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; }
  if (Math.abs(dz) < 1e-6) { if (az < s.z0 - m || az > s.z1 + m) return 0; }
  else { let a = (s.z0 - m - az) / dz, b = (s.z1 + m - az) / dz; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; }
  return t0 <= t1 ? t0 : 0;
}
const PMAX = 1.42, TURNS = [.45, -.45, .9, -.9, 1.4, -1.4, 2, -2, 2.6, -2.6, PI];
// Sudut tunduk terkecil agar pemain terlihat: lewat di atas benda, atau kamera berhenti sebelum benda itu
function needPitch(yaw, base, dist) {
  const dx = -Math.sin(yaw), dz = -Math.cos(yaw), reach = dist * Math.cos(base) + .4;
  let need = base;
  for (let side = -1; side <= 1; side++) {
    const ox = cam.tx - dz * side * .25, oz = cam.tz + dx * side * .25;
    for (let i = 0; i < occ.length; i++) {
      const s = occ[i];
      if (s.y1 <= cam.ty) continue;
      let t0 = 0, t1 = reach;
      if (Math.abs(dx) < 1e-6) { if (ox < s.x0 - .2 || ox > s.x1 + .2) continue; }
      else { let a = (s.x0 - .2 - ox) / dx, b = (s.x1 + .2 - ox) / dx; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; }
      if (Math.abs(dz) < 1e-6) { if (oz < s.z0 - .2 || oz > s.z1 + .2) continue; }
      else { let a = (s.z0 - .2 - oz) / dz, b = (s.z1 + .2 - oz) / dz; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; }
      if (t0 > t1) continue;
      // lis atap di atas kepala: garis pandang yang lewat di bawahnya tidak terhalang
      if (s.y0 > cam.ty && Math.atan((s.y0 - cam.ty) / Math.max(t1, .1)) >= base) continue;
      const over = Math.atan((s.y1 + .35 - cam.ty) / Math.max(t0, .35)), short = Math.acos(clamp((t0 - .3) / dist, 0, 1));
      const p = Math.min(PMAX, over, short);
      if (p > need) need = p;
    }
  }
  return need;
}
function stepCamera(dt, mag, rel, snap) {
  const driving = S.mode === 'car', max = hooks.reduced ? 1 : 1.7;
  cam.tx += (P.x - cam.tx) * (snap ? 1 : ease(12, dt));
  cam.tz += (P.z - cam.tz) * (snap ? 1 : ease(12, dt));
  cam.ty += (Math.max(0, P.y) + 1.3 - cam.ty) * (snap ? 1 : ease(5, dt));
  const port = camera.aspect < .8;
  const D = (driving ? 11.5 : 8.4) * (port ? 1.12 : 1), base = driving ? .44 : .4;
  cam.dist += (D - cam.dist) * (snap ? 1 : ease(3, dt));
  let want = 0;
  if (mag) {
    want = -Math.sin(rel) * mag * (driving ? 1.25 * Math.min(1, Math.abs(C.speed) / 4) : .95);
    if (driving) want += clamp(wrap(C.heading - cam.yaw) * 2, -1.3, 1.3) * Math.max(0, Math.cos(rel)) * Math.min(1, Math.abs(C.speed) / 5);
  }
  // terlalu curam: putar pelan ke sisi yang lapang
  if (needPitch(cam.yaw, base, cam.dist) > base + .5) for (let i = 0; i < TURNS.length; i++)
    if (needPitch(cam.yaw + TURNS[i], base, cam.dist) < base + .3) { want += clamp(TURNS[i] * 1.5, -1.2, 1.2); break; }
  // semua putaran lewat satu jalur: laju dibatasi dan berubah halus
  want = clamp(want, -max, max);
  cam.rate = snap ? 0 : cam.rate + clamp(want - cam.rate, -6 * dt, 6 * dt);
  cam.yaw = wrap(cam.yaw + cam.rate * dt);
  const need = Math.max(needPitch(cam.yaw, base, cam.dist), needPitch(cam.yaw + cam.rate * .3, base, cam.dist));
  cam.pitch = snap ? need : cam.pitch + clamp((need - cam.pitch) * ease(need > cam.pitch ? 9 : 1.8, dt), -1.2 * dt, 2.4 * dt);
  const h = Math.cos(cam.pitch) * cam.dist;
  let x = cam.tx - Math.sin(cam.yaw) * h, y = cam.ty + Math.sin(cam.pitch) * cam.dist, z = cam.tz - Math.cos(cam.yaw) * h;
  if (!snap) {
    // batas perpindahan per frame
    const p = camera.position, mx = x - p.x, my = y - p.y, mz = z - p.z, d = Math.hypot(mx, my, mz), lim = 33 * dt;
    if (d > lim) { const k = lim / d; x = p.x + mx * k; y = p.y + my * k; z = p.z + mz * k; }
  }
  // tidak pernah terlalu dekat dengan pemain
  const vx = x - P.x, vy = y - P.y - 1.1, vz = z - P.z, near = Math.hypot(vx, vy, vz);
  if (near < 4.5 && near > .01 && P.y > -.1) { const k = 4.5 / near; x = P.x + vx * k; y = P.y + 1.1 + vy * k; z = P.z + vz * k; }
  camera.position.set(x, y, z);
  camera.lookAt(cam.tx, cam.ty + .45, cam.tz);
  ghost.visible = clearFrac(cam.tx, cam.ty, cam.tz, x, y, z) < .9;
  if (ghost.visible) { ghost.position.set(P.x, P.y + 1.1, P.z); ghost.quaternion.copy(camera.quaternion); }
  fade(dt, snap);
}
function fade(dt, snap) {
  const c = camera.position, px = P.x, py = P.y + 1, pz = P.z;
  for (let i = 0; i < faders.length; i++) {
    const f = faders[i];
    let o = 1;
    if (c.x > f.x0 - 1.2 && c.x < f.x1 + 1.2 && c.z > f.z0 - 1.2 && c.z < f.z1 + 1.2 && c.y > f.y0 - 1 && c.y < f.y1 + 1.2) o = 0;
    else {
      const inside = px > f.x0 && px < f.x1 && pz > f.z0 && pz < f.z1;
      const dx = c.x - px, dy = c.y - py, dz = c.z - pz;
      // batas lebar melewatkan anak yang berdiri tepat di sebelah benda, jadi diuji juga dengan batas sempit
      if (inside || entry(f, px, py, pz, dx, dy, dz, .5, 1) > 0 || entry(f, px, py, pz, dx, dy, dz, .25, 1) > 0 || entry(f, px, py, pz, dx, dy, dz, 0, 1) > 0) o = .22;
    }
    f.o = snap ? o : f.o + (o - f.o) * ease(o < f.o ? 12 : 4, dt);
    for (let j = 0; j < f.parts.length; j++) { const m = f.parts[j]; m.visible = f.o > .04; m.material.opacity = f.o; m.material.depthWrite = f.o > .6; }
  }
}

// ── dunia bereaksi ──
function stepWorld(dt) {
  // bintang
  for (let i = 0; i < S.stars.length; i++) {
    const s = S.stars[i];
    if (!s.got && S.mode !== 'rocket') {
      const r = S.mode === 'car' ? 2.3 : 1.35;
      if ((P.x - s.x) ** 2 + (P.z - s.z) ** 2 < r * r && Math.abs(P.y + 1 - s.y) < 2.2) {
        s.got = true; s.pop = .5; S.got++;
        hooks.sound('correct');
        for (let k = 0; k < 14; k++) parts.emit(k % 2 ? '#ffd21f' : '#fff', s.x, s.y, s.z, Math.cos(k * .9) * 3.5, 1 + Math.random() * 4, Math.sin(k * .9) * 3.5, .2, .7, 7);
        hud();
        const w = WORDS[S.got - 1] + '!';
        if (S.got === 5) { updateGoal(false); const [t, short] = goalHint(); say(`${w} Hebat! ${t}`, short); }
        else if (S.got === 10) { say(`${w} Semua bintang sudah terkumpul! Luar biasa!`, '🌟 Semua!'); hooks.sound('win'); updateGoal(false); }
        else { say(w, '⭐ ' + S.got, 1); S.hintSay = goalHint()[0]; }
        saveStars();
      }
    }
    if (s.pop > 0) s.pop -= dt;
    const scale = s.got ? Math.max(0, s.pop) * 3 : 1;
    dummy.position.set(s.x, s.y + Math.sin(S.t * 2.4 + i) * .18 + (s.got ? (.5 - s.pop) * 3 : 0), s.z);
    dummy.rotation.set(0, S.t * 2 + i, 0); dummy.scale.setScalar(scale); dummy.updateMatrix(); stars.setMatrixAt(i, dummy.matrix);
    blobs.set(2 + i, s.x, s.y - 1.02, s.z, s.got ? 0 : 1.2);
  }
  stars.instanceMatrix.needsUpdate = true;

  // tempat cuci
  const inWash = Math.abs(P.x - WASH.x) < 3.1 && Math.abs(P.z - WASH.z) < WASH.half && S.mode !== 'rocket';
  if (inWash) {
    if (!S.inWash) { say(S.mode === 'car' ? 'Byur byur! Mobilnya dicuci!' : 'Hihi, basah! Ini tempat cuci mobil.', '🫧 Cuci cuci!', 1); tone(900, .5, 'sine', .06, 1500); }
    for (let k = 0; k < 2; k++) {
      parts.emit(k ? '#fff' : '#bfeaff', P.x + (Math.random() - .5) * 4, 3.4, P.z + (Math.random() - .5) * 3, 0, -3, 0, .14 + Math.random() * .2, .8, 3);
    }
  } else if (S.inWash) S.sparkle = 2.5;
  S.inWash = inWash;
  if (S.sparkle > 0) {
    S.sparkle -= dt;
    if (Math.random() < dt * 14) parts.emit(Math.random() < .5 ? '#fff' : '#fff29a', P.x + (Math.random() - .5) * 3, .6 + Math.random() * 1.8, P.z + (Math.random() - .5) * 3, 0, .8, 0, .15, .5);
  }
  for (let i = 0; i < sights.length; i++) {
    const s = sights[i], d = Math.hypot(P.x - s.x, P.z - s.z);
    if (d < s.r && !S.saw[i] && S.sayT <= 0) { S.saw[i] = true; chatter(s.say, s.text); }
    else if (d > s.r + 3) S.saw[i] = false;
  }
  if (S.mode === 'walk') {
    const a = S.action;
    if (a === 'enter' && !S.nearCarTold && S.sayT <= 0) { S.nearCarTold = true; say('Tekan tombol besar untuk naik mobil.', '🚗 Naik!'); }
    if (a === 'launch' && S.nearPadTold !== 'walk' && S.sayT <= 0) { S.nearPadTold = 'walk'; say('Tekan tombol besar untuk masuk roket!', '🚀 Masuk!'); }
  } else if (S.mode === 'car' && Math.hypot(C.x - PAD.x, C.z - PAD.z) < 7 && S.nearPadTold !== 'car' && S.sayT <= 0 && !S.launched) {
    S.nearPadTold = 'car'; say('Sudah sampai roket. Turun dulu, yuk!', '🚀 Turun dulu!');
  }
}

function pose(dt) {
  const inCar = S.mode === 'car', speed = inCar ? 0 : Math.hypot(P.vx, P.vz);
  S.walk += speed * dt * 1.75;
  S.squash *= Math.exp(-9 * dt);
  S.wave = Math.max(0, S.wave - dt);
  const k = kid;
  k.body.scale.set(1 + S.squash * .5, 1 - S.squash, 1 + S.squash * .5);
  let swing = 0, aR = 0, bob = 0;
  if (inCar) { k.lL.visible = k.lR.visible = false; k.aL.rotation.x = k.aR.rotation.x = -1; }
  else {
    k.lL.visible = k.lR.visible = true;
    if (!P.grounded) { swing = .5; k.aL.rotation.x = k.aR.rotation.x = -.3; }
    else {
      swing = Math.sin(S.walk) * Math.min(1, speed / 4) * .85;
      bob = Math.abs(Math.cos(S.walk)) * Math.min(1, speed / 4) * .1 + Math.sin(S.t * 2.2) * .012;
      k.aL.rotation.x = -swing; k.aR.rotation.x = swing;
      if (S.wave > 0 && speed < .4) { aR = 2.5 + Math.sin(S.t * 11) * .35; k.aR.rotation.x = 0; }
    }
  }
  // lengan: nilai positif = terangkat ke samping luar
  const waving = S.wave > 0 && speed < .4 && P.grounded && !inCar;
  k.aL.rotation.z = P.grounded || inCar ? -.08 : -2.1; k.aR.rotation.z = waving ? aR : P.grounded || inCar ? .08 : 2.1;
  k.lL.rotation.x = !P.grounded && !inCar ? -.5 : swing; k.lR.rotation.x = !P.grounded && !inCar ? .35 : -swing;
  k.body.position.y = bob;
  car.g.position.set(C.x, onPad(C.x, C.z) ? .22 : 0, C.z); car.g.rotation.y = C.heading;
  car.body.rotation.set(C.pitch, 0, C.roll);
  car.body.position.y = inCar ? Math.sin(S.t * 28) * .006 : 0;
  car.setWheels(C.spin, C.steer);
  if (inCar) { k.g.position.set(C.x - Math.sin(C.heading) * .25, car.g.position.y + .5 + car.body.position.y, C.z - Math.cos(C.heading) * .25); k.g.rotation.set(0, C.heading, C.roll); k.g.scale.setScalar(.95); }
  else { k.g.position.set(P.x, P.y, P.z); k.g.rotation.set(0, P.yaw, 0); k.g.scale.setScalar(1.08); }
  const gy = inCar || S.mode === 'rocket' ? 0 : groundAt(P.x, P.z, P.y);
  if (inCar || S.mode === 'rocket') blobs.set(0, 0, -5, 0, 0);
  else blobs.set(0, P.x, gy + .08, P.z, 1.5 * clamp(1 - (P.y - gy) * .2, .4, 1));
  blobs.set(1, C.x, car.g.position.y + .08, C.z, 2.8, 4.2, C.heading);
}

function guide(dt) {
  let tx = 0, tz = 0, ty = 0, show = S.mode !== 'rocket';
  if (S.goal === 'stars') {
    let best = 1e9;
    for (const s of S.stars) if (!s.got) { const d = (s.x - P.x) ** 2 + (s.z - P.z) ** 2; if (d < best) { best = d; tx = s.x; tz = s.z; ty = s.y + 1.7; } }
  } else if (S.goal === 'car') { tx = C.x; tz = C.z; ty = 4; show = show && S.mode !== 'car'; }
  else if (S.goal === 'rocket') { tx = PAD.x; tz = PAD.z; ty = 11.6; }
  else show = false;
  const d = Math.hypot(tx - P.x, tz - P.z), a = Math.atan2(tx - P.x, tz - P.z), r = S.mode === 'car' ? 4 : 2.3;
  arrows.ground.visible = show && d > r + 1.6;
  const push = r + Math.sin(S.t * 5) * .22;
  arrows.ground.position.set(P.x + Math.sin(a) * push, (S.mode === 'car' ? 0 : P.y) + .3, P.z + Math.cos(a) * push);
  arrows.ground.rotation.y = a;
  arrows.down.visible = show && d > 1.4;
  arrows.down.position.set(tx, ty + Math.sin(S.t * 4) * .25, tz); arrows.down.rotation.y = S.t * 1.8;
  // penanda yang berada di antara kamera dan pemain dikecilkan agar tidak menutupi
  arrows.down.scale.setScalar(clamp((camera.position.distanceTo(arrows.down.position) - 4) / 9, .45, 1));

  // diam: ulang petunjuk dan peragakan
  if (S.mode !== 'rocket') {
    S.idle += dt;
    if (S.idle > 12) { S.idle = 0; const [t, short] = goalHint(); say(t, short); S.demo = 4.5; }
  }
  if (S.demo > 0) S.demo -= dt;
  const mode = S.mode === 'rocket' || input.joyId !== null ? '' : (!S.moved || S.demo > 0) ? 'joy' : (!S.tapped && S.t < S.tapUntil) ? 'tap' : '';
  if (ui.finger.dataset.k !== mode) ui.finger.dataset.k = mode;
}

function step(dt) {
  S.t += dt; S.actLock -= dt; S.sayT -= dt; S.play += dt;
  if (S.hello && S.t > 1.2) { if (!S.got && S.mode === 'walk') say(S.hello, '⭐ Cari bintang!', 1); S.hello = null; }
  if (S.queue && S.sayT <= 0) { const q = S.queue; S.queue = null; utter(q.text, q.short, q.pri, q.done); }
  readInput();
  let mag = Math.min(1, Math.hypot(input.x, input.y));
  const rel = mag ? Math.atan2(input.x, -input.y) : 0;
  if (mag) { S.idle = 0; S.demo = 0; if (!S.moved) { S.moved = true; S.tapUntil = S.t + 8; } }
  if (S.mode === 'rocket') { stepRocket(dt); if (S.mode === 'rocket') S.action = 'launch'; }
  else {
    if (S.mode === 'car') stepCar(dt, mag, rel); else stepWalk(dt, mag, rel);
    S.action = currentAction();
    stepCamera(dt, mag, rel, S.cut); S.cut = false;
  }
  setIcon();
  stepWorld(dt);
  pose(dt);
  guide(dt);
  parts.step(dt);
  world.tick(dt);
  world.sky.position.copy(camera.position);
  if (S.play > S.nextBreak && S.mode !== 'rocket') { S.nextBreak += 600; hooks.rest(); }
}
function advance(dt) { while (dt > 1e-4 && !paused) { const d = Math.min(1 / 60, dt); step(d); dt -= d; } }

// ── gambar ──
const perf = {sum: 0, n: 0, fps: 60, dpr: 1};
const DPRS = [1.25, 1, .8];
function render() { renderer.render(scene, camera); }
function frame(now) {
  raf = requestAnimationFrame(frame);
  const ms = now - lastT; lastT = now;
  if (ms > 0 && ms < 250) {
    perf.sum += ms;
    if (++perf.n >= 60) {
      const avg = perf.sum / perf.n; perf.fps = Math.round(1000 / avg); perf.sum = perf.n = 0;
      if (avg > 24) { const next = DPRS.find(d => d < perf.dpr - .01); if (next) { perf.dpr = next; resize(); } }
    }
  }
  advance(Math.min(.05, Math.max(0, ms / 1000)));
  render();
}
function resize() {
  if (!renderer || !el) return;
  const w = ui.view.clientWidth, h = ui.view.clientHeight;
  if (!w || !h) return;
  renderer.setPixelRatio(perf.dpr);
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.fov = w / h < .8 ? 66 : w / h < 1.25 ? 58 : 50;
  camera.updateProjectionMatrix();
  if (running && paused) render();
}

// ── kontrol ──
function moveJoy(cx, cy) {
  const R = 52;
  let dx = cx - input.ax, dy = cy - input.ay, d = Math.hypot(dx, dy);
  // pangkal ikut bergeser bila jari melewati tepi
  if (d > R) { input.ax += dx / d * (d - R); input.ay += dy / d * (d - R); dx *= R / d; dy *= R / d; d = R; }
  const m = d < 9 ? 0 : Math.min(1, (d - 9) / (R - 17));
  input.jx = d ? dx / d * m : 0; input.jy = d ? dy / d * m : 0;
  ui.joy.style.transform = `translate(${input.ax}px,${input.ay}px)`;
  ui.knob.style.transform = `translate(${dx}px,${dy}px)`;
}
function releaseJoy() {
  if (input.joyId !== null && el) { try { el.releasePointerCapture(input.joyId); } catch (e) {} }
  input.joyId = null; input.jx = input.jy = 0;
  if (ui.joy) ui.joy.hidden = true;
}
function releaseAll() { releaseJoy(); input.keys.clear(); }
function down(e) {
  if (!running || paused) return;
  if (e.target.closest('button')) return;
  e.preventDefault();
  hooks.audio();
  if (input.joyId !== null) return;
  const box = el.getBoundingClientRect();
  input.joyId = e.pointerId; input.ax = e.clientX - box.left; input.ay = e.clientY - box.top; input.ox = box.left; input.oy = box.top;
  ui.joy.hidden = false; S.idle = 0;
  try { el.setPointerCapture(e.pointerId); } catch (err) {}
  moveJoy(input.ax, input.ay);
}
function move(e) { if (e.pointerId === input.joyId) moveJoy(e.clientX - input.ox, e.clientY - input.oy); }
function up(e) { if (e.pointerId === input.joyId) releaseJoy(); }
const KEY = {ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r', KeyW: 'u', KeyS: 'd', KeyA: 'l', KeyD: 'r'};
function keydown(e) {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.code === 'Escape') { e.preventDefault(); if (!e.repeat) hooks.togglePause(); return; }
  if (paused) return;
  const k = KEY[e.code];
  if (k) { e.preventDefault(); input.keys.add(k); }
  else if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) act(); }
  else if (e.code === 'KeyH') { if (!e.repeat) honk(); }
}
function keyup(e) { const k = KEY[e.code]; if (k) input.keys.delete(k); if (e.code === 'Space' && !paused) e.preventDefault(); }

function on(t, type, fn, opt) { t.addEventListener(type, fn, opt); offs.push(() => t.removeEventListener(type, fn, opt)); }

function build() {
  scene = new Scene(); scene.background = dayBg.clone(); scene.fog = new Fog(dayBg.clone(), 60, 170);
  camera = new PerspectiveCamera(55, 1, .5, 420);
  const sun = new DirectionalLight('#fff2d8', 1.9); sun.position.set(-.5, 1, .45);
  scene.add(new HemisphereLight('#eaf7ff', '#97a494', 1.7), sun);
  world = buildWorld();
  kid = makeKid(world.lambert); car = makeCar(world.lambert); rocket = makeRocket(world.lambert);
  rocket.g.position.set(PAD.x, 0, PAD.z);
  solids.push({x0: PAD.x - 1.7, x1: PAD.x + 1.7, z0: PAD.z - 1.7, z1: PAD.z + 1.7, y0: 0, y1: 9, cam: true});
  occ.length = 0; occ.push(...solids.filter(s => s.cam && s.y1 > 1.6), ...eaves);
  blobs = makeBlobs(world.soft, 2 + STAR_SPOTS.length); stars = makeStars(STAR_SPOTS.length); parts = makeParticles(); arrows = makeArrows(); ghost = makeGhost(); space = makeSpace();
  scene.add(world.sky, world.group, kid.g, car.g, rocket.g, blobs.mesh, stars, parts.mesh, arrows.ground, arrows.down, ghost, space.g);
  built = true;
}

function start(stage, h) {
  stop();
  hooks = h; el = stage;
  const q = id => stage.querySelector(id);
  ui = {stage, view: q('#kotaView'), stars: q('#kotaStars'), say: q('#kotaSay'), sayText: q('#kotaSayText'), joy: q('#kotaJoy'), knob: q('#kotaJoy i'),
    finger: q('#kotaFinger'), act: q('#kotaAct'), skip: q('#kotaSkip'), horn: q('#kotaHorn'), fade: q('#kotaFade'), big: q('#kotaBig')};
  if (lost && renderer) { renderer.domElement.remove(); try { renderer.dispose(); } catch (e) {} renderer = null; lost = false; }
  if (!renderer) {
    renderer = new WebGLRenderer({antialias: true, powerPreference: 'high-performance'});
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; if (running) { stop(); hooks.lost(); } });
  }
  if (!built) build();
  reset();
  kid.g.visible = true; rocket.g.position.set(PAD.x, 0, PAD.z); rocket.flame.visible = false; enterCity(); skyMix(0); parts.clear(); ghost.visible = false;
  ui.view.appendChild(renderer.domElement);
  ui.act.dataset.k = ''; ui.finger.dataset.k = ''; ui.horn.hidden = true; ui.joy.hidden = true; ui.skip.hidden = true;
  stage.classList.remove('flying'); ui.big.textContent = ''; ui.big.classList.remove('go'); ui.fade.classList.remove('go');
  perf.dpr = Math.min(window.devicePixelRatio || 1, 1.75); perf.sum = perf.n = 0;
  running = true; paused = false;
  resize();
  on(el, 'pointerdown', down); on(el, 'pointermove', move); on(el, 'pointerup', up); on(el, 'pointercancel', up); on(el, 'lostpointercapture', up);
  on(el, 'contextmenu', e => e.preventDefault());
  // tombol bereaksi saat disentuh; klik tanpa penunjuk = keyboard
  on(ui.act, 'pointerdown', e => { e.preventDefault(); hooks.audio(); act(); }); on(ui.act, 'click', e => { if (!e.detail) act(); });
  const skip = () => { if (running && !paused && S.mode === 'rocket' && S.rk.canSkip) skipRocket(); };
  on(ui.skip, 'pointerdown', e => { e.preventDefault(); skip(); }); on(ui.skip, 'click', e => { if (!e.detail) skip(); });
  on(ui.horn, 'pointerdown', e => { e.preventDefault(); honk(); }); on(ui.horn, 'click', e => { if (!e.detail) honk(); });
  on(ui.say, 'click', () => { S.idle = 0; if (S.hintSay) hooks.say(S.hintSay, true); });
  on(document, 'keydown', keydown); on(document, 'keyup', keyup);
  on(window, 'blur', releaseAll);
  on(window, 'orientationchange', releaseJoy);
  on(window, 'resize', () => { releaseJoy(); resize(); });
  on(document, 'visibilitychange', () => { if (document.hidden) hooks.hidden(); });
  if (window.ResizeObserver) { ro = new ResizeObserver(() => resize()); ro.observe(ui.view); }
  hud(); setIcon();
  stepCamera(0, 0, 0, true); pose(0); stepWorld(0); guide(0); world.sky.position.copy(camera.position);
  const hello = keyboardOnly() ? 'Halo! Ayo cari bintang! Tekan tombol panah. Spasi untuk lompat.' : 'Halo! Ayo cari bintang! Geser jarimu untuk jalan.';
  // sapaan ditunda agar nama permainan dari ubin beranda tidak terpotong
  S.hello = hello; S.hintSay = hello; ui.sayText.textContent = '⭐ Cari bintang!';
  stage.classList.add('ready');
  render();
  lastT = performance.now();
  raf = requestAnimationFrame(frame);
}
function stop() {
  cancelAnimationFrame(raf); raf = 0; running = false; paused = false;
  for (const off of offs) off();
  offs = [];
  if (ro) { ro.disconnect(); ro = null; }
  if (el) el.classList.remove('ready');
  if (ui.joy) releaseAll();
  engineOff();
}
function pause(b) {
  b = !!b;
  if (!running || b === paused) return;
  paused = b; releaseAll();
  if (b) { cancelAnimationFrame(raf); raf = 0; engineOff(); render(); }
  else { S.idle = 0; lastT = performance.now(); raf = requestAnimationFrame(frame); }
}

const r2 = v => Math.round(v * 1000) / 1000;
window.KOTA = {
  start, stop, pause,
  // untuk tes: majukan simulasi tanpa menunggu rAF
  tick(dt) { if (running && !paused) advance(dt); },
  get state() {
    if (!S) return {ready: false};
    const i = renderer ? renderer.info.render : {};
    return {ready: running, paused, mode: S.mode, player: {x: r2(P.x), y: r2(P.y), z: r2(P.z), vx: r2(P.vx), vz: r2(P.vz), grounded: P.grounded},
      car: {x: r2(C.x), z: r2(C.z), heading: r2(C.heading), speed: r2(C.speed)}, rocketPad: {x: PAD.x, z: PAD.z},
      stars: S.stars.map(s => ({x: s.x, y: s.y, z: s.z, got: s.got})), got: S.got, goal: S.goal, launched: S.launched, drove: S.drove, action: S.action,
      phase: S.rk ? S.rk.phase : '', cam: {x: r2(camera.position.x), y: r2(camera.position.y), z: r2(camera.position.z), yaw: r2(cam.yaw)},
      info: {calls: i.calls, triangles: i.triangles, dpr: perf.dpr, fps: perf.fps}};
  },
  dev: {
    solids, render,
    warp(x, z, yaw) { P.x = x; P.z = z; P.y = groundAt(x, z, 0); P.vx = P.vz = P.vy = 0; if (yaw !== undefined) { cam.yaw = yaw; P.yaw = yaw; } stepCamera(0, 0, 0, true); advance(1 / 60); render(); },
    car(x, z, heading) { C.x = x; C.z = z; C.heading = heading; C.speed = 0; if (S.mode === 'car') { P.x = x; P.z = z; } advance(1 / 60); },
    get internals() { return {S, P, C, cam, camera, renderer, clear: () => clearFrac(cam.tx, cam.ty, cam.tz, camera.position.x, camera.position.y, camera.position.z)}; }
  }
};

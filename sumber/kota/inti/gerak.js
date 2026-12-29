// Gerak anak dan kendaraan, naik-turun, dan tombol besar
import {PI,TAU,clamp,ease,wrap} from './util.js';
import {engineOff,engineSet,say,tone} from './suara.js';
import {flash} from './hud.js';
import {corong,dekat,diDarat,freeSpot,groundAt,hit,jagaDarat,pushOut} from './tabrak.js';
import {startRocket} from './roket.js';
import {R,P,S,cam,input} from './keadaan.js';
import {M,mulai,tawaran,tekan} from './misi.js';

export const R_KID = .45;
export function currentAction() {
  if (S.splashT > 0) return 'jump';
  if (S.mode === 'rocket') return 'launch';
  if (S.mode === 'pesawat') return R.modus.aksi() || 'jump';
  // selama misi tombol besar tidak pernah mengeluarkan anak dari permainan
  if (M.fase !== 'sepi') return M.fase === 'main' && M.st && M.st.jenis === 'tahan' ? 'tahan' : S.mode === 'car' ? 'honk' : 'jump';
  const ajak = tawaran();
  if (!ajak && R.modus && S.mode === 'walk') { const a = R.modus.aksi(); if (a) return a; }
  if (S.mode === 'car') return ajak ? 'misi' : 'exit';
  const PAD = R.zona.landasan;
  let k = null, toCar = 1e9;
  for (const v of R.zona.kendaraan) if (v.bebas) { const d = Math.hypot(P.x - v.st.x, P.z - v.st.z); if (d < toCar) { toCar = d; k = v; } }
  const toPad = Math.hypot(P.x - PAD.x, P.z - PAD.z);
  const pad = toPad < 4.6, near = toCar < 3.1 && P.y < 1.5;
  // baru saja turun di dekat roket: tombol tetap "masuk roket" sampai anak melangkah
  if (S.left && pad && Math.hypot(P.x - S.left.x, P.z - S.left.z) < 1) return 'launch';
  S.left = null;
  // bila keduanya dekat, yang paling menempel yang dipilih
  if (ajak && (!near || Math.hypot(P.x - ajak.penanda.x, P.z - ajak.penanda.z) < toCar)) return 'misi';
  if (near && (!pad || toCar - 1.65 < toPad - 2.2)) { S.dekat = k; return 'enter'; }
  return pad ? 'launch' : 'jump';
}
export function act() {
  if (!R.running || R.paused) return;
  S.idle = 0; S.tapped = true; M.idle = 0;
  if (S.mode === 'rocket' || S.actLock > 0) return;
  S.action = currentAction();
  if (S.mode === 'pesawat' || S.action === 'terbang') R.modus.act();
  else if (S.action === 'jump') S.jumpBuf = .18;
  else if (S.action === 'misi') mulai(M.ajak);
  else if (S.action === 'honk') honk();
  else if (S.action === 'tahan') tekan(true);
  else if (S.action === 'enter') naik(S.dekat);
  else if (S.action === 'exit') turun();
  else startRocket();
}
export function naik(k) {
  S.mode = 'car'; S.kend = k; S.actLock = .6; k.st.speed = 0; P.vx = P.vy = P.vz = 0;
  S.drivenFrom = 0;
  tone(300, .16, 'triangle', .18, 600);
  if (k.par.kata) say(k.par.kata[0], k.par.kata[1], 2);
  else say(S.drove ? 'Brum brum!' : 'Brum brum! Tunjuk arahnya, mobilnya jalan.', '🚗 Brum brum!', S.drove ? 1 : 2);
  R.ui.horn.hidden = !!k.par.senyap;
}
export function turun() {
  const C = S.kend.st, PAD = R.zona.landasan;
  let found = false;
  // dekat roket: turun di sisi yang paling dekat dengan roket
  if (Math.hypot(C.x - PAD.x, C.z - PAD.z) < 7.5) {
    let best = 1e9;
    for (let i = 0; i < 24; i++) for (let r = 1.9; r < 2.9; r += .4) {
      const a = i * TAU / 24, x = C.x + Math.sin(a) * r, z = C.z + Math.cos(a) * r, d = Math.hypot(x - PAD.x, z - PAD.z);
      if (d < best && freeSpot(x, z)) { best = d; P.x = x; P.z = z; P.yaw = Math.atan2(PAD.x - x, PAD.z - z); found = true; }
    }
  }
  for (let r = S.kend.par.keluar; r < 9 && !found; r += .7) for (const a of [PI / 2, -PI / 2, PI, PI * .75, -PI * .75, 0, PI / 4, -PI / 4]) {
    const x = C.x + Math.sin(C.heading + a) * r, z = C.z + Math.cos(C.heading + a) * r;
    if (freeSpot(x, z)) { P.x = x; P.z = z; P.yaw = C.heading; found = true; break; }
  }
  if (!found) { P.x = C.x; P.z = C.z; }
  S.mode = 'walk'; S.kend = null; S.actLock = .6; C.speed = 0; P.vx = P.vz = 0; P.vy = 3.5; P.y = groundAt(P.x, P.z, .5) + .02; P.grounded = false;
  S.left = Math.hypot(P.x - PAD.x, P.z - PAD.z) < 4.6 ? {x: P.x, z: P.z} : null;
  tone(600, .16, 'triangle', .18, 300);
  if (S.left) { S.nearPadTold = 'walk'; S.sayT = 0; S.queue = null; say('Tekan tombol besar untuk masuk roket!', '🚀 Masuk!'); }
  engineOff();
  R.ui.horn.hidden = true;
}
export function honk() {
  if (!R.running || R.paused || S.mode !== 'car' || S.kend.par.senyap || S.t - S.honkAt < .35) return;
  S.honkAt = S.t; S.idle = 0;
  tone(392, .22, 'square', .09); tone(494, .22, 'square', .09);
  tone(392, .28, 'square', .09, 0, .27); tone(494, .28, 'square', .09, 0, .27);
}
export function readInput() {
  const k = input.keys;
  let x = (k.has('r') ? 1 : 0) - (k.has('l') ? 1 : 0), y = (k.has('d') ? 1 : 0) - (k.has('u') ? 1 : 0);
  if (x || y) { const l = Math.hypot(x, y); x /= l; y /= l; }
  else { x = input.jx; y = input.jy; }
  input.x = x; input.y = y;
}
export function stepWalk(dt, mag, rel) {
  const F = R.zona.fisika;
  if (S.splashT > 0) {
    // sebentar mengapung di air supaya cipratannya terlihat, lalu kembali
    S.splashT -= dt;
    P.y += (-.8 + Math.sin(S.t * 9) * .08 - P.y) * ease(10, dt);
    if (S.splashT <= 0) { P.x = S.safeX; P.z = S.safeZ; P.y = 2.5; P.vy = 0; P.grounded = false; S.cut = true; flash(); }
    return;
  }
  const want = cam.yaw - rel, speed = F.laju * mag;
  const a = ease(P.grounded ? 11 : 5, dt);
  P.vx += (Math.sin(want) * speed - P.vx) * a; P.vz += (Math.cos(want) * speed - P.vz) * a;
  if (mag) P.yaw += wrap(want - P.yaw) * ease(13, dt);
  const px = P.x, pz = P.z;
  P.x += P.vx * dt; P.z += P.vz * dt;
  // selama diantar pemandu tidak ada tabrakan, supaya tidak tersangkut
  if (P.y < 1.5 && !S.diantar) for (const v of R.zona.kendaraan) if (v.bebas) {
    const C = v.st, dx = P.x - C.x, dz = P.z - C.z, d = Math.hypot(dx, dz), m = v.par.r + R_KID - .15;
    if (d < m && d > .001) { P.x = C.x + dx / d * m; P.z = C.z + dz / d * m; }
  }
  if (!S.diantar) for (const s of dekat(P.x, P.z)) if (s.y0 < P.y + 1.6 && s.y1 > P.y + .55 && pushOut(P.x, P.z, R_KID, s)) { P.x = hit.x; P.z = hit.z; }
  // di daratan tambahan tepi selalu menahan (juga saat melompat) dan tidak ada ceburan
  const darat = jagaDarat(px, pz, P, R_KID, F.batas);
  // pagar menahan; hanya lompatan yang bisa melewatinya
  if (darat) {} else if (P.y < .7) {
    if (Math.abs(px) <= F.batas) P.x = clamp(P.x, -F.batas, F.batas);
    if (Math.abs(pz) <= F.batas) P.z = clamp(P.z, -F.batas, F.batas);
  }
  if (!darat) { P.x = clamp(P.x, -F.tepi, F.tepi); P.z = clamp(P.z, -F.tepi, F.tepi); }

  S.coyote = P.grounded ? .12 : S.coyote - dt;
  S.jumpBuf -= dt;
  if (S.jumpBuf > 0 && S.coyote > 0) {
    P.vy = F.lompat; P.grounded = false; S.coyote = 0; S.jumpBuf = 0; S.squash = -.16;
    tone(330, .2, 'sine', .16, 760);
  }
  const g = groundAt(P.x, P.z, P.y);
  if (!P.grounded || g < P.y - .5) { P.grounded = false; P.vy -= F.gravitasi * dt; P.y += P.vy * dt; }
  else P.y += (g - P.y) * ease(22, dt);
  if (!P.grounded && P.vy <= 0 && P.y <= g) {
    P.y = g; P.grounded = true; S.squash = Math.min(.22, -P.vy * .018); P.vy = 0;
    for (let i = 0; i < 6; i++) R.parts.emit('#f1e6cc', P.x, P.y + .15, P.z, Math.cos(i) * 2, .6, Math.sin(i) * 2, .16, .4);
  }
  if (P.grounded) {
    if (darat && diDarat(P.x, P.z, R_KID)) { if (P.y < .3) { S.safeX = P.x; S.safeZ = P.z; } }
    else if (F.pagar && (Math.abs(P.x) > F.pagar + .1 || Math.abs(P.z) > F.pagar + .1)) splash();
    else if (Math.abs(P.x) < F.amanBatas && Math.abs(P.z) < F.amanBatas && P.y < .3) { S.safeX = P.x; S.safeZ = P.z; }
  }
}
export function splash() {
  for (let i = 0; i < 36; i++) R.parts.emit(i % 3 ? '#8fdcff' : '#fff', P.x, .2, P.z, (Math.random() - .5) * 7, 3 + Math.random() * 6, (Math.random() - .5) * 7, .28, 1, 14);
  tone(700, .45, 'triangle', .14, 90); R.hooks.sound('boom');
  say(R.zona.tercebur.say, R.zona.tercebur.text, 3);
  S.splashT = 1; P.vx = P.vz = P.vy = 0; P.grounded = false;
}

// Bantuan jalan raya: saat stik lurus ke depan di atas jalan, kendaraan ikut tikungan
function bantuJalan(st, jalur, want, rel) {
  const J = R.zona.jalan;
  if (!J || Math.abs(rel) > .5) return want;
  const ROAD = J.pusat, ROAD_R = J.sudut;
  const x = st.x + Math.sin(st.heading) * 2.2, z = st.z + Math.cos(st.heading) * 2.2, b = ROAD - ROAD_R;
  let dx = x - clamp(x, -b, b), dz = z - clamp(z, -b, b), d = Math.hypot(dx, dz), nx, nz, off;
  if (d > .001) { nx = dx / d; nz = dz / d; off = d - ROAD_R; }
  else if (Math.abs(x) > Math.abs(z)) { nx = Math.sign(x); nz = 0; off = Math.abs(x) - ROAD; }
  else { nx = 0; nz = Math.sign(z); off = Math.abs(z) - ROAD; }
  if (Math.abs(off) > 3.2) return want;
  let tx = -nz, tz = nx;
  if (tx * Math.sin(st.heading) + tz * Math.cos(st.heading) < 0) { tx = -tx; tz = -tz; }
  // lajur kiri: garis yang dituju bergeser ke kiri arah jalan
  const k = clamp((off - jalur * (tz * nx - tx * nz)) * .22, -.6, .6), road = Math.atan2(tx - nx * k, tz - nz * k);
  if (Math.abs(wrap(road - st.heading)) > 1) return want;
  return road + wrap(want - road) * .2;
}
// Satu fungsi untuk semua kendaraan; semua angka dari k.par (lihat kendaraan.js)
export function stepKendaraan(k, dt, mag, rel) {
  const C = k.st, par = k.par, LIMIT = R.zona.fisika.batas;
  let target = 0, turn = 0;
  if (mag) {
    const want = bantuJalan(C, par.jalur, cam.yaw - rel, rel), diff = wrap(want - C.heading);
    turn = clamp(diff * par.belok[0], -par.belok[1], par.belok[1]);
    C.heading = wrap(C.heading + turn * dt);
    target = par.laju * mag * Math.max(.3, Math.cos(diff));
  }
  const before = C.speed;
  C.speed += (target - C.speed) * ease(target > C.speed ? par.gas : par.rem, dt);
  const fx = Math.sin(C.heading), fz = Math.cos(C.heading);
  const px = C.x, pz = C.z;
  C.x += fx * C.speed * dt; C.z += fz * C.speed * dt;
  let impact = 0;
  const poros = par.poros, rad = par.r;
  if (!S.diantar) for (let pass = 0; pass < 2; pass++) for (let i = 0; i < poros.length; i++) {
    const o = poros[i], ox = o ? fx * o : 0, oz = o ? fz * o : 0;
    for (const s of dekat(C.x + ox, C.z + oz)) if (s.y0 < 1.5 && pushOut(o ? C.x + ox : C.x, o ? C.z + oz : C.z, rad, s)) {
      C.x = o ? hit.x - ox : hit.x; C.z = o ? hit.z - oz : hit.z; impact = Math.max(impact, -(fx * hit.nx + fz * hit.nz) * C.speed);
    }
  }
  if (!k.bebas && !S.diantar) for (const v of R.zona.kendaraan) if (v.bebas) for (let i = 0; i < poros.length; i++) {
    const dx = C.x + fx * poros[i] - v.st.x, dz = C.z + fz * poros[i] - v.st.z, d = Math.hypot(dx, dz), m = rad + v.par.r;
    if (d < m && d > .001) { C.x += dx / d * (m - d); C.z += dz / d * (m - d); impact = Math.max(impact, -(fx * dx + fz * dz) / d * C.speed); }
  }
  const L = LIMIT - rad + .5 - (poros.length > 1 ? Math.abs(poros[0]) : 0);
  const dicorong = mag && !S.diantar && corong(C, fx, fz, C.speed, dt);
  const nx = C.x, nz = C.z;
  // diantar pemandu dari kawasan: jalurnya lurus melintasi air, jadi tepi daratan tidak menjepit
  if (S.diantar || jagaDarat(px, pz, C, rad, L)) {
    if (C.x !== nx) impact = Math.max(impact, Math.abs(fx * C.speed));
    if (C.z !== nz) impact = Math.max(impact, Math.abs(fz * C.speed));
  } else {
    if (Math.abs(C.x) > L) { impact = Math.max(impact, fx * Math.sign(C.x) * C.speed); C.x = clamp(C.x, -L, L); }
    if (Math.abs(C.z) > L) { impact = Math.max(impact, fz * Math.sign(C.z) * C.speed); C.z = clamp(C.z, -L, L); }
  }
  if (dicorong) impact = 0;
  if (impact > 4.5) {
    C.speed = -C.speed * .28;
    if (S.t - S.bumpAt > .5) { S.bumpAt = S.t; tone(150, .2, 'sine', .25, 70); for (let i = 0; i < 6; i++) R.parts.emit('#fff', C.x + fx * 1.4, .9, C.z + fz * 1.4, Math.cos(i) * 3, 2, Math.sin(i) * 3, .16, .4, 6); }
  } else if (impact > 0) C.speed *= Math.exp(-impact * .25 * dt);
  S.drivenFrom += Math.hypot(C.x - px, C.z - pz);
  if (!S.drove && S.drivenFrom > 8 && k.id === 'mobil' && !S.dalamMisi) { S.drove = true; R.zona.sudahNyetir(); }
  C.spin += C.speed * dt / par.roda;
  C.steer += (clamp(turn * .2, -.5, .5) - C.steer) * ease(10, dt);
  C.roll += ((R.reduced ? 0 : -turn * C.speed * par.miring) - C.roll) * ease(6, dt);
  C.pitch += ((R.reduced ? 0 : clamp((C.speed - before) / Math.max(dt, .001) * -par.angguk, -.07, .07)) - C.pitch) * ease(5, dt);
  P.x = C.x; P.z = C.z; P.y = 0; P.yaw = C.heading; P.vx = fx * C.speed; P.vz = fz * C.speed; P.grounded = true;
  if (Math.abs(C.speed) > 4 && !par.senyap) {
    S.emit += dt * Math.abs(C.speed) * 1.6;
    while (S.emit >= 1) { S.emit--; const s = Math.random() < .5 ? -.9 : .9; R.parts.emit('#efe2c4', C.x - fx * 1.5 + fz * s, .2, C.z - fz * 1.5 - fx * s, -fx + (Math.random() - .5), .8, -fz + (Math.random() - .5), .2, .55); }
  }
  if (!par.senyap) engineSet(.028 + Math.abs(C.speed) * .0022, Math.abs(C.speed));
}

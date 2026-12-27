// Kamera otomatis. Jarak tidak pernah diperpendek: kamera naik melewati bangunan, pohon dan kanopi dipudarkan.
import {PI,clamp,ease,wrap} from './util.js';
import {R,P,S,cam} from './keadaan.js';

export function clearFrac(ax, ay, az, bx, by, bz) {
  // bagian garis pemain→kamera yang tidak terhalang (0..1)
  const occ = R.zona.occ;
  let best = 1;
  for (let i = 0; i < occ.length; i++) { if (occ[i].mati) continue; const t = entry(occ[i], ax, ay, az, bx - ax, by - ay, bz - az, .1, best); if (t > 0) best = t; }
  return best;
}
// titik masuk garis ke kotak (0 = tidak kena)
export function entry(s, ax, ay, az, dx, dy, dz, m, max) {
  let t0 = 0, t1 = max;
  if (Math.abs(dx) < 1e-6) { if (ax < s.x0 - m || ax > s.x1 + m) return 0; }
  else { let a = (s.x0 - m - ax) / dx, b = (s.x1 + m - ax) / dx; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; }
  if (Math.abs(dy) < 1e-6) { if (ay < s.y0 - m || ay > s.y1 + m) return 0; }
  else { let a = (s.y0 - m - ay) / dy, b = (s.y1 + m - ay) / dy; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; }
  if (Math.abs(dz) < 1e-6) { if (az < s.z0 - m || az > s.z1 + m) return 0; }
  else { let a = (s.z0 - m - az) / dz, b = (s.z1 + m - az) / dz; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; }
  return t0 <= t1 ? t0 : 0;
}
export const PMAX = 1.42, TURNS = [.45, -.45, .9, -.9, 1.4, -1.4, 2, -2, 2.6, -2.6, PI];
// Sudut tunduk terkecil agar pemain terlihat: lewat di atas benda, atau kamera berhenti sebelum benda itu
export function needPitch(yaw, base, dist) {
  const dx = -Math.sin(yaw), dz = -Math.cos(yaw), reach = dist * Math.cos(base) + .4;
  const occ = R.zona.occ;
  let need = base;
  for (let side = -1; side <= 1; side++) {
    const ox = cam.tx - dz * side * .25, oz = cam.tz + dx * side * .25;
    for (let i = 0; i < occ.length; i++) {
      const s = occ[i];
      if (s.mati || s.y1 <= cam.ty) continue;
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
export function stepCamera(dt, mag, rel, snap) {
  const camera = R.camera, ghost = R.ghost, driving = S.mode === 'car', max = R.reduced ? 1 : 1.7, C = driving ? S.kend.st : null;
  // geseran titik pandang yang diminta misi (0 bila tidak diminta)
  cam.gx = snap ? cam.ox : cam.gx + (cam.ox - cam.gx) * ease(3, dt);
  cam.gz = snap ? cam.oz : cam.gz + (cam.oz - cam.gz) * ease(3, dt);
  cam.tx += (P.x + cam.gx - cam.tx) * (snap ? 1 : ease(12, dt));
  cam.tz += (P.z + cam.gz - cam.tz) * (snap ? 1 : ease(12, dt));
  cam.ty += (Math.max(0, P.y) + 1.3 - cam.ty) * (snap ? 1 : ease(5, dt));
  const port = camera.aspect < .8;
  const D = (driving ? S.kend.par.kamJarak : 8.4) * (port ? 1.12 : 1), base = driving ? S.kend.par.kamTunduk : R.zona.fisika.kamTunduk || .4;
  cam.dist += (D - cam.dist) * (snap ? 1 : ease(3, dt));
  let want = 0;
  if (mag) {
    want = -Math.sin(rel) * mag * (driving ? 1.25 * Math.min(1, Math.abs(C.speed) / 4) : .95);
    if (driving) want += clamp(wrap(C.heading - cam.yaw) * 2, -1.3, 1.3) * Math.max(0, Math.cos(rel)) * Math.min(1, Math.abs(C.speed) / 5);
  }
  // terlalu curam: putar pelan ke sisi yang lapang
  if (needPitch(cam.yaw, base, cam.dist) > base + .5) for (let i = 0; i < TURNS.length; i++)
    if (needPitch(cam.yaw + TURNS[i], base, cam.dist) < base + .3) { want += clamp(TURNS[i] * 1.5, -1.2, 1.2); break; }
  // misi boleh meminta pandangan tertentu untuk sementara; tetap lewat batas laju di bawah
  if (cam.lihat !== null) want = wrap(cam.lihat - cam.yaw) * 2.5;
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
export function fade(dt, snap) {
  const c = R.camera.position, px = P.x, py = P.y + 1, pz = P.z, faders = R.zona.pudar;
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

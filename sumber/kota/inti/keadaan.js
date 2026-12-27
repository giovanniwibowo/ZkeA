// Keadaan bersama. Objeknya tetap (diisi ulang, tidak diganti) supaya acuan dari luar tidak basi.
export const R = {renderer: null, lost: false, built: false, running: false, paused: false, hooks: null, el: null, ui: {},
  scene: null, camera: null, kid: null, rocket: null, blobs: null, parts: null, arrows: null, ghost: null, space: null,
  lambert: null, lembut: null, zona: null, reduced: false, modus: null};
// cara bergerak tambahan (pesawat): {id, langkah(dt, mag, rel), kamera(dt, snap), pose(dt), aksi(), act(), batal(), status()}
export function pasangModus(m) { R.modus = m; }
export const S = {};
export const P = {x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, grounded: true};
export const C = {x: 0, z: 0, heading: 0, speed: 0, spin: 0, roll: 0, pitch: 0, steer: 0};
export const cam = {lihat: null, ox: 0, oz: 0, gx: 0, gz: 0, rate: 0, yaw: Math.PI, pitch: .42, dist: 9, tx: 0, ty: 1.3, tz: 12};
export const input = {x: 0, y: 0, jx: 0, jy: 0, keys: new Set(), joyId: null, ax: 0, ay: 0, ox: 0, oy: 0};

export function reset() {
  Object.assign(S, {t: 0, got: 0, stars: [], drove: false, launched: false, goal: '', ingat: {}, coyote: 0, jumpBuf: 0, idle: 0, play: 0, nextBreak: 600, walk: 0, wave: 2.2, step: 0,
    sayT: 0, sayPri: 0, queue: null, hello: null, hint: '', hintSay: '', drivenFrom: 0, moved: false, tapped: false, demo: 0, tapUntil: 0, emit: 0, bumpAt: 0, honkAt: 0,
    nearCarTold: false, nearPadTold: ''});
  masukZona();
}
// posisi dan keadaan sesaat saat masuk ke R.zona (mulai baru maupun pindah zona)
export function masukZona() {
  const z = R.zona, m = z.mulai;
  Object.assign(S, {mode: 'walk', kend: null, dalamMisi: false, action: 'jump', actLock: 0, squash: 0, safeX: z.fisika.aman.x, safeZ: z.fisika.aman.z,
    saw: z.sapaan.map(() => false), splashT: 0, left: null, rk: null, cut: false, dekat: null});
  Object.assign(P, {x: m.x, y: 0, z: m.z, vx: 0, vy: 0, vz: 0, yaw: m.yaw, grounded: true});
  for (const k of z.kendaraan) pulangkan(k);
  Object.assign(cam, {rate: 0, yaw: Math.PI, pitch: .42, dist: 9, tx: P.x, ty: 1.3, tz: P.z});
}
// Kendaraan kembali ke tempat parkirnya; kotak padat parkirnya aktif lagi
export function pulangkan(k) {
  Object.assign(k.st, {x: k.rumah.x, z: k.rumah.z, heading: k.rumah.h, speed: 0, spin: 0, roll: 0, pitch: 0, steer: 0});
  if (k.kotak) k.kotak.mati = false;
}

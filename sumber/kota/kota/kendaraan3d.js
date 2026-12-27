// Model kendaraan misi: depan = +z. Bentuk: {g, body, setWheels, lengan?}
import {Group,Mesh,InstancedMesh,Object3D,DynamicDrawUsage} from 'three';
import {Bld} from '../geo.js';

function roda(mat, r, x, z) {
  const w = new Bld();
  w.cyl('#2b3346', 0, 0, 0, r, r, .46, 14, 0, 0, Math.PI / 2); w.cyl('#eef2fa', 0, 0, 0, r * .46, r * .46, .5, 10, 0, 0, Math.PI / 2);
  w.box('#8b96ad', 0, 0, 0, .53, r * .7, .1, 0); w.box('#8b96ad', 0, 0, 0, .53, .1, r * .7, 0);
  const m = new InstancedMesh(w.geometry(), mat, 4), o = new Object3D();
  m.instanceMatrix.setUsage(DynamicDrawUsage); o.rotation.order = 'YXZ';
  let a = null, b = null;
  const setWheels = (spin, steer) => {
    // kendaraan parkir tidak mengunggah apa pun
    if (spin === a && steer === b) return;
    a = spin; b = steer;
    for (let i = 0; i < 4; i++) { o.position.set(i % 2 ? x : -x, r, i < 2 ? z : -z); o.rotation.set(spin, i < 2 ? steer : 0, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }
    m.instanceMatrix.needsUpdate = true;
  };
  setWheels(0, 0); m.computeBoundingSphere();
  return {m, setWheels};
}
function rakit(mat, b, r) {
  const g = new Group(), body = new Group();
  body.add(new Mesh(b.geometry(), mat)); g.add(body);
  if (r) g.add(r.m);
  return {g, body, setWheels: r ? r.setWheels : () => {}};
}

// Bus wisata atap terbuka: sopir dan penumpang terlihat jelas dari belakang
export const KURSI = [[-.6, .65], [.6, .65], [-.6, -.65], [.6, -.65], [0, -1.95]];
export const LANTAI = 1.42;
export function makeBus(mat) {
  const b = new Bld(), K = '#ffc928', M = '#e8364f', P = '#fff';
  b.box(K, 0, .98, 0, 2.7, .88, 6.8, .34, 0, .18);
  b.box(M, 0, .98, 0, 2.76, .2, 6.84, 0);
  b.box('#8a6a55', 0, LANTAI, -.1, 2.3, .06, 6.1, 0);
  // dinding rendah, tiang, dan pegangan
  for (const s of [-1, 1]) {
    b.box(K, s * 1.24, 1.66, -.3, .22, .5, 6.1, .08); b.box(P, s * 1.24, 2.28, -.3, .12, .12, 6, .04);
    for (let z = -3.2; z <= 2.5; z += 1.42) b.box(P, s * 1.24, 2.07, z, .12, .4, .12, 0);
    b.ball('#fff6c0', s * .85, 1.05, 3.4, .26, 1); b.box('#ffb400', s * .9, 1.05, -3.41, .42, .3, .1, .04);
  }
  b.box(K, 0, 1.75, -3.22, 2.7, .66, .34, .14); b.box(P, 0, 2.14, -3.22, 2.4, .14, .2, .06);
  // hidung bulat, kaca depan, dan senyum
  b.box(K, 0, 1.72, 2.98, 2.7, .62, .84, .28); b.box('#9fdcff', 0, 2.3, 2.8, 2.2, .56, .1, .04); b.box(P, 0, 2.62, 2.8, 2.45, .12, .18, .05);
  for (const s of [-1, 1]) b.box(P, s * 1.17, 2.3, 2.8, .13, .6, .16, .04);
  b.torus('#7a3d20', 0, 1.18, 3.42, .46, .07, 0, 0, Math.PI, 8); b.box('#c9d3e6', 0, .6, 3.42, 2.3, .24, .2, .08); b.box('#c9d3e6', 0, .6, -3.42, 2.3, .24, .2, .08);
  // kursi
  for (const [x, z] of KURSI) { b.box('#35b4ff', x, 1.55, z, .84, .2, .7, .07); b.box('#2f80ed', x, 1.9, z - .42, .84, .66, .16, .07); }
  b.box('#4a2a35', -.5, 1.55, 1.95, .8, .2, .6, .06); b.torus('#39415a', -.5, 2.02, 2.48, .22, .05, -.5, 0);
  return rakit(mat, b, roda(mat, .62, 1.3, 2.25));
}

// Balok di koordinat kendaraan lama (depan = +x) diputar menjadi depan = +z
const kotak = (b, c, dx, y, dz, w, h, d, ch, ao) => b.box(c, -dz, y, dx, d, h, w, ch, 0, ao);

export function makePemadam(mat) {
  const b = new Bld(), m = '#e5333f';
  kotak(b, m, -.8, 1.55, 0, 4.6, 1.7, 2.6, .25, .18); kotak(b, m, 2.45, 1.8, 0, 1.8, 2.3, 2.6, .4, .15);
  kotak(b, '#9fdcff', 3.3, 2.35, 0, .2, .8, 2.1, .06); kotak(b, '#9fdcff', 2.45, 2.35, 0, 1.2, .8, 2.68, .08);
  kotak(b, '#fff', -.8, 1.2, 0, 4.7, .24, 2.68, 0); kotak(b, '#35b4ff', 2.4, 3.12, 0, .6, .3, 1.4, .1);
  for (const dz of [-.55, .55]) kotak(b, '#dfe6f2', -.9, 2.95, dz, 4.8, .14, .14, 0);
  for (let i = 0; i < 9; i++) kotak(b, '#dfe6f2', -3 + i * .52, 2.95, 0, .12, .1, 1.1, 0);
  for (const s of [-1, 1]) b.ball('#fff6c0', s * .8, 1.25, 3.4, .2, 0);
  return rakit(mat, b, roda(mat, .62, 1.2, 2.2));
}

export function makeEkskavator(mat) {
  const b = new Bld();
  for (const dz of [-1.1, 1.1]) { kotak(b, '#39415a', 0, .5, dz, 4, .9, .75, .4); for (const dx of [-1.3, 0, 1.3]) b.cyl('#aab4c8', -dz, .5, dx, .25, .25, .82, 8, 0, 0, Math.PI / 2); }
  kotak(b, '#ffb400', -.4, 1.35, 0, 3.1, .85, 2.2, .25, .15); kotak(b, '#ffb400', -.9, 2.45, .45, 1.6, 1.4, 1.2, .2); kotak(b, '#9fdcff', -.85, 2.6, .45, 1.68, .75, 1.0, .08);
  const v = rakit(mat, b, null);
  // lengan terpisah supaya bisa digerakkan; pangkalnya di (0.55, 1.6, 0.6)
  const a = new Bld();
  a.rbox('#ffc928', 0, .95, .85, .45, 2.9, .45, .12, .75, 0, 0); a.rbox('#ffc928', 0, .85, 2.25, .38, 2.4, .38, .1, -.45, 0, 0);
  a.box('#7a8399', 0, -.4, 2.85, 1.1, .7, 1.2, .25);
  v.lengan = new Mesh(a.geometry(), mat); v.lengan.position.set(.55, 1.6, .6); v.body.add(v.lengan);
  return v;
}

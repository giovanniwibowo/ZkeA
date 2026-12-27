// Pesawat kecil bermuka lucu, kokpit terbuka supaya anak terlihat. Depan = +z, roda di y = 0.
import {Group,Mesh} from 'three';
import {Bld,PI,TAU} from 'kota-inti';

const KUNING = '#ffcb2e', MERAH = '#ff4b55', PUTIH = '#ffffff', GELAP = '#2b3346';
// tempat duduk anak (koordinat pesawat) dan skalanya
export const KURSI = {x: 0, y: 1.42, z: -.2, s: .95};
export const HIDUNG = 2.75;

export function buatPesawat(mat) {
  const g = new Group(), b = new Bld();
  // badan: tengah, hidung bulat, ekor mengecil
  b.cyl(KUNING, 0, 1.35, .35, .95, .95, 2.1, 14, PI / 2);
  b.ball(KUNING, 0, 1.35, 1.4, .95, 2);
  b.cyl(KUNING, 0, 1.45, -1.9, .95, .34, 2.4, 14, PI / 2);
  b.ball(KUNING, 0, 1.45, -3.1, .34, 1);
  b.cyl(MERAH, 0, 1.35, .95, .98, .98, .22, 14, PI / 2);
  b.cyl(PUTIH, 0, 1.35, -.95, .98, .9, .2, 14, PI / 2);
  // kokpit
  b.torus(GELAP, 0, 2.27, -.2, .66, .11, PI / 2, 0, TAU, 16);
  b.cyl('#4a2a35', 0, 2.26, -.2, .62, .62, .08, 16);
  b.rbox('#bfe9ff', 0, 2.52, .52, 1, .46, .08, .03, -.5, 0, 0);
  // muka: mata besar di atas hidung (terlihat dari belakang-atas), pipi, senyum
  for (const s of [-1, 1]) {
    b.ball(PUTIH, s * .4, 2.14, 1.5, .34, 1);
    b.ball(GELAP, s * .39, 2.3, 1.7, .17, 1);
    b.ball(PUTIH, s * .39 + .07, 2.42, 1.74, .055, 0);
    b.ball('#ff8fa8', s * .68, 1.38, 2.02, .16, 0, .7);
  }
  b.torus('#8a2f3a', 0, 1.2, 2.3, .28, .05, -.2, 0, PI, 10);
  // sayap rendah, ujung putih
  b.box(MERAH, 0, 1.02, .45, 6.6, .24, 1.7, .11);
  for (const s of [-1, 1]) { b.box(PUTIH, s * 3.75, 1.02, .45, 1, .25, 1.68, .11); b.box('#35b4ff', s * 2.2, 1.155, .45, .7, .03, 1.6, 0); }
  // ekor
  b.box(MERAH, 0, 1.6, -2.85, 3, .18, .95, .08);
  b.rbox(MERAH, 0, 2.2, -3.05, .2, 1.15, .8, .08, -.25, 0, 0);
  b.ball(PUTIH, 0, 2.82, -3.22, .17, 1);
  // roda
  for (const [x, z] of [[-.85, .8], [.85, .8], [0, -2.4]]) {
    b.box('#8b96ad', x * .9, .62, z, .14, .7, .16, 0);
    b.cyl(GELAP, x, .3, z, .3, .3, .22, 10, 0, 0, PI / 2); b.cyl('#eef2fa', x, .3, z, .13, .13, .25, 8, 0, 0, PI / 2);
  }
  // baling-baling
  const q = new Bld();
  q.ball(MERAH, 0, 0, .06, .26, 1);
  for (let i = 0; i < 3; i++) {
    const a = i * TAU / 3;
    q.rbox('#39415a', -Math.sin(a) * .65, Math.cos(a) * .65, 0, .24, 1.15, .07, .03, 0, 0, a);
    q.rbox(PUTIH, -Math.sin(a) * 1.18, Math.cos(a) * 1.18, 0, .25, .2, .08, .02, 0, 0, a);
  }
  const prop = new Mesh(q.geometry(), mat);
  prop.position.set(0, 1.35, HIDUNG - .34);
  g.add(new Mesh(b.geometry(), mat), prop);
  g.rotation.order = 'YXZ';
  return {g, prop};
}

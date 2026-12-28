// Kapal kecil terbuka: depan = +z. Zavi duduk di atasnya dengan helm, jadi ia selalu terlihat dari belakang.
import {Group,Mesh,MeshBasicMaterial,ConeGeometry,DoubleSide} from 'three';
import {Bld,PI,TAU} from 'kota-inti';

export function kapal(lambert) {
  const g = new Group(), badan = new Group(), b = new Bld();
  // badan bulat lonjong, hidung merah, kubah hidung kuning
  b.cyl('#f4f7ff', 0, 0, -.15, 1.05, 1.15, 2.1, 18, PI / 2);
  b.cyl('#ff4b55', 0, 0, 1.4, .42, 1.05, 1.05, 18, PI / 2); b.ball('#ffd21f', 0, 0, 1.98, .42, 2);
  b.cyl('#35b4ff', 0, 0, .55, 1.14, 1.14, .24, 18, PI / 2); b.cyl('#35b4ff', 0, 0, -1.22, 1.17, 1.17, .22, 18, PI / 2);
  // bibir kokpit
  b.torus('#ffd21f', 0, .98, -.2, .7, .14, PI / 2, 0, TAU, 20);
  for (const s of [-1, 1]) {
    // sayap pendek dengan lampu di ujung
    b.rbox('#35b4ff', s * 1.6, -.25, -.45, 1.35, .2, 1.05, .09, 0, s * .25, s * -.16); b.ball('#ffd21f', s * 2.3, -.38, -.62, .26, 1);
    // jendela samping
    b.ball('#ffd21f', s * 1.02, .2, .05, .36, 2); b.ball('#8fe0ff', s * 1.16, .22, .05, .29, 2);
    // mesin
    b.cyl('#6c7791', s * .62, -.45, -1.55, .34, .44, .55, 14, PI / 2); b.cyl('#2b3346', s * .62, -.45, -1.84, .25, .25, .06, 14, PI / 2);
  }
  // sirip belakang
  for (const s of [-1, 1]) { b.rbox('#ff4b55', s * .92, .72, -1.05, .2, .95, .7, .09, -.35, 0, s * -.5); b.ball('#ffd21f', s * 1.16, 1.14, -1.27, .19, 1); }
  badan.add(new Mesh(b.geometry(), lambert));
  const f = new Bld();
  for (const s of [-1, 1]) {
    f.add(new ConeGeometry(.34, 1.3, 10).toNonIndexed(), '#ff8c1f', s * .62, -.45, -2.5, -PI / 2);
    f.add(new ConeGeometry(.2, .85, 10).toNonIndexed(), '#fff07a', s * .62, -.45, -2.3, -PI / 2);
  }
  const api = new Mesh(f.geometry(true), new MeshBasicMaterial({vertexColors: true, fog: false}));
  // nyala memanjang dari mulut mesin
  api.geometry.translate(0, 0, 1.85);
  api.position.z = -1.85;
  badan.add(api);
  // buritan putih berbintang: sisi yang selalu dilihat anak, warnanya tidak digelapkan lampu
  const t = new Bld();
  t.cyl('#eef3ff', 0, 0, -1.38, .86, .9, .1, 24, PI / 2);
  const titik = (a, q) => [Math.sin(a) * q, .08 + Math.cos(a) * q, -1.45];
  for (let i = 0; i < 5; i++) { const a = i * TAU / 5; t.tri('#ffb81c', titik(0, 0), titik(a, .62), titik(a - .63, .27)); t.tri('#ffb81c', titik(0, 0), titik(a + .63, .27), titik(a, .62)); }
  badan.add(new Mesh(t.geometry(), new MeshBasicMaterial({vertexColors: true, fog: false, side: DoubleSide})));
  g.add(badan);
  return {g, badan, api};
}

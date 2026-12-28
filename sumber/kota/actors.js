import {Group,Mesh,MeshLambertMaterial,MeshBasicMaterial,InstancedMesh,Object3D,PlaneGeometry,IcosahedronGeometry,Color,DynamicDrawUsage,TorusGeometry} from 'three';
import {Bld,starGeometry} from './geo.js';

const mesh = (b, mat, penuh) => new Mesh(b.geometry(penuh), mat);

// Zavi: depan = +z. Tinggi, letak sendi, dan telapak sama untuk semua rasa gerak.
const KULIT = '#e4b48b', RAMBUT = '#241e24', TOSKA = '#19a7b8';
export function makeKid(mat) {
  const g = new Group(), body = new Group(), t = new Bld();
  // kaus kuning, celana biru, leher
  t.box('#ffc928', 0, .88, 0, .72, .54, .48, .17); t.box('#2f4a8a', 0, .6, 0, .74, .17, .5, .05); t.cyl(KULIT, 0, 1.16, 0, .13, .13, .14, 8);
  // syal: segitiga di dada, ujungnya berkibar di atas ransel
  t.torus(TOSKA, 0, 1.15, 0, .23, .08, Math.PI / 2); t.ball(TOSKA, -.14, 1.17, -.33, .14, 0);
  t.tri(TOSKA, [-.2, 1.12, .29], [0, .9, .29], [.2, 1.12, .29]);
  t.tri(TOSKA, [.04, 1.24, -.57], [-.34, 1.18, -.57], [-.33, .74, -.6]); t.tri('#138494', [-.1, 1.22, -.58], [-.2, 1.2, -.58], [.04, .84, -.6]);
  // ransel oranye dan talinya
  t.box('#e8702a', 0, .9, -.37, .6, .6, .3, .12); t.box('#c9561f', 0, 1.1, -.45, .56, .18, .2, .07); t.box('#ffd21f', 0, .74, -.53, .4, .24, .07, .03);
  for (const s of [-1, 1]) t.box('#e8702a', s * .23, .98, .25, .09, .34, .03, 0);
  // kepala dan rambut hitam rapi berponi menyamping
  t.box(KULIT, 0, 1.52, .01, .84, .74, .74, .3);
  t.box(RAMBUT, 0, 1.82, -.02, .9, .32, .82, .15); t.box(RAMBUT, 0, 1.66, -.24, .89, .5, .36, .17); t.box('#54474f', .08, 1.77, -.425, .42, .07, .02, 0); t.box('#54474f', -.24, 1.72, -.423, .13, .07, .02, 0);
  t.rbox(RAMBUT, -.13, 1.8, .36, .56, .17, .12, .06, 0, 0, .17); t.rbox(RAMBUT, .27, 1.8, .36, .3, .14, .1, .05, 0, 0, -.35);
  t.rbox(RAMBUT, .1, 2.04, -.08, .15, .24, .16, .07, 0, 0, -.7); t.rbox(RAMBUT, -.05, 2.01, -.1, .12, .18, .14, .05, 0, 0, .3); t.rbox('#54474f', -.14, 1.985, -.1, .3, .02, .3, 0, 0, .5, 0);
  // wajah: mata, alis, pipi, senyum dengan gigi ompong
  t.box('#9c2f3a', 0, 1.32, .375, .27, .12, .04, .05);
  for (const s of [-1, 1]) {
    t.ball(KULIT, s * .46, 1.46, -.02, .13, 1); t.box(RAMBUT, s * .43, 1.67, .01, .08, .26, .44, 0);
    t.ball('#2b2238', s * .16, 1.53, .37, .065, 1, 1.25); t.ball('#fff', s * .16 + .022, 1.565, .43, .022, 0);
    t.box(RAMBUT, s * .17, 1.66, .385, .14, .035, .02, 0); t.ball('#f08b7b', s * .27, 1.41, .345, .065, 0, .65);
    }
  // satu gigi ompong
  t.box('#fff', -.055, 1.355, .398, .11, .052, .012, 0); t.box('#fff', .082, 1.355, .398, .06, .052, .012, 0);
  t.ball('#cf9669', 0, 1.44, .385, .033, 0);
  body.add(mesh(t, mat));
  const limb = build => { const b = new Bld(); build(b); return mesh(b, mat); };
  const arm = () => limb(b => { b.box('#ffc928', 0, -.15, 0, .23, .34, .25, .09); b.box(KULIT, 0, -.39, 0, .17, .22, .19, .06); b.ball(KULIT, 0, -.52, 0, .115, 1); });
  const leg = () => limb(b => { b.box('#2f4a8a', 0, -.06, 0, .3, .17, .32, .06); b.box(KULIT, 0, -.22, 0, .2, .2, .22, .06); b.box('#fff', 0, -.33, 0, .23, .1, .25, .03); b.box('#d6223b', 0, -.425, .05, .31, .15, .43, .07); b.box('#fff', 0, -.5, .05, .32, .04, .44, 0); });
  const aL = arm(), aR = arm(), lL = leg(), lR = leg();
  aL.position.set(-.48, 1.08, 0); aR.position.set(.48, 1.08, 0); lL.position.set(-.2, .52, 0); lR.position.set(.2, .52, 0);
  body.add(aL, aR); g.add(body, lL, lR);
  return {g, body, aL, aR, lL, lR};
}

// Mobil merah terbuka: depan = +z
export function makeCar(mat) {
  const g = new Group(), body = new Group(), b = new Bld();
  b.box('#e8303f', 0, .72, 0, 1.9, .62, 3.2, .28); b.box('#ff4b55', 0, 1.06, 1.02, 1.7, .26, 1.05, .12); b.box('#ff4b55', 0, 1.08, -1.2, 1.7, .3, .72, .12);
  for (const s of [-1, 1]) { b.box('#e8303f', s * .84, 1.12, -.2, .22, .36, 1.45, .09); b.box('#fff', s * .965, .76, 0, .03, .13, 2.6, 0); b.box('#fff6b0', s * .58, .84, 1.58, .42, .3, .12, .06); b.box('#ffb400', s * .62, .86, -1.59, .36, .24, .1, .04); }
  b.box('#4a2a35', 0, 1.05, -.2, 1.45, .04, 1.4, 0); b.box('#ffd21f', 0, 1.3, -.82, 1.2, .55, .24, .1);
  // kaca depan
  b.rbox('#bfe9ff', 0, 1.48, .5, 1.5, .5, .08, .03, -.28, 0, 0); b.box('#fff', 0, 1.74, .43, 1.62, .1, .12, .03);
  b.box('#fff', 0, 1.205, 1.02, .28, .02, .95, 0);
  b.box('#c9d3e6', 0, .52, 1.66, 1.7, .22, .18, .07); b.box('#c9d3e6', 0, .52, -1.66, 1.7, .22, .18, .07);
  b.torus('#39415a', -.3, 1.33, .12, .22, .05, -.5, 0);
  body.add(mesh(b, mat)); g.add(body);
  const w = new Bld();
  w.cyl('#2b3346', 0, 0, 0, .46, .46, .36, 14, 0, 0, Math.PI / 2); w.cyl('#eef2fa', 0, 0, 0, .23, .23, .4, 10, 0, 0, Math.PI / 2);
  w.box('#8b96ad', 0, 0, 0, .43, .36, .09, 0); w.box('#8b96ad', 0, 0, 0, .43, .09, .36, 0);
  const wheels = new InstancedMesh(w.geometry(), mat, 4);
  wheels.instanceMatrix.setUsage(DynamicDrawUsage); wheels.frustumCulled = false; g.add(wheels);
  const o = new Object3D(); o.rotation.order = 'YXZ';
  const setWheels = (spin, steer) => {
    for (let i = 0; i < 4; i++) {
      o.position.set(i % 2 ? .99 : -.99, .46, i < 2 ? 1.05 : -1.05); o.rotation.set(spin, i < 2 ? steer : 0, 0); o.updateMatrix(); wheels.setMatrixAt(i, o.matrix);
    }
    wheels.instanceMatrix.needsUpdate = true;
  };
  setWheels(0, 0);
  return {g, body, setWheels};
}

// Roket: dasar di y = 0
export function makeRocket(mat) {
  const g = new Group(), b = new Bld();
  b.cyl('#f4f7ff', 0, 3.6, 0, 1.35, 1.55, 4.6, 16); b.cyl('#f4f7ff', 0, 6.55, 0, .95, 1.35, 1.3, 16); b.cone('#ff4b55', 0, 8.1, 0, .96, 1.9, 16); b.ball('#ffd21f', 0, 9.1, 0, .18, 1);
  b.cyl('#ff4b55', 0, 1.55, 0, 1.57, 1.57, .5, 16); b.cyl('#35b4ff', 0, 5.85, 0, 1.36, 1.38, .3, 16); b.cyl('#6c7791', 0, 1.05, 0, 1.0, 1.25, .6, 12);
  b.torus('#ff4b55', 0, 4.5, 1.43, .62, .15, 0, 0, Math.PI * 2, 16); b.cyl('#8fd8ff', 0, 4.5, 1.36, .6, .6, .18, 16, Math.PI / 2);
  b.ball('#fff', -.2, 4.7, 1.47, .12, 0);
  // pintu
  b.box('#35b4ff', 0, 2.45, 1.47, .95, 1.25, .18, .2); b.ball('#ffd21f', .25, 2.45, 1.6, .08, 0);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4, s = Math.sin(a), c = Math.cos(a);
    b.box('#ff4b55', s * 1.8, 1.55, c * 1.8, .26, 2.2, 1.1, .1, a); b.box('#ff4b55', s * 2.2, .75, c * 2.2, .34, 1.4, .7, .12, a);
  }
  g.add(mesh(b, mat));
  const f = new Bld();
  f.cone('#ff8c1f', 0, -1.15, 0, 1.05, 3.2, 10); f.cone('#ffe34d', 0, -.6, .02, .72, 2.1, 10);
  const flame = mesh(f, new MeshBasicMaterial({vertexColors: true, fog: false}), true);
  // kerucut dibalik: ujung ke bawah
  flame.geometry.scale(1, -1, 1); flame.geometry.translate(0, -1.2, 0);
  const idx = flame.geometry.attributes.position, col = flame.geometry.attributes.color;
  // balik urutan segitiga setelah pencerminan
  for (let i = 0; i < idx.count; i += 3) for (const at of [idx, col]) for (let k = 0; k < 3; k++) { const t = at.array[(i + 1) * 3 + k]; at.array[(i + 1) * 3 + k] = at.array[(i + 2) * 3 + k]; at.array[(i + 2) * 3 + k] = t; }
  flame.position.y = .9; flame.visible = false; g.add(flame);
  // Zavi di jendela: hanya tampil selama ia di dalam roket
  const p = new Bld();
  p.cyl(RAMBUT, 0, 4.57, 1.465, .34, .34, .05, 14, Math.PI / 2); p.cyl(KULIT, 0, 4.47, 1.5, .28, .28, .05, 14, Math.PI / 2);
  p.box(RAMBUT, -.04, 4.69, 1.53, .45, .13, .04, .02); p.box('#ffc928', 0, 4.1, 1.49, .56, .19, .06, .02); p.box(TOSKA, 0, 4.18, 1.53, .34, .09, .03, 0);
  for (const s of [-1, 1]) p.ball('#2b2238', s * .11, 4.52, 1.53, .045, 0);
  p.box('#9c2f3a', 0, 4.34, 1.53, .18, .08, .02, .02); p.box('#fff', -.04, 4.36, 1.545, .04, .03, .01, 0); p.box('#fff', .04, 4.36, 1.545, .04, .03, .01, 0);
  const pilot = mesh(p, mat); pilot.visible = false; g.add(pilot);
  return {g, flame, pilot};
}

export function makeBlobs(tex, n) {
  const geo = new PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
  const m = new InstancedMesh(geo, new MeshBasicMaterial({map: tex, transparent: true, depthWrite: false, opacity: .38}), n), o = new Object3D();
  m.instanceMatrix.setUsage(DynamicDrawUsage); m.frustumCulled = false; m.renderOrder = 2;
  return {mesh: m, set(i, x, y, z, w, d = w, ry = 0) { o.position.set(x, y, z); o.rotation.y = ry; o.scale.set(w, 1, d); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.instanceMatrix.needsUpdate = true; }};
}

export function makeStars(n) {
  const m = new InstancedMesh(starGeometry(), new MeshBasicMaterial({vertexColors: true}), n);
  m.instanceMatrix.setUsage(DynamicDrawUsage); m.frustumCulled = false;
  return m;
}

// Partikel bersama: debu, busa, air, asap, kilau
export function makeParticles(n = 170) {
  let aktif = n;
  const m = new InstancedMesh(new IcosahedronGeometry(1, 0), new MeshLambertMaterial({emissive: '#777'}), n), o = new Object3D(), white = new Color('#fff');
  m.instanceMatrix.setUsage(DynamicDrawUsage); m.frustumCulled = false;
  const list = [];
  o.scale.setScalar(0); o.updateMatrix();
  for (let i = 0; i < n; i++) { list.push({life: 0, max: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 1, grav: 0}); m.setMatrixAt(i, o.matrix); m.setColorAt(i, white); }
  let next = 0;
  // warna diurai sekali saja, bukan tiap partikel
  const palet = new Map();
  const warna = c => { let w = palet.get(c); if (!w) { w = new Color(c); palet.set(c, w); } return w; };
  return {
    mesh: m,
    emit(color, x, y, z, vx, vy, vz, size, life, grav = 0) {
      const i = next; next = (next + 1) % aktif;
      const p = list[i];
      p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.s = size; p.life = p.max = life; p.grav = grav;
      m.setColorAt(i, warna(color)); m.instanceColor.needsUpdate = true;
    },
    step(dt) {
      for (let i = 0; i < n; i++) {
        const p = list[i];
        if (p.life <= 0) continue;
        p.life -= dt; p.vy -= p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        const k = Math.max(0, p.life / p.max);
        o.position.set(p.x, p.y, p.z); o.scale.setScalar(p.s * Math.min(1, k * 2)); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
        m.instanceMatrix.needsUpdate = true;
      }
    },
    // kualitas rendah: partikel lebih sedikit
    batas(k) { aktif = Math.min(n, k); next %= aktif; m.count = aktif; },
    clear() { o.scale.setScalar(0); o.updateMatrix(); for (let i = 0; i < n; i++) { list[i].life = 0; m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; }
  };
}

// Cincin oranye tembus pandang: muncul bila sesuatu menutupi pemain
export function makeGhost() {
  const m = new Mesh(new TorusGeometry(.55, .11, 6, 20), new MeshBasicMaterial({color: '#ff8c1f', fog: false, depthTest: false, transparent: true, opacity: .85}));
  m.renderOrder = 6; m.visible = false; return m;
}

// Panah penunjuk: di tanah dekat pemain dan di atas tujuan
export function makeArrows() {
  const a = new Bld();
  const chev = (z, col) => { a.quad(col, [0, 0, z + .55], [0, 0, z + .1], [-.7, 0, z - .45], [-.7, 0, z]); a.quad(col, [0, 0, z + .1], [0, 0, z + .55], [.7, 0, z], [.7, 0, z - .45]); };
  chev(-.3, '#ffffff'); chev(.45, '#ffd21f');
  const b = new Bld();
  b.box('#ffd21f', 0, .65, 0, .55, .9, .35, .08); b.cone('#ffd21f', 0, -.15, 0, .7, .8, 4, Math.PI / 4);
  const down = new Mesh(b.geometry(true), new MeshBasicMaterial({vertexColors: true, fog: false}));
  const g = down.geometry.attributes.position;
  // balik kerucut agar menunjuk ke bawah
  for (let i = 0; i < g.count; i++) if (g.getY(i) < .26) g.setY(i, -.3 - g.getY(i));
  down.material.side = 2;
  const ground = new Mesh(a.geometry(), new MeshBasicMaterial({vertexColors: true, side: 2, transparent: true, opacity: .92, depthWrite: false}));
  ground.renderOrder = 3;
  return {ground, down};
}

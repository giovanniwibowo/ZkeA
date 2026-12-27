import {Group,Mesh,MeshLambertMaterial,MeshBasicMaterial,SphereGeometry,IcosahedronGeometry,TorusGeometry,BufferGeometry,Float32BufferAttribute,Points,PointsMaterial,Color,DirectionalLight} from 'three';

function painted(r, detail, fn) {
  const g = new IcosahedronGeometry(r, detail), P = g.attributes.position, col = [], c = new Color();
  for (let i = 0; i < P.count; i += 3) {
    const x = (P.getX(i) + P.getX(i + 1) + P.getX(i + 2)) / 3 / r, y = (P.getY(i) + P.getY(i + 1) + P.getY(i + 2)) / 3 / r, z = (P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2)) / 3 / r;
    c.set(fn(x, y, z));
    for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new Float32BufferAttribute(col, 3));
  return new Mesh(g, new MeshLambertMaterial({vertexColors: true, emissive: '#222a44', fog: false}));
}

export function makeSpace() {
  const g = new Group();
  const pos = [];
  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 500; i++) {
    const a = rnd() * 6.283, y = rnd() * 2 - 1, q = Math.sqrt(1 - y * y), r = 110 + rnd() * 30;
    pos.push(Math.cos(a) * q * r, y * r, Math.sin(a) * q * r);
  }
  const sg = new BufferGeometry(); sg.setAttribute('position', new Float32BufferAttribute(pos, 3));
  const stars = new Points(sg, new PointsMaterial({color: '#fff6d0', size: 2.4, sizeAttenuation: false, fog: false, transparent: true}));
  stars.frustumCulled = false;
  const earth = painted(14, 20, (x, y, z) => {
    if (Math.abs(y) > .86) return '#f4fbff';
    const n = Math.sin(x * 4.1 + y * 2.3) + Math.sin(y * 5.3 - z * 3.7) + Math.sin(z * 4.7 + x * 3.1);
    return n > .95 ? '#4fc45c' : n > .75 ? '#e8d48a' : '#2b8fe8';
  });
  const craters = [[.3, .4, .86, .3], [-.5, .1, .85, .22], [.1, -.5, .86, .26], [.7, -.2, .68, .18], [-.2, .75, .63, .2], [-.8, -.4, .45, .25], [.85, .45, .28, .22]];
  const moon = painted(5, 14, (x, y, z) => {
    for (const [cx, cy, cz, r] of craters) { const d = Math.hypot(x - cx, y - cy, z - cz); if (d < r) return d < r * .7 ? '#9aa0b4' : '#e4e7f0'; }
    return '#c6cad8';
  });
  const ringed = new Group();
  const bands = ['#f2c879', '#e9a85c', '#f8dca0', '#d98f55'];
  ringed.add(painted(5.5, 12, (x, y) => bands[Math.floor((y + 1) * 5.5) % 4]));
  for (const [r, t, c] of [[8.6, .85, '#ffe6b0'], [10.4, .4, '#d9b476']]) {
    const m = new Mesh(new TorusGeometry(r, t, 3, 48), new MeshBasicMaterial({color: c, fog: false}));
    m.rotation.x = Math.PI / 2; m.scale.z = .12; ringed.add(m);
  }
  ringed.rotation.set(.4, 0, -.3);
  g.add(stars, earth, moon, ringed);
  g.visible = false;
  return {g, stars, earth, moon, ringed};
}

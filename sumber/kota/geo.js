import {BufferGeometry,Float32BufferAttribute,Int8BufferAttribute,Uint16BufferAttribute,Matrix4,Matrix3,Vector3,Euler,Quaternion,Color,CylinderGeometry,ConeGeometry,IcosahedronGeometry,SphereGeometry,TorusGeometry,BoxGeometry} from 'three';

const cache = new Map();
// bentuk sumber hanya perlu selama membangun
export const kosongkanCache = () => cache.clear();
const cached = (k, make) => { let g = cache.get(k); if (!g) { g = make(); if (g.index) g = g.toNonIndexed(); cache.set(k, g); } return g; };

// Balok bersudut tumpul (44 segitiga): tepinya menangkap cahaya sehingga tidak terlihat seperti kotak polos
function chamfer(w, h, d, c) {
  const hx = w / 2, hy = h / 2, hz = d / 2, pos = [], nor = [];
  c = Math.min(c, hx * .9, hy * .9, hz * .9);
  const P = (ax, sx, sy, sz) => [sx * (ax === 0 ? hx : hx - c), sy * (ax === 1 ? hy : hy - c), sz * (ax === 2 ? hz : hz - c)];
  const tri = (a, b, e) => {
    const u = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], v = [e[0]-a[0], e[1]-a[1], e[2]-a[2]];
    let n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
    const l = Math.hypot(...n) || 1; n = n.map(x => x / l);
    if (n[0]*(a[0]+b[0]+e[0]) + n[1]*(a[1]+b[1]+e[1]) + n[2]*(a[2]+b[2]+e[2]) < 0) { const t = b; b = e; e = t; n = n.map(x => -x); }
    pos.push(...a, ...b, ...e); nor.push(...n, ...n, ...n);
  };
  const quad = (a, b, e, f) => { tri(a, b, e); tri(a, e, f); };
  for (const s of [-1, 1]) {
    quad(P(0,s,-1,-1), P(0,s,1,-1), P(0,s,1,1), P(0,s,-1,1));
    quad(P(1,-1,s,-1), P(1,1,s,-1), P(1,1,s,1), P(1,-1,s,1));
    quad(P(2,-1,-1,s), P(2,1,-1,s), P(2,1,1,s), P(2,-1,1,s));
  }
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    quad(P(0,a,b,-1), P(0,a,b,1), P(1,a,b,1), P(1,a,b,-1));
    quad(P(0,a,-1,b), P(0,a,1,b), P(2,a,1,b), P(2,a,-1,b));
    quad(P(1,-1,a,b), P(1,1,a,b), P(2,1,a,b), P(2,-1,a,b));
    for (const e of [-1, 1]) tri(P(0,a,b,e), P(1,a,b,e), P(2,a,b,e));
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  return g;
}

const M = new Matrix4(), N = new Matrix3(), V = new Vector3(), S = new Vector3(), Q = new Quaternion(), E = new Euler(), C = new Color(), ONE = new Vector3(1, 1, 1);

// Pengumpul bentuk berwarna menjadi satu geometri (satu draw call)
export class Bld {
  constructor() { this.p = []; this.n = []; this.c = []; }
  add(geom, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, ao = 0, scale = ONE) {
    M.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.copy(scale)); N.getNormalMatrix(M);
    const P = geom.attributes.position, Nr = geom.attributes.normal;
    C.set(color);
    let lo = 1e9, hi = -1e9;
    if (ao) for (let i = 0; i < P.count; i++) { const py = P.getY(i); if (py < lo) lo = py; if (py > hi) hi = py; }
    for (let i = 0; i < P.count; i++) {
      // ao: bagian bawah sedikit lebih gelap, memberi kesan bayangan kontak
      const f = ao ? 1 - ao * (1 - (P.getY(i) - lo) / (hi - lo || 1)) : 1;
      V.fromBufferAttribute(P, i).applyMatrix4(M); this.p.push(V.x, V.y, V.z);
      V.fromBufferAttribute(Nr, i).applyMatrix3(N).normalize(); this.n.push(V.x, V.y, V.z);
      this.c.push(C.r * f, C.g * f, C.b * f);
    }
    return this;
  }
  // Balok membulat, y = titik tengah
  box(color, x, y, z, w, h, d, c = .15, ry = 0, ao = 0) {
    return this.add(cached(`c${w},${h},${d},${c}`, () => c ? chamfer(w, h, d, c) : new BoxGeometry(w, h, d)), color, x, y, z, 0, ry, 0, ao);
  }
  rbox(color, x, y, z, w, h, d, c, rx, ry, rz) { return this.add(cached(`c${w},${h},${d},${c}`, () => c ? chamfer(w, h, d, c) : new BoxGeometry(w, h, d)), color, x, y, z, rx, ry, rz); }
  cyl(color, x, y, z, r1, r2, h, seg = 10, rx = 0, ry = 0, rz = 0) { return this.add(cached(`y${r1},${r2},${h},${seg}`, () => new CylinderGeometry(r1, r2, h, seg)), color, x, y, z, rx, ry, rz); }
  cone(color, x, y, z, r, h, seg = 8, ry = 0) { return this.add(cached(`k${r},${h},${seg}`, () => new ConeGeometry(r, h, seg)), color, x, y, z, 0, ry, 0); }
  ball(color, x, y, z, r, detail = 1, sy = 1) { return this.add(cached(`i${r},${detail}`, () => new IcosahedronGeometry(r, detail)), color, x, y, z, 0, 0, 0, 0, V2.set(1, sy, 1)); }
  dome(color, x, y, z, r, seg = 12) { return this.add(cached(`d${r},${seg}`, () => new SphereGeometry(r, seg, 4, 0, Math.PI * 2, 0, Math.PI / 2)), color, x, y, z); }
  torus(color, x, y, z, r, t, rx = 0, ry = 0, arc = Math.PI * 2, seg = 12) { return this.add(cached(`t${r},${t},${arc},${seg}`, () => new TorusGeometry(r, t, 5, seg, arc)), color, x, y, z, rx, ry, 0); }
  // Segitiga/segi empat lepas (atap, jalan)
  tri(color, a, b, c) {
    const ux = b[0]-a[0], uy = b[1]-a[1], uz = b[2]-a[2], vx = c[0]-a[0], vy = c[1]-a[1], vz = c[2]-a[2];
    V.set(uy*vz-uz*vy, uz*vx-ux*vz, ux*vy-uy*vx).normalize();
    this.p.push(...a, ...b, ...c); this.n.push(V.x, V.y, V.z, V.x, V.y, V.z, V.x, V.y, V.z);
    C.set(color); for (let i = 0; i < 3; i++) this.c.push(C.r, C.g, C.b);
    return this;
  }
  quad(color, a, b, c, d) { return this.tri(color, a, b, c).tri(color, a, c, d); }
  // bawaan: normal 4 bita dan warna 6 bita per titik; penuh = Float32 untuk geometri yang diubah sesudahnya
  geometry(penuh) {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(this.p, 3));
    if (penuh) {
      g.setAttribute('normal', new Float32BufferAttribute(this.n, 3));
      g.setAttribute('color', new Float32BufferAttribute(this.c, 3));
    } else {
      const v = this.p.length / 3, n = new Int8Array(v * 4), c = new Uint16Array(v * 3);
      for (let i = 0; i < v; i++) for (let k = 0; k < 3; k++) { n[i * 4 + k] = Math.round(this.n[i * 3 + k] * 127); c[i * 3 + k] = Math.round(Math.min(1, this.c[i * 3 + k]) * 65535); }
      g.setAttribute('normal', new Int8BufferAttribute(n, 4, true));
      g.setAttribute('color', new Uint16BufferAttribute(c, 3, true));
    }
    g.computeBoundingSphere();
    return g;
  }
}
const V2 = new Vector3();

// Bentuk bintang tebal
export function starGeometry(R = .62, r = .3, t = .24) {
  const b = new Bld(), pts = [];
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, q = i % 2 ? r : R; pts.push([Math.sin(a) * q, Math.cos(a) * q]); }
  for (let i = 0; i < 10; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % 10], col = i % 2 ? '#ffd21f' : '#ffe566';
    b.tri(col, [0, 0, t], [bx, by, 0], [ax, ay, 0]);
    b.tri(col, [0, 0, -t], [ax, ay, 0], [bx, by, 0]);
  }
  return b.geometry();
}

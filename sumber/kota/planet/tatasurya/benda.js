// Langit, Matahari, delapan planet, garis orbit, dan papan nama. Semua warna "dipanggang" ke titik (tanpa lampu).
import {Group,Mesh,MeshBasicMaterial,BufferGeometry,Float32BufferAttribute,SphereGeometry,IcosahedronGeometry,PlaneGeometry,Points,PointsMaterial,
  Color,CanvasTexture,SRGBColorSpace,DoubleSide,BackSide} from 'three';
import {Bld,PI,TAU} from 'kota-inti';
import {PLANET,MATAHARI,TINGGI} from '../data.js';

const C = new Color(), D = new Color();
// warna dari teks disimpan sekali: mengurai teks di tiap titik tekstur terlalu lambat
const SIMPAN = new Map(), rupa = h => SIMPAN.get(h) || SIMPAN.set(h, new Color(h)).get(h);
const campur = (a, b, t) => C.copy(rupa(a)).lerp(rupa(b), t < 0 ? 0 : t > 1 ? 1 : t);
// derau halus murah: -3..3
const derau = (x, y, z, k) => Math.sin(k * x + 1.7 * Math.sin(k * .8 * y)) + Math.sin(k * 1.3 * y + .7 * k * z) + Math.sin(k * z + .6 * k * x);

// tepi lembut: 0 di bawah batas, 1 di atasnya, beralih halus selebar l (beberapa titik tekstur), supaya tidak bergerigi dari dekat
const tepi = (v, batas, l = .03) => { const t = Math.min(1, Math.max(0, (v - batas) / l + .5)); return t * t * (3 - 2 * t); };
// timpakan warna di atas C sebanyak t
const lapis = (warna, t) => { if (t > 0) C.lerp(rupa(warna), Math.min(1, t)); };
// garis selebar 2 x setengah di sekitar jarak 0
const garis = (jarak, setengah, l = .03) => 1 - tepi(Math.abs(jarak), setengah, l);

// warna permukaan menurut arah (x, y, z) satuan
const KAWAH = [[.2, .5, .84, .34], [-.7, .1, .7, .26], [.75, -.3, .55, .22], [-.2, -.7, .68, .3], [.55, .65, -.5, .3], [-.8, .4, -.45, .24], [.1, -.2, -.97, .36], [.9, .2, -.3, .18], [-.35, .35, .87, .15]]
  .map(([x, y, z, r]) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l, r]; });
const PITA = [[-1, '#a96f47'], [-.78, '#d9a270'], [-.6, '#f4e3c4'], [-.44, '#c4794a'], [-.2, '#fbf0d8'], [-.02, '#f0cf9c'], [.1, '#b9683c'], [.27, '#fdf3dd'], [.45, '#d29261'], [.62, '#f1dcb8'], [.78, '#b07e58']]
  .map(([batas, warna]) => [batas, new Color(warna)]);
export const WARNA = {
  merkurius(x, y, z) {
    campur('#cbc5bd', '#8f8a86', derau(x, y, z, 3.1) * .3 + .3);
    for (const [a, b, c, r] of KAWAH) {
      const d = Math.acos(Math.min(1, x * a + y * b + z * c));
      if (d < r + .03) { lapis('#e6e1da', 1 - tepi(d, r)); lapis('#6f6a68', 1 - tepi(d, r * .68)); }
    }
    return C;
  },
  venus(x, y, z) {
    const t = Math.sin(y * 9 + Math.sin(x * 3.1 + z * 2.3) * 2.4 + z * 1.5);
    campur('#f7d98c', t > 0 ? '#e58f3a' : '#fff1c2', Math.abs(t) * .95);
    return C;
  },
  bumi(x, y, z) {
    const n = derau(x + .3, y, z - .2, 2.5);
    campur('#1f7ae0', '#35a4f5', n + 1);
    lapis('#f2dc8c', tepi(n, .55, .09));
    const darat = tepi(n, .75, .09);
    if (darat > 0) { const h = Math.min(1, Math.max(0, derau(x, y, z, 6) * .4 + .3)); lapis('#3fbf52', darat); lapis('#1f8a3c', darat * h); }
    lapis('#ffffff', tepi(derau(z + .9, y * 2.7, x + .5, 2.9), 1.75, .25) * .85);
    lapis('#ffffff', tepi(Math.abs(y), .86));
    return C;
  },
  mars(x, y, z) {
    const n = derau(x, y, z + .4, 2.7);
    campur('#e8622c', '#f79256', -n * .6);
    lapis('#c2471f', tepi(n, .7, .25)); lapis('#8f2c16', (n - .7) * 1.1);
    // ngarai panjang dan kutub es
    if (z > 0) lapis('#7d2412', garis(y + .08 + Math.sin(x * 4) * .06, .045) * (1 - tepi(Math.abs(x), .75, .1)));
    lapis('#fff8f2', tepi(y, .87 + Math.sin(x * 11 + z * 7) * .025));
    return C;
  },
  jupiter(x, y, z) {
    const v = y + Math.sin(x * 7 + z * 5) * .025 + Math.sin(x * 15 - z * 11) * .012;
    C.copy(PITA[0][1]);
    for (let i = 1; i < PITA.length; i++) { const t = tepi(v, PITA[i][0], .045); if (t > 0) C.lerp(PITA[i][1], t); }
    // bintik merah besar, menghadap +z
    if (z > 0) {
      const a = Math.atan2(x, z) / .42, b = (y + .33) / .2, d = a * a + b * b;
      if (d < 1.75) {
        lapis('#fff3e0', 1 - tepi(d, 1.55, .22)); lapis('#e2694a', 1 - tepi(d, 1, .18));
        lapis('#e0603a', 1 - tepi(d, .5, .2)); lapis('#b8321f', 1 - d * 2);
      }
    }
    return C;
  },
  saturnus(x, y, z) {
    const t = Math.sin(y * 17 + Math.sin(x * 3) * .4);
    campur('#f2d582', t > 0 ? '#fbeab0' : '#d8ac5c', Math.abs(t));
    if (Math.abs(y) > .82) campur('#d8ac5c', '#b98d52', (Math.abs(y) - .82) * 5);
    return C;
  },
  uranus(x, y, z) {
    campur('#86e3e6', '#b9f6f2', Math.sin(y * 9) * .25 + .2);
    // tudung kutub membuat kemiringannya terlihat
    lapis('#62c3d4', tepi(y, .62)); lapis('#e9fffd', tepi(y, .72));
    return C;
  },
  neptunus(x, y, z) {
    campur('#2f5be0', '#4f86f7', derau(x, y, z, 2.2) * .3 + .4);
    const lon = Math.atan2(x, z);
    // garis-garis angin putih (ujungnya meruncing halus) dan satu bintik gelap
    lapis('#e8f4ff', garis(y - .34 - Math.sin(lon * 2) * .04, .05) * tepi(Math.sin(lon * 3 + 1), -.1, .35));
    lapis('#bcd8ff', garis(y + .5, .035) * tepi(Math.sin(lon * 2 - 1), .2, .35));
    lapis('#cfe6ff', garis(y - .62, .025) * tepi(Math.sin(lon * 4), .5, .35));
    if (z > 0) { const a = lon / .36, b = (y + .15) / .15; lapis('#1c2f86', 1 - tepi(a * a + b * b, 1, .3)); }
    return C;
  }
};
// kulit planet digambar ke tekstur dari fungsi warna di atas (tepi mulus); yield tiap beberapa baris
export function* kulit(p, warna) {
  // planet besar mengisi layar saat didekati, jadi teksturnya lebih halus. Total +- 3 MB termasuk mipmap
  const w = p.r >= 6 ? 512 : 256, h = w / 2, baris = p.r >= 6 ? 4 : 8, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d'), img = g.createImageData(w, h), d = img.data;
  for (let j = 0; j < h; j++) {
    const t = (j + .5) / h * PI, y = Math.cos(t), k = Math.sin(t);
    for (let i = 0; i < w; i++) {
      // arah yang sama dengan pemetaan SphereGeometry
      const a = (i + .5) / w * TAU, v = warna(-Math.cos(a) * k, y, Math.sin(a) * k).getHex(), o = (j * w + i) * 4;
      d[o] = v >> 16; d[o + 1] = v >> 8 & 255; d[o + 2] = v & 255; d[o + 3] = 255;
    }
    if (j % baris === baris - 1) yield;
  }
  g.putImageData(img, 0, 0);
  const tx = new CanvasTexture(c);
  tx.colorSpace = SRGBColorSpace;
  return tx;
}
// terang-gelap ditaruh di cangkang tersendiri supaya tetap benar walau planetnya berputar
function bayang(p, tekstur) {
  const m = new Mesh(new PlaneGeometry(p.r * 2.04, p.r * 2.04), new MeshBasicMaterial({map: tekstur, transparent: true, depthWrite: false, fog: false}));
  m.renderOrder = 1;
  return m;
}
export function kanvas(w, h, gambar) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  gambar(c.getContext('2d'), w, h);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}
const radial = (stop, cx = 64, cy = 64, r0 = 0) => kanvas(128, 128, g => {
  const gr = g.createRadialGradient(cx, cy, r0, 64, 64, 64);
  for (const [a, c] of stop) gr.addColorStop(a, c);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});

// cincin pipih berpita: daftar [dalam, luar, warna] dalam kelipatan jari-jari planet
export function cincin(r, pita, seg = 72) {
  const pos = [], col = [];
  for (const [a, b, warna] of pita) {
    C.set(warna);
    for (let i = 0; i < seg; i++) {
      const u = i * TAU / seg, v = (i + 1) * TAU / seg, P = (j, k) => [Math.cos(j) * k * r, 0, Math.sin(j) * k * r];
      pos.push(...P(u, a), ...P(u, b), ...P(v, b), ...P(u, a), ...P(v, b), ...P(v, a));
      for (let n = 0; n < 6; n++) col.push(C.r, C.g, C.b);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new Float32BufferAttribute(col, 3));
  g.computeBoundingSphere();
  return new Mesh(g, new MeshBasicMaterial({vertexColors: true, side: DoubleSide, fog: false}));
}

// langit: kubah bergradasi dengan kabut warna-warni yang dipanggang, bintang kecil dan bintang berkilau
function langit() {
  const g = new Group();
  const kubah = new SphereGeometry(240, 40, 24), q = kubah.attributes.position, col = new Float32Array(q.count * 3);
  for (let i = 0; i < q.count; i++) {
    const x = q.getX(i) / 240, y = q.getY(i) / 240, z = q.getZ(i) / 240;
    campur('#241a63', '#0a0928', Math.abs(y + .12) * 1.5);
    const n = derau(x, y, z, 2.3), m = derau(z + .4, x, y - .3, 1.9);
    if (n > .4) C.lerp(D.set('#59288a'), Math.min(1, (n - .4) * .45));
    if (m > .7) C.lerp(D.set('#13607c'), Math.min(1, (m - .7) * .5));
    col[i * 3] = C.r; col[i * 3 + 1] = C.g; col[i * 3 + 2] = C.b;
  }
  kubah.setAttribute('color', new Float32BufferAttribute(col, 3));
  const dome = new Mesh(kubah, new MeshBasicMaterial({vertexColors: true, side: BackSide, fog: false, depthWrite: false}));
  dome.renderOrder = -3; dome.frustumCulled = false;
  g.add(dome);
  let s = 41;
  const acak = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const titik = (n, ukuran, warna, peta) => {
    const pos = [];
    for (let i = 0; i < n; i++) { const a = acak() * TAU, y = acak() * 1.6 - .9, k = Math.sqrt(Math.max(0, 1 - y * y)); pos.push(Math.cos(a) * k * 225, y * 225, Math.sin(a) * k * 225); }
    const b = new BufferGeometry(); b.setAttribute('position', new Float32BufferAttribute(pos, 3));
    const p = new Points(b, new PointsMaterial({color: warna, size: ukuran, sizeAttenuation: false, fog: false, map: peta, transparent: true, depthWrite: false}));
    p.frustumCulled = false; p.renderOrder = -2;
    g.add(p);
    return p;
  };
  const bulat = radial([[0, 'rgba(255,255,255,1)'], [.5, 'rgba(255,255,255,.9)'], [1, 'rgba(255,255,255,0)']]);
  // bintang empat ujung
  const kilau = kanvas(64, 64, c => {
    c.translate(32, 32); c.fillStyle = '#fff';
    c.beginPath(); c.moveTo(0, -31); c.quadraticCurveTo(3, -3, 31, 0); c.quadraticCurveTo(3, 3, 0, 31); c.quadraticCurveTo(-3, 3, -31, 0); c.quadraticCurveTo(-3, -3, 0, -31); c.fill();
  });
  titik(520, 2.6, '#cfd6ff', bulat);
  titik(150, 4.5, '#ffffff', bulat);
  const kelip = titik(46, 13, '#fff2b8', kilau);
  return {g, kelip};
}

function matahari() {
  const g = new Group(), r = MATAHARI.r;
  g.position.set(MATAHARI.x, TINGGI, MATAHARI.z);
  const s = new SphereGeometry(r, 44, 30), q = s.attributes.position, col = new Float32Array(q.count * 3);
  for (let i = 0; i < q.count; i++) {
    campur('#ffd92e', '#ff9f14', derau(q.getX(i) / r, q.getY(i) / r, q.getZ(i) / r, 5) * .4 + .25);
    col[i * 3] = C.r; col[i * 3 + 1] = C.g; col[i * 3 + 2] = C.b;
  }
  s.setAttribute('color', new Float32BufferAttribute(col, 3));
  const badan = new Mesh(s, new MeshBasicMaterial({vertexColors: true, fog: false}));
  // sinar, wajah, dan cahaya selalu menghadap kamera
  const muka = new Group();
  const sinar = new Bld();
  for (let i = 0; i < 16; i++) {
    const a = i * TAU / 16, panjang = i % 2 ? 1.34 : 1.58, P = (b, k) => [Math.cos(b) * k * r, Math.sin(b) * k * r, 0];
    sinar.tri(i % 2 ? '#ffb31c' : '#ffd21f', P(a - .13, 1.08), P(a, panjang), P(a + .13, 1.08));
  }
  const rays = new Mesh(sinar.geometry(true), new MeshBasicMaterial({vertexColors: true, fog: false, side: DoubleSide}));
  const wajah = new Mesh(new PlaneGeometry(r * 1.5, r * 1.5), new MeshBasicMaterial({transparent: true, depthWrite: false, fog: false, map: kanvas(256, 256, c => {
    c.lineCap = 'round';
    for (const x of [86, 170]) {
      c.fillStyle = '#5a2a00'; c.beginPath(); c.ellipse(x, 106, 17, 23, 0, 0, TAU); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 6, 96, 7, 0, TAU); c.fill();
    }
    c.fillStyle = 'rgba(255,90,60,.55)';
    for (const x of [52, 204]) { c.beginPath(); c.ellipse(x, 150, 22, 14, 0, 0, TAU); c.fill(); }
    c.fillStyle = '#7a2a10'; c.beginPath(); c.moveTo(90, 152); c.quadraticCurveTo(128, 214, 166, 152); c.quadraticCurveTo(128, 168, 90, 152); c.fill();
  })}));
  wajah.position.z = r + .4; wajah.renderOrder = 2;
  const cahaya = new Mesh(new PlaneGeometry(r * 4.4, r * 4.4), new MeshBasicMaterial({transparent: true, depthWrite: false, fog: false,
    map: radial([[0, 'rgba(255,220,90,1)'], [.42, 'rgba(255,180,40,.6)'], [.7, 'rgba(255,140,30,.18)'], [1, 'rgba(255,120,30,0)']])}));
  cahaya.position.z = -.5; cahaya.renderOrder = -1;
  muka.add(cahaya, rays, wajah);
  g.add(badan, muka);
  return {g, badan, muka, rays};
}

// papan nama kecil di atas planet yang sedang dekat
export function papan(nama) {
  const m = new Mesh(new PlaneGeometry(8, 2), new MeshBasicMaterial({transparent: true, depthWrite: false, depthTest: false, fog: false, map: kanvas(512, 128, c => {
    c.font = '900 68px Fredoka, Nunito, sans-serif';
    const w = Math.min(490, c.measureText(nama).width + 72), x = (512 - w) / 2;
    c.fillStyle = '#fff'; c.strokeStyle = '#ffc928'; c.lineWidth = 9;
    c.beginPath(); c.moveTo(x + 54, 8); c.arcTo(x + w, 8, x + w, 120, 54); c.arcTo(x + w, 120, x, 120, 54); c.arcTo(x, 120, x, 8, 54); c.arcTo(x, 8, x + w, 8, 54); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#1d3557'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(nama, 256, 68);
  })}));
  m.renderOrder = 8; m.visible = false;
  return m;
}

export function* rakitBenda() {
  const grup = new Group(), sky = langit();
  grup.add(sky.g);
  yield;
  const sun = matahari();
  grup.add(sun.g);
  yield;
  // garis orbit tipis: menunjukkan semua planet mengelilingi Matahari
  const orbit = cincin(1, PLANET.map(p => { const d = Math.hypot(p.x, p.z); return [d - .16, d + .16, p.darat ? '#b9a85a' : '#514d9e']; }), 120);
  orbit.position.y = TINGGI - .4;
  grup.add(orbit);
  // sisi malam lembut: bayangan bulat bergeser, dipasang menghadap kamera
  const gelap = radial([[0, 'rgba(10,6,40,0)'], [.55, 'rgba(10,6,40,0)'], [.86, 'rgba(10,6,40,.34)'], [.955, 'rgba(10,6,40,.5)'], [.975, 'rgba(10,6,40,0)']], 46, 40, 6);
  const terang = radial([[0, 'rgba(255,255,255,0)'], [.45, 'rgba(255,255,255,.9)'], [.62, 'rgba(255,255,255,.45)'], [1, 'rgba(255,255,255,0)']]);
  const planet = {};
  for (const p of PLANET) {
    yield;
    const peta = yield* kulit(p, WARNA[p.id]);
    const g = new Group(), badan = new Mesh(new SphereGeometry(p.r, p.r >= 6 ? 40 : 30, p.r >= 6 ? 28 : 20), new MeshBasicMaterial({map: peta, fog: false}));
    g.position.set(p.x, TINGGI, p.z);
    const miring = new Group();
    miring.add(badan); g.add(miring);
    const sisi = bayang(p, gelap);
    g.add(sisi);
    // selubung cahaya tipis di tepi
    const aura = new Mesh(new PlaneGeometry(p.r * 3, p.r * 3), new MeshBasicMaterial({map: terang, color: {merkurius: '#b9b4ff', venus: '#ffc46b', bumi: '#6cc8ff', mars: '#ff8a4a', jupiter: '#ffd9a0', saturnus: '#ffe58a', uranus: '#8ff6ff', neptunus: '#6f9bff'}[p.id],
      transparent: true, depthWrite: false, fog: false, opacity: p.darat ? .95 : .4}));
    aura.renderOrder = -1;
    g.add(aura);
    const label = papan(p.nama);
    grup.add(g, label);
    planet[p.id] = {p, g, miring, badan, sisi, aura, label, bulan: []};
  }
  yield;
  const s = planet.saturnus;
  s.miring.rotation.set(.42, 0, .2);
  s.miring.add(cincin(s.p.r, [[1.28, 1.45, '#9c7f55'], [1.45, 1.78, '#f6e2a4'], [1.84, 1.92, '#c9a86a'], [1.92, 2.12, '#eccf8c'], [2.16, 2.22, '#b7d9e8']]));
  const u = planet.uranus;
  u.miring.rotation.set(.25, 0, 1.42);
  u.miring.add(cincin(u.p.r, [[1.55, 1.63, '#d9fbff'], [1.78, 1.83, '#8fd0e0']], 60));
  // bulan: satu untuk Bumi, dua batu kecil untuk Mars
  const batu = new IcosahedronGeometry(1, 1), abu = new MeshBasicMaterial({color: '#d8d6e2', fog: false}), cokelat = new MeshBasicMaterial({color: '#c9a18c', fog: false});
  for (const [id, mat, jari, jarak, laju] of [['bumi', abu, 1.1, 7.4, .35], ['mars', cokelat, .55, 5.6, .7], ['mars', cokelat, .38, 7.2, .45]]) {
    const m = new Mesh(batu, mat); m.scale.setScalar(jari);
    planet[id].g.add(m); planet[id].bulan.push({m, jarak, laju, a: jarak});
  }
  return {grup, sky, sun, planet};
}

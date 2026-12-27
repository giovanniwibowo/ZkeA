// Bentuk bersama kawasan: tanah, jembatan dan jalan penghubung, gapura, pagar, hewan
import {Mesh} from 'three';
import {Bld,R,S,PI} from 'kota-inti';

export function tanah(b, a, warna, sisi) {
  const x = (a.x0 + a.x1) / 2, z = (a.z0 + a.z1) / 2, w = a.x1 - a.x0, d = a.z1 - a.z0;
  b.box(sisi, x, -.85, z, w + 2, 1.6, d + 2, 0);
  b.box(warna, x, -.05, z, w + .6, .1, d + .6, 0);
}
// pita datar selebar l dari (x0,z0) ke (x1,z1)
export function pita(b, warna, x0, z0, x1, z1, l, y = .03) {
  const dx = x1 - x0, dz = z1 - z0, n = Math.hypot(dx, dz), ox = -dz / n * l / 2, oz = dx / n * l / 2;
  b.quad(warna, [x0 - ox, y, z0 - oz], [x0 + ox, y, z0 + oz], [x1 + ox, y, z1 + oz], [x1 - ox, y, z1 - oz]);
}
export function jalan(b, titik, aspal = '#6d7890') {
  for (let i = 0; i + 1 < titik.length; i++) {
    const [x0, z0] = titik[i], [x1, z1] = titik[i + 1];
    pita(b, aspal, x0, z0, x1, z1, 4, .03 + i * .001);
    const n = Math.floor(Math.hypot(x1 - x0, z1 - z0) / 3);
    for (let k = 0; k < n; k++) { const a = (k + .25) / n, c = (k + .7) / n; pita(b, '#ffe066', x0 + (x1 - x0) * a, z0 + (z1 - z0) * a, x0 + (x1 - x0) * c, z0 + (z1 - z0) * c, .25, .045); }
  }
}
// jembatan dari tepi kota ke kawasan, sumbu x (datar=true) atau z, dengan pagar warna-warni
export function jembatan(b, datar, tengah, dari, sampai) {
  const m = (dari + sampai) / 2, p = Math.abs(sampai - dari);
  const kotak = (w, lx, y, lz, a, h, c) => datar ? b.box(w, lz, y, lx, c, h, a, 0) : b.box(w, lx, y, lz, a, h, c, 0);
  kotak('#e9dcc3', tengah, -.46, m, 7, .9, p);
  for (const s of [-3.35, 3.35]) {
    kotak('#fff', tengah + s, .62, m, .14, .14, p);
    for (let i = 0; i <= 4; i++) kotak(['#ff5a4f', '#ffd21f', '#35b4ff', '#7ed957', '#ff8fb6'][i], tengah + s, .36, Math.min(dari, sampai) + .3 + i * (p - .6) / 4, .3, .72, .3);
  }
}
// gapura di mulut jembatan: dua tiang di luar jalur dengan lambang tujuan di puncaknya. Tanpa palang melintang, dan lambang
// di atas tinggi kamera (sekitar 5), supaya anak tidak pernah tertutup saat menyeberang.
export function gapura(b, x, z, datar, warna, hiasan) {
  for (const s of [-3.9, 3.9]) {
    const px = x + (datar ? 0 : s), pz = z + (datar ? s : 0);
    b.box(warna, px, 2.8, pz, .55, 5.6, .55, 0); b.box('#fff', px, 1.6, pz, .65, .5, .65, 0); b.box('#fff', px, 3.6, pz, .65, .5, .65, 0);
    b.ball('#ffd21f', px, 5.75, pz, .42, 0);
    hiasan(px, 6.7, pz);
  }
}
// pagar rendah sepanjang garis (hanya gambar; batas daratan yang menahan)
export function pagar(b, x0, z0, x1, z1, warna = '#fff', jarak = 3.2) {
  const p = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(p / jarak));
  for (let i = 0; i <= n; i++) b.box(warna, x0 + (x1 - x0) * i / n, .36, z0 + (z1 - z0) * i / n, .24, .72, .24, 0);
  pita(b, warna, x0, z0, x1, z1, .12, .52);
}
export function bentuk(isi) { const b = new Bld(); isi(b); return b.geometry(); }
export function benda(k, isi, x = 0, y = 0, z = 0) {
  const m = new Mesh(bentuk(isi), R.lambert); m.position.set(x, y, z); return k.tambah(m);
}
// sekawanan hewan sejenis: satu InstancedMesh. tempat = [x, z, arah]
export function kawanan(k, isi, tempat, gerak) {
  const q = k.kolam(bentuk(isi), tempat.length);
  tempat.forEach(() => q.ambil());
  let lompat = 0;
  const taruh = () => tempat.forEach(([x, z, h], i) => {
    const t = S.t + i * 1.9, l = lompat > 0 ? Math.abs(Math.sin(lompat * 7 + i)) * .7 : 0;
    const geser = gerak.jalan * Math.sin(t * gerak.laju);
    q.taruh(i, x + Math.cos(h) * geser, l + Math.abs(Math.sin(t * 2.2)) * gerak.angguk, z - Math.sin(h) * geser, h + Math.sin(t * .6) * .35, 1);
  });
  taruh();
  return {sapa: () => { lompat = 1.8; }, langkah(dt) { if (lompat > 0) lompat -= dt; taruh(); }};
}
export {PI};

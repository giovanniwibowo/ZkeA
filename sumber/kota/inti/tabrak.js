import {R} from './keadaan.js';
import {clamp} from './util.js';

export const hit = {nx: 0, nz: 0, x: 0, z: 0, n: false};
// Dorong lingkaran keluar dari kotak
export function pushOut(x, z, r, s) {
  if (s.mati) return false;
  const cx = clamp(x, s.x0, s.x1), cz = clamp(z, s.z0, s.z1);
  let dx = x - cx, dz = z - cz, d = dx * dx + dz * dz;
  if (d >= r * r) return false;
  if (d > 1e-8) { d = Math.sqrt(d); hit.nx = dx / d; hit.nz = dz / d; hit.x = cx + hit.nx * r; hit.z = cz + hit.nz * r; }
  else {
    const l = x - s.x0, rr = s.x1 - x, t = z - s.z0, b = s.z1 - z, m = Math.min(l, rr, t, b);
    hit.nx = m === l ? -1 : m === rr ? 1 : 0; hit.nz = hit.nx ? 0 : m === t ? -1 : 1;
    hit.x = hit.nx ? (hit.nx < 0 ? s.x0 - r : s.x1 + r) : x; hit.z = hit.nz ? (hit.nz < 0 ? s.z0 - r : s.z1 + r) : z;
  }
  return true;
}
// Grid sel 4 unit: tiap benda didaftarkan ke semua sel yang disentuh kotaknya + tepi 3, urutan asli dipertahankan,
// jadi pencarian cukup membaca satu sel dan hasil pushOut berantai tidak berubah
const SEL = 4, TEPI = 3, KOSONG = [];
export function buatGrid(padat) {
  const m = new Map();
  for (const s of padat) for (let i = Math.floor((s.x0 - TEPI) / SEL); i <= Math.floor((s.x1 + TEPI) / SEL); i++)
    for (let j = Math.floor((s.z0 - TEPI) / SEL); j <= Math.floor((s.z1 + TEPI) / SEL); j++) {
      const k = i * 4096 + j; let a = m.get(k); if (!a) m.set(k, a = []); a.push(s);
    }
  return (x, z) => m.get(Math.floor(x / SEL) * 4096 + Math.floor(z / SEL)) || KOSONG;
}
export const dekat = (x, z) => R.zona.sel(x, z);
export function groundAt(x, z, y) {
  let g = R.zona.tanah(x, z);
  for (const s of dekat(x, z)) if (!s.mati && s.y1 > g && s.y0 === 0 && s.y1 <= y + .55 && x > s.x0 - .3 && x < s.x1 + .3 && z > s.z0 - .3 && z < s.z1 + .3) g = s.y1;
  return g;
}
// daratan tambahan yang gerbangnya terbuka (di luar persegi kota); kosong = perilaku lama persis
export function diDarat(x, z, r = 0) {
  const L = R.zona.darat;
  if (L) for (let i = 0; i < L.length; i++) { const a = L[i]; if (x >= a.x0 + r && x <= a.x1 - r && z >= a.z0 + r && z <= a.z1 - r) return true; }
  return false;
}
// o = {x, z} posisi baru. false = tidak menyangkut daratan tambahan, jalankan batas lama.
// true = sudah dijaga: sah bila di daratan tambahan atau di dalam persegi kota (setengah sisi `kota`)
export function jagaDarat(px, pz, o, r, kota) {
  const lama = diDarat(px, pz, r);
  if (!lama && !diDarat(o.x, o.z, r)) return jepitDarat(o, r);
  const sah = (x, z) => diDarat(x, z, r) || (Math.abs(x) <= kota && Math.abs(z) <= kota);
  if (!sah(o.x, o.z)) {
    if (sah(o.x, pz)) o.z = pz;
    else if (sah(px, o.z)) o.x = px;
    else { o.x = px; o.z = pz; }
  }
  return true;
}
// Di luar tepi terjauh kota lama hanya ada daratan tambahan: yang sedikit keluar dijepit ke kotak terdekat.
function jepitDarat(o, r) {
  const L = R.zona.darat, t = R.zona.fisika.tepi;
  if (!L || Math.max(Math.abs(o.x), Math.abs(o.z)) <= t) return false;
  let x = 0, z = 0, d = 4;
  for (const a of L) {
    const cx = clamp(o.x, a.x0 + r, a.x1 - r), cz = clamp(o.z, a.z0 + r, a.z1 - r), j = Math.hypot(cx - o.x, cz - o.z);
    if (j < d) { d = j; x = cx; z = cz; }
  }
  if (d >= 4) return false;
  o.x = x; o.z = z;
  return true;
}
// Corong mulut jembatan: mobil yang mengarah ke jembatan digeser lembut ke tengahnya (o = {x, z}; f = arah hadap).
// true = sedang di corong, jadi tepi yang tersentuh tidak memantulkan.
export function corong(o, fx, fz, laju, dt) {
  const L = R.zona.corong;
  if (L) for (let i = 0; i < L.length; i++) {
    const a = L[i], tegak = a.z1 - a.z0 > a.x1 - a.x0;
    const c = tegak ? (a.x0 + a.x1) / 2 : (a.z0 + a.z1) / 2, sisi = (tegak ? o.x : o.z) - c, s = tegak ? o.z : o.x;
    // ujung kawasan (s kecil) diberi ancang-ancang lebih panjang daripada ujung kota
    const s0 = tegak ? a.z0 : a.x0, s1 = tegak ? a.z1 : a.x1, f = tegak ? fz : fx;
    if (Math.abs(sisi) > 6.5 || s < s0 - 9 || s > s1 + 9 || Math.abs(f) < .5) continue;
    // di luar jembatan hanya bila menuju ke arahnya
    if ((s < s0 + 4 && f < 0) || (s > s1 && f > 0)) continue;
    const lebih = Math.abs(sisi) - .8;
    if (lebih > 0) {
      const g = Math.sign(sisi) * Math.min(lebih, (2 + Math.abs(laju) * .8) * dt);
      if (tegak) o.x -= g; else o.z -= g;
    }
    return true;
  }
  return false;
}
export function freeSpot(x, z) {
  const L = R.zona.fisika.lowong;
  if ((Math.abs(x) > L || Math.abs(z) > L) && !diDarat(x, z, .55)) return false;
  for (const s of dekat(x, z)) if (!s.mati && s.y0 < 1.5 && s.y1 > .5 && x > s.x0 - .55 && x < s.x1 + .55 && z > s.z0 - .55 && z < s.z1 + .55) return false;
  return true;
}

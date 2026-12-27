// Pencari jalur untuk panah penunjuk: grid 1 unit dengan jarak aman selebar pemain/mobil, medan jarak (BFS) ke tujuan.
// Berlaku untuk kawasan apa pun: benda padat dan daratan dibaca dari zona, tanpa titik antara yang ditulis tangan.
import {R} from './keadaan.js';
import {diDarat} from './tabrak.js';

const X0 = -86, Z0 = -80, W = 153, H = 115, KOTA = 29;
const AMAN = {jalan: {benda: .65, tepi: .5, kota: 32}, mobil: {benda: 1.55, tepi: 1.35, kota: 31.6}};
const id = (x, z) => Math.round(z - Z0) * W + Math.round(x - X0);
const tx = i => X0 + i % W, tz = i => Z0 + (i / W | 0);

export function buatRute() {
  const peta = {}, medan = new Map(), hasil = {x: 0, z: 0, sampai: false};
  function grid(mode) {
    if (peta[mode]) return peta[mode];
    const a = AMAN[mode], g = new Uint8Array(W * H);
    for (let i = 0; i < g.length; i++) { const x = tx(i), z = tz(i); g[i] = (Math.abs(x) <= a.kota && Math.abs(z) <= a.kota) || diDarat(x, z, a.tepi) ? 1 : 0; }
    for (const s of R.zona.padat.concat(R.zona.halang || [])) {
      if (s.mati || s.y0 >= 1.5 || s.y1 <= .55) continue;
      for (let z = Math.max(Z0, Math.ceil(s.z0 - a.benda)); z <= Math.min(Z0 + H - 1, s.z1 + a.benda); z++)
        for (let x = Math.max(X0, Math.ceil(s.x0 - a.benda)); x <= Math.min(X0 + W - 1, s.x1 + a.benda); x++) g[id(x, z)] = 0;
    }
    return peta[mode] = g;
  }
  const TETANGGA = [-1, 1, -W, W, -W - 1, -W + 1, W - 1, W + 1];
  function isi(kunci, mode, sumber) {
    let d = medan.get(kunci);
    if (d) return d;
    const g = grid(mode), antre = new Int32Array(W * H);
    d = new Uint16Array(W * H).fill(65535);
    let n = 0;
    for (let i = 0; i < g.length; i++) if (g[i] && sumber(tx(i), tz(i))) { d[i] = 0; antre[n++] = i; }
    for (let k = 0; k < n; k++) {
      const i = antre[k];
      for (let t = 0; t < 8; t++) {
        const j = i + TETANGGA[t];
        // diagonal tidak boleh memotong sudut benda
        if (j < 0 || j >= g.length || !g[j] || d[j] !== 65535 || (t > 3 && (!g[i + (t & 1 ? 1 : -1)] || !g[i + (t > 5 ? W : -W)]))) continue;
        d[j] = d[i] + 1; antre[n++] = j;
      }
    }
    medan.set(kunci, d);
    return d;
  }
  const lurus = (g, x, z, x1, z1) => {
    const n = Math.ceil(Math.hypot(x1 - x, z1 - z) * 2);
    for (let k = 1; k <= n; k++) if (!g[id(x + (x1 - x) * k / n, z + (z1 - z) * k / n)]) return false;
    return true;
  };
  return {
    kosongkan() { medan.clear(); delete peta.jalan; delete peta.mobil; },
    // titik yang dituju panah dari (x, z); bintang = null berarti pulang ke kota. null bila tidak ada jalur.
    // wajibLurus (sesudah terhalang): bila titik itu tidak bisa dicapai lurus, ke sel aman terdekat dulu
    titik(x, z, mode, bintang, wajibLurus) {
      const g = grid(mode), r = mode === 'mobil' ? 1.8 : 1.3;
      const d = bintang ? isi(mode + bintang.x + ',' + bintang.z, mode, (a, b) => Math.hypot(a - bintang.x, b - bintang.z) < r)
        : isi(mode, mode, (a, b) => Math.abs(a) <= KOTA && Math.abs(b) <= KOTA);
      // sel terdekat yang punya jalur (pemain bisa berada di dalam jarak aman)
      let awal = -1, nilai = 1e9;
      for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) {
        const i = id(x + dx, z + dz);
        if (d[i] === undefined || d[i] === 65535) continue;
        const v = Math.hypot(tx(i) - x, tz(i) - z) * 3 + d[i];
        if (v < nilai) { nilai = v; awal = i; }
      }
      if (awal < 0) return null;
      let i = awal;
      for (let k = 0; k < 14 && d[i] > 0; k++) {
        let j = i;
        for (let t = 0; t < 8; t++) { const c = i + TETANGGA[t]; if (d[c] < d[j]) j = c; }
        if (j === i || (k > 1 && !lurus(g, x, z, tx(j), tz(j)))) break;
        i = j;
      }
      if (wajibLurus && !lurus(g, x, z, tx(i), tz(i))) {
        let dekat = 1e9;
        for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) {
          const j = id(x + dx, z + dz), v = Math.hypot(tx(j) - x, tz(j) - z);
          if (d[j] !== undefined && d[j] !== 65535 && v > .6 && v < dekat) { dekat = v; i = j; }
        }
      }
      hasil.x = tx(i); hasil.z = tz(i); hasil.sampai = d[i] === 0;
      return hasil;
    }
  };
}

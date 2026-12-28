// Bentuk huruf besar cetak di kotak 100 x 140. Satu goresan = daftar potongan:
// [x,y,x,y,...] garis lurus; {a:[cx,cy,rx,ry,dari,ke]} busur (derajat, 0 = kanan, 90 = bawah)
const G = (...n) => n;
const A = (...a) => ({a});
const V = (x) => [G(x, 0, x, 140)];
const O = [A(50, 70, 42, 70, -90, -450)];
const PERUT = [G(24, 0, 52, 0), A(52, 37, 30, 37, -90, 90), G(52, 74, 24, 74)];
const BENTUK = {
  A: [[G(50, 0, 12, 140)], [G(50, 0, 88, 140)], [G(27, 92, 73, 92)]],
  B: [V(22), [G(22, 0, 50, 0), A(50, 33, 27, 33, -90, 90), G(50, 66, 22, 66)], [G(22, 66, 52, 66), A(52, 103, 32, 37, -90, 90), G(52, 140, 22, 140)]],
  C: [[A(55, 70, 43, 70, -42, -318)]],
  D: [V(20), [G(20, 0, 38, 0), A(38, 70, 50, 70, -90, 90), G(38, 140, 20, 140)]],
  E: [V(24), [G(24, 0, 80, 0)], [G(24, 70, 70, 70)], [G(24, 140, 80, 140)]],
  F: [V(26), [G(26, 0, 82, 0)], [G(26, 70, 72, 70)]],
  G: [[A(52, 70, 43, 70, -42, -360)], [G(95, 70, 56, 70)]],
  H: [V(18), V(82), [G(18, 70, 82, 70)]],
  I: [V(50)],
  J: [[G(70, 0, 70, 104), A(46, 104, 24, 36, 0, 165)]],
  K: [V(22), [G(82, 0, 22, 78)], [G(44, 50, 84, 140)]],
  L: [[G(26, 0, 26, 140, 82, 140)]],
  M: [V(10), [G(10, 0, 50, 86, 90, 0)], V(90)],
  N: [V(18), [G(18, 0, 82, 140)], V(82)],
  O: [O],
  P: [V(24), PERUT],
  Q: [O, [G(56, 98, 94, 142)]],
  R: [V(24), PERUT, [G(44, 74, 84, 140)]],
  S: [[A(50, 35, 34, 35, -28, -270), A(50, 105, 36, 35, -90, 152)]],
  T: [V(50), [G(10, 0, 90, 0)]],
  U: [[G(16, 0, 16, 94), A(50, 94, 34, 46, 180, 0), G(84, 94, 84, 0)]],
  V: [[G(12, 0, 50, 140, 88, 0)]],
  W: [[G(4, 0, 27, 140, 50, 24, 73, 140, 96, 0)]],
  X: [[G(14, 0, 86, 140)], [G(86, 0, 14, 140)]],
  Y: [[G(12, 0, 50, 68)], [G(88, 0, 50, 68)], [G(50, 68, 50, 140)]],
  Z: [[G(16, 0, 84, 0, 16, 140, 84, 140)]]
};
const JARAK = 1.5; // jarak antartitik setelah disamaratakan
function titik(goresan) {
  const p = [];
  goresan.forEach(s => {
    if (Array.isArray(s)) for (let i = 0; i < s.length; i += 2) p.push([s[i], s[i + 1]]);
    else {
      const [cx, cy, rx, ry, d, k] = s.a, n = Math.ceil(Math.abs(k - d) / 4);
      for (let i = 0; i <= n; i++) { const t = (d + (k - d) * i / n) * Math.PI / 180; p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); }
    }
  });
  const out = [p[0]];
  let sisa = JARAK;
  for (let i = 1; i < p.length; i++) {
    let [x, y] = p[i - 1];
    const [u, v] = p[i];
    let len = Math.hypot(u - x, v - y);
    while (len >= sisa) {
      x += (u - x) * sisa / len; y += (v - y) * sisa / len;
      out.push([x, y]); len -= sisa; sisa = JARAK;
    }
    sisa -= len;
  }
  const z = p[p.length - 1], a = out[out.length - 1];
  if (Math.hypot(z[0] - a[0], z[1] - a[1]) > .2) out.push(z);
  return out;
}

// ── Penilai telusur satu goresan. Maju hanya lewat gerakan jari yang dekat dengan titik terdepan. ──
function jejakBaru(P, tol) {
  const N = P.length, W = Math.ceil(tol * 1.1 / JARAK), BATAS = 34 + tol;
  const sisaUjung = Math.floor(Math.min(tol * .65, (N - 1) * JARAK * .2) / JARAK);
  let i = 0, aman = 0, buruk = 0, jatah = 0, lepas = false, x = null, y = null;
  // per sentuhan: jarak yang terbuang di luar jalan dan kemajuan yang didapat (menolak coretan)
  let buang = 0, dapat = 0, mati = false, awal = 0, cari = false;
  const jarak = (px, py, k) => Math.hypot(P[k][0] - px, P[k][1] - py);
  function langkah(px, py, h) {
    if (mati) return false;
    // goresan baru tanpa mengangkat jari: perjalanan menuju titik awalnya tidak dihitung
    if (cari) { if (jarak(px, py, 0) > tol) return false; cari = false; }
    let dekat = Infinity;
    for (let k = 0; k < N; k++) dekat = Math.min(dekat, jarak(px, py, k));
    if (dekat > tol) buang += h;
    // terlalu banyak keluar jalan dalam satu sentuhan: sentuhan ini diabaikan sampai jari diangkat
    if (buang > Math.max(100 + tol, dapat * JARAK * .7)) { i = aman = awal; mati = true; lepas = true; return false; }
    if (lepas) {
      if (jarak(px, py, i) > tol * .8) return false;
      lepas = false; buruk = BATAS * .6;
    }
    let j = i, dj = jarak(px, py, i), maju = 0;
    for (let k = i + 1; k <= Math.min(N - 1, i + W); k++) { const d = jarak(px, py, k); if (d < dj) { dj = d; j = k; } }
    jatah = Math.min(W, jatah + h * 2 / JARAK);
    if (dj <= tol && j > i) { maju = Math.min(j - i, Math.floor(jatah)); i += maju; dapat += maju; jatah -= maju; }
    if (dekat > tol) buruk += h;
    else if (!maju) buruk += h * .3;
    if (maju) buruk = Math.max(0, buruk - maju * JARAK * 1.2);
    if (buruk > BATAS) { i = aman; lepas = true; jatah = 0; return false; }
    if (buruk < 8) aman = i;
    return i >= N - 1 - sisaUjung && jarak(px, py, N - 1) <= tol * 1.15;
  }
  return {
    get i() { return i; },
    get lepas() { return lepas; },
    turun(px, py) { x = px; y = py; jatah = 0; buang = dapat = 0; mati = false; cari = false; awal = aman = i; if (jarak(px, py, i) <= tol * 1.3) { buruk = 0; lepas = false; } else buruk *= .8; },
    gerak(px, py) {
      if (x === null) return false;
      const len = Math.hypot(px - x, py - y), n = Math.max(1, Math.ceil(len / 2));
      const x0 = x, y0 = y;
      x = px; y = py;
      for (let k = 1; k <= n; k++) if (langkah(x0 + (px - x0) * k / n, y0 + (py - y0) * k / n, len / n)) return true;
      return false;
    },
    sambung() { cari = true; },
    angkat() {
      // sentuhan yang sebagian besar di luar jalan tidak dihitung
      if (!mati && buang > 45 + tol + dapat * JARAK) i = aman = awal;
      x = y = null;
    },
    // untuk tombol panah pada keyboard
    dorong(n) { i = Math.min(N - 1, i + n); aman = i; return i >= N - 1; }
  };
}

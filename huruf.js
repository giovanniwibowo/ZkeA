// Jejak Huruf (ZkeA). Dibuat oleh v19.py dari sumber/huruf/.
(() => {
const VERSI = '7816022391';
const CSS_HURUF = "#hrfBody{padding:0;min-height:0;display:flex;flex-direction:column;}\n#hrfGame .hrf{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;padding:8px 10px max(10px,var(--safe-bottom));width:100%;max-width:860px;margin:0 auto;font-family:'Fredoka','Nunito',sans-serif;color:var(--c-text);position:relative;}\n.hrf button{font-family:inherit;color:var(--c-text);cursor:pointer;-webkit-tap-highlight-color:transparent;}\n.hrf button:focus-visible,.hrf svg:focus-visible{outline:4px solid #1d63c4;outline-offset:2px;}\n.hrf-btn{min-height:56px;min-width:56px;border:none;border-radius:28px;background:#fff;font-size:18px;font-weight:700;padding:6px 16px;box-shadow:0 4px 0 #b5d5e8;}\n.hrf-btn.utama{background:#ffc928;color:#4a2c00;box-shadow:0 5px 0 #d99a00;font-size:21px;flex:1;max-width:320px;}\n.hrf-btn:active{transform:translateY(3px);}\n.hrf-bar{display:flex;gap:10px;justify-content:center;align-items:center;min-height:62px;flex-shrink:0;}\n.hrf-stage{flex:1;min-height:0;position:relative;background:#fff;border-radius:24px;box-shadow:0 5px 0 #b5d5e8;overflow:hidden;}\n.hrf-svg{position:absolute;inset:0;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer;}\n.hrf-svg.jadi{animation:hrfPergi .6s ease-in forwards;pointer-events:none;}\n@keyframes hrfPergi{to{transform:scale(.15) rotate(12deg);opacity:0;}}\n.hrf-hasil{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;gap:4px;}\n.hrf-hasil[hidden]{display:none;}\n.hrf-hasil .hrf-gbr{flex:1;min-height:0;width:100%;animation:hrfMuncul .6s .3s cubic-bezier(.34,1.56,.64,1) both;}\n@keyframes hrfMuncul{from{transform:scale(.2);opacity:0;}}\n.hrf-kata{font-size:clamp(26px,6vh,44px);font-weight:700;line-height:1.1;}\n.hrf-kata b{color:#d3293f;}\n.hrf-garis{fill:none;stroke-linecap:round;stroke-linejoin:round;}\n/* menu */\n.hrf-sapa{display:flex;align-items:center;justify-content:center;gap:10px;flex-shrink:0;}\n.hrf-sapa svg{height:clamp(56px,14vh,130px);width:auto;pointer-events:none;}\n.hrf-sapa p{background:#fff;border-radius:18px;padding:10px 16px;margin:0;font-size:18px;font-weight:600;box-shadow:0 3px 0 rgba(29,53,87,.14);}\n.hrf-pilih{flex:1;min-height:0;display:flex;flex-direction:column;gap:14px;justify-content:center;}\n.hrf .hrf-kartu{flex:1;min-height:0;max-height:150px;display:flex;align-items:center;gap:14px;border:none;border-radius:24px;background:var(--t);box-shadow:0 6px 0 var(--d);padding:8px 14px;text-align:left;}\n.hrf-kartu svg{height:80%;max-height:100px;aspect-ratio:1;flex-shrink:0;}\n.hrf-kartu span{display:flex;flex-direction:column;background:#fff;border-radius:18px;padding:8px 14px;flex:1;min-width:0;}\n.hrf-kartu b{font-size:clamp(20px,6vw,28px);line-height:1.1;}\n.hrf-kartu small{font-size:15px;color:var(--c-muted);}\n/* peta */\n.hrf-peta{flex:1;min-height:0;position:relative;}\n.hrf-peta>svg{position:absolute;left:0;top:0;pointer-events:none;}\n.hrf .hrf-pos{position:absolute;border:none;border-radius:50%;background:#fff;box-shadow:0 4px 0 #b5d5e8;padding:0;display:flex;align-items:center;justify-content:center;}\n.hrf-pos>svg{height:66%;width:66%;}\n.hrf-pos.selesai{background:#fff3c4;box-shadow:0 4px 0 #e0b400;}\n.hrf-pos .hrf-kecil{position:absolute;right:-5px;bottom:-5px;width:52%;height:52%;background:#fff;border-radius:50%;box-shadow:0 0 0 2px #e0b400;padding:2px;pointer-events:none;}\n.hrf-pos .hrf-bintang{position:absolute;left:-4px;top:-6px;font-size:15px;pointer-events:none;}\n.hrf .hrf-pos.lanjut{background:#ffc928;box-shadow:0 0 0 4px #fff,0 0 0 8px #ff7a2b;animation:hrfDenyut 1.2s ease-in-out infinite;}\n@keyframes hrfDenyut{50%{transform:scale(1.09);}}\n/* kuis dan perayaan */\n.hrf-tengah{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:10px;text-align:center;}\n.hrf-tengah[hidden]{display:none;}\n.hrf-tengah>.hrf-gbr{flex:1;min-height:0;max-height:180px;width:100%;}\n.hrf-tanya{display:flex;align-items:center;gap:10px;font-size:22px;font-weight:700;margin:0;}\n.hrf-opsi{display:flex;gap:12px;justify-content:center;width:100%;}\n.hrf .hrf-huruf{flex:1;max-width:120px;aspect-ratio:3/4;min-width:64px;border:none;border-radius:20px;background:#dcebff;box-shadow:0 5px 0 #9bbbe0;padding:8px;}\n.hrf-huruf svg{width:100%;height:100%;}\n.hrf .hrf-huruf.betul{background:#b5ecb0;box-shadow:0 5px 0 #4aa84c;}\n.hrf .goyang{animation:hrfGoyang .45s;}\n@keyframes hrfGoyang{25%{transform:translateX(-7px);}75%{transform:translateX(7px);}}\n.hrf .tunjuk{outline:5px solid #ff7a2b;outline-offset:2px;animation:hrfDenyut 1s ease-in-out infinite;}\n.hrf-pesta svg.kar{height:min(40vh,240px);width:auto;animation:hrfLoncat .9s ease-in-out 3;pointer-events:none;}\n@keyframes hrfLoncat{40%{transform:translateY(-22px);}}\n.hrf-pesta h2{margin:0;font-size:30px;}\n/* susun kata */\n.hrf-susun{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;}\n.hrf-soal{flex:1;min-height:80px;position:relative;background:#fff;border-radius:24px;box-shadow:0 5px 0 #b5d5e8;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;}\n.hrf-soal .hrf-gbr{flex:1;min-height:0;width:100%;}\n.hrf-soal .hrf-btn{position:absolute;right:8px;top:8px;background:#dcebff;}\n.hrf-soal .hrf-nomor{position:absolute;left:14px;top:12px;font-weight:700;color:var(--c-muted);}\n.hrf-kerja{display:flex;flex-direction:column;gap:12px;flex-shrink:0;}\n.hrf-slot,.hrf-baki{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;--u:min(64px,calc((100vw - 56px)/5));}\n.hrf-baki{min-height:calc(var(--u)*2 + 14px);align-content:center;}\n.hrf-slot span{width:var(--u);height:var(--u);border-radius:14px;border:3px dashed #7fa8c9;background:#eef7ff;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*.6);font-weight:700;}\n.hrf-slot span.isi{border-style:solid;border-color:#4aa84c;background:#b5ecb0;}\n.hrf-slot span.bayang{color:#9ab4c8;border-color:#ff7a2b;}\n.hrf .hrf-ubin{width:var(--u);height:var(--u);border:none;border-radius:14px;background:#ffe26a;box-shadow:0 5px 0 #d6ac0c;font-size:calc(var(--u)*.6);font-weight:700;padding:0;touch-action:none;user-select:none;-webkit-user-select:none;position:relative;}\n.hrf .hrf-ubin.seret{z-index:5;box-shadow:0 10px 14px rgba(0,0,0,.25);animation:none;outline:none;}\n.hrf .hrf-ubin.pakai{visibility:hidden;}\n.hrf-catatan{flex-shrink:0;margin:0;background:#fff3c4;border:2px solid #e0b400;border-radius:14px;padding:6px 12px;font:600 14px/1.3 'Nunito',sans-serif;text-align:center;}\n.hrf-catatan[hidden]{display:none;}\n#hrfBody.bisu [data-a=\"dengar\"]{display:none;}\n.hrf .ingat{box-shadow:0 0 0 4px #fff,0 0 0 8px #3d7be0;animation:hrfDenyut 1.4s ease-in-out infinite;}\n@media(min-width:700px) and (min-height:600px){.hrf-slot,.hrf-baki{--u:84px;}.hrf-pos .hrf-bintang{font-size:22px;}}\n@media(max-height:600px) and (orientation:portrait){.hrf-slot,.hrf-baki{--u:52px;}.hrf-kerja{gap:8px;}}\n@media(orientation:landscape) and (max-height:480px){\n  #hrfGame .hdr{padding-top:4px;padding-bottom:4px;}\n  #hrfGame .hrf{padding:6px 10px 8px;max-width:none;gap:6px;}\n  .hrf-telusur{flex-direction:row!important;}\n  .hrf-telusur .hrf-bar{flex-direction:column;width:168px;}\n  .hrf-telusur .hrf-bar .hrf-btn{width:100%;flex:none;}\n  .hrf-pilih{flex-direction:row;align-items:stretch;}\n  .hrf .hrf-kartu{flex-direction:column;justify-content:center;max-height:210px;align-self:center;height:100%;}\n  .hrf-kartu svg{height:44%;}.hrf-kartu span{flex:none;width:100%;text-align:center;}.hrf-kartu b{font-size:19px;}\n  .hrf-susun{flex-direction:row;}\n  .hrf-soal{flex:1;}\n  .hrf-kerja{width:54%;justify-content:center;}\n  .hrf-slot,.hrf-baki{--u:54px;}\n  .hrf-kerja .hrf-bar{min-height:58px;}\n  .hrf-tengah{gap:6px;}\n  .hrf-tengah>.hrf-gbr{max-height:110px;}\n  .hrf .hrf-huruf{max-width:96px;}\n  .hrf-pesta svg.kar{height:34vh;}\n}\n@media(prefers-reduced-motion:reduce){.hrf *,.hrf-svg{animation:none!important;}.hrf-svg.jadi{opacity:0;}}\n.hrf-baru{font-weight:700;color:var(--c-gold);font-size:18px;}\n";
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
// Gambar benda, bidang 100 x 100. Gaya sama dengan teman-teman ZkeA: bentuk bulat, warna datar, mata berkilau.
const garis = ' stroke="#aab4c8" stroke-width="2.5" stroke-linejoin="round"';
const p = (d, f, x = '') => `<path d="${d}" fill="${f}"${x}/>`;
const g = (d, s, w, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const e = (x, y, rx, ry, f, t = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${t ? ` transform="rotate(${t} ${x} ${y})"` : ''}/>`;
const k = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const mata = (x, y, r = 4) => c(x, y, r, '#22243a') + c(x + r * .35, y - r * .35, r * .38, '#fff');
const pipi = (x, y, r = 4) => c(x, y, r, '#ff8f8f" opacity=".6');
const senyum = (x, y, w = 6) => g(`M${x - w} ${y}Q${x} ${y + w} ${x + w} ${y}`, '#4a2b2b', 2.4);
const wajah = (x, y, jarak, r = 4, pj = 7) => mata(x - jarak, y, r) + mata(x + jarak, y, r) + pipi(x - jarak - pj, y + 7) + pipi(x + jarak + pj, y + 7);

const SENI = {
  Zebra: p('M27 34L16 6Q38 8 42 24ZM73 34L84 6Q62 8 58 24Z', '#fff', garis) + p('M28 26L22 12 36 20ZM72 26L78 12 64 20Z', '#ffb3c1') + p('M50 16Q80 16 78 48L70 76Q50 86 30 76L22 48Q20 16 50 16Z', '#fff', garis) +
    p('M44 18L50 3 56 18 50 30ZM23 36L40 40 23 46ZM77 36L60 40 77 46ZM26 57L39 55 31 66ZM74 57L61 55 69 66ZM38 19L45 31 33 27ZM62 19L55 31 67 27Z', '#33344a') +
    e(50, 74, 23, 18, '#5a5c76') + e(42, 72, 3, 4, '#22243a') + e(58, 72, 3, 4, '#22243a') + g('M43 83Q50 87 57 83', '#fff', 2.4) + wajah(50, 48, 11, 5, 6),
  Yoyo: g('M50 4V42', '#8a5a2b', 3) + c(50, 4, 4, 'none" stroke="#8a5a2b" stroke-width="3') + c(50, 62, 32, '#e8364f') + c(50, 62, 23, '#ffd23f') + c(50, 62, 14, '#2fb3c9') + c(50, 62, 5, '#fff') + g('M28 52Q33 39 46 35', '#fff', 4, ' opacity=".55"'),
  Xilofon: g('M10 30L90 41M10 76L90 65', '#8a5a2b', 6) + [['#e8364f', 12, 16, 68], ['#ff8c2b', 24, 20, 61], ['#ffd23f', 36, 24, 54], ['#43b047', 48, 27, 48], ['#2fb3c9', 60, 30, 43], ['#2f6fe0', 72, 32, 39]].map(([w, x, y, h]) => k(x, y, 10, h, 5, w) + c(x + 5, y + 7, 2, '#fff') + c(x + 5, y + h - 7, 2, '#fff')).join('') +
    g('M56 98L86 76M40 98L20 82', '#c98a4b', 4) + c(88, 74, 6, '#a45cf0') + c(18, 80, 6, '#a45cf0'),
  Wortel: p('M50 30C38 8 22 14 24 22C30 30 40 30 50 34ZM50 30C50 4 66 4 66 12C66 22 58 26 52 34Z', '#43a047') + p('M50 30C64 14 80 20 76 28C70 34 60 32 52 36Z', '#66bb4a') + p('M29 38Q50 24 71 38Q68 66 52 95Q50 98 48 95Q32 66 29 38Z', '#ff8c2b') + g('M32 52L42 54M68 66L59 68M38 76L45 77', '#d9661a', 3) + wajah(50, 48, 9, 4, 6) + senyum(50, 58, 5),
  Vas: g('M50 46Q40 28 30 22M50 46V14M50 46Q62 30 72 26', '#43a047', 4) + [[30, 20, '#e8364f'], [50, 12, '#ffd23f'], [72, 24, '#a45cf0']].map(([x, y, w]) => [0, 72, 144, 216, 288].map(a => c(x + 7 * Math.cos(a / 57.3), y + 7 * Math.sin(a / 57.3), 6, w)).join('') + c(x, y, 5, '#fff3c4')).join('') +
    p('M36 46H64L60 54Q80 66 72 86Q68 95 58 95H42Q32 95 28 86Q20 66 40 54Z', '#2f9cc2') + k(34, 43, 32, 6, 3, '#1f7a99') + g('M27 76Q50 86 73 76', '#fff', 5, ' opacity=".8"') + g('M33 66Q34 62 39 59', '#fff', 4, ' opacity=".6"'),
  Unta: g('M36 62V92M48 66V92M64 66V92M76 60V92', '#c8893f', 7) + p('M26 60Q24 46 38 46Q44 22 52 40Q58 46 62 40Q72 20 80 46Q90 56 80 68Q56 78 34 70Z', '#e5a95a') + g('M32 62Q20 54 20 30', '#e5a95a', 13) + e(21, 27, 14, 11, '#e5a95a') + e(12, 31, 9, 7, '#f3cd93') + p('M26 18L32 8 34 22Z', '#c8893f') + mata(22, 23, 3.5) + pipi(27, 30, 3) + g('M8 33Q12 36 17 33', '#7a4a1f', 2) + g('M86 54Q94 60 92 70', '#c8893f', 4),
  Topi: p('M20 70Q20 24 52 24Q78 26 78 70Z', '#2f6fe0') + p('M70 62Q96 62 97 74Q84 82 66 74Z', '#1d4fae') + p('M20 62Q48 72 78 62V72Q48 82 20 72Z', '#ffd23f') + c(50, 23, 6, '#ffd23f') + p('M46 38L50 48 60 49 52 55 55 65 46 59 37 65 40 55 32 49 42 48Z', '#fff'),
  Sapi: g('M30 24Q18 16 24 8M70 24Q82 16 76 8', '#e8c07a', 7) + p('M28 34Q10 26 4 36Q8 48 28 46ZM72 34Q90 26 96 36Q92 48 72 46Z', '#fff', garis) + e(18, 39, 8, 4, '#ffb3c1', 20) + e(82, 39, 8, 4, '#ffb3c1', -20) + p('M24 40Q24 14 50 14Q76 14 76 40L72 66H28Z', '#fff', garis) + p('M56 15Q74 17 75 34Q62 38 57 28Q53 21 56 15Z', '#33344a') + e(50, 72, 28, 20, '#ffb3c1') + e(40, 70, 4, 6, '#c9607a') + e(60, 70, 4, 6, '#c9607a') + g('M41 83Q50 88 59 83', '#c9607a', 3) + wajah(50, 44, 13, 4.5, 7),
  Roket: p('M40 76Q50 104 60 76Z', '#ff8c2b') + p('M44 76Q50 94 56 76Z', '#ffd23f') + p('M34 52Q16 60 18 82L36 72ZM66 52Q84 60 82 82L64 72Z', '#e8364f') + p('M50 4Q72 22 68 56L64 76H36L32 56Q28 22 50 4Z', '#eef4fb') + p('M50 4Q62 12 66 26H34Q38 12 50 4Z', '#e8364f') + c(50, 44, 13, '#2f6fe0') + c(50, 44, 9, '#9fe3ff') + c(54, 40, 3, '#fff') + k(36, 72, 28, 7, 3, '#8ea2b4'),
  Quokka: p('M62 74Q84 74 96 90Q80 96 60 86Z', '#8a5a36') + e(46, 72, 24, 22, '#a9744a') + e(46, 76, 15, 16, '#e9c39a') + e(32, 93, 14, 5.5, '#8a5a36') + e(60, 93, 14, 5.5, '#8a5a36') +
    c(26, 14, 8, '#a9744a') + c(66, 14, 8, '#a9744a') + c(26, 14, 4, '#f0d3ae') + c(66, 14, 4, '#f0d3ae') + e(46, 34, 29, 25, '#bd8a5c') + e(46, 45, 17, 12, '#f0d3ae') + e(46, 39, 6, 4.5, '#3b2a22') + p('M37 47Q46 60 55 47Z', '#8a2f3a') + p('M41 52Q46 49 51 52Q46 56 41 52Z', '#ff8f9c') + wajah(46, 30, 13, 4.2, 6) +
    g('M62 70L76 56', '#2e7d32', 3) + p('M70 62Q68 42 92 40Q96 62 74 64Z', '#43a047') + g('M73 60L87 46', '#a5d86a', 2) + e(30, 68, 6, 10, '#8a5a36', -40) + e(65, 68, 6, 10, '#8a5a36', 55),
  Payung: g('M50 48V84Q50 94 60 92Q66 90 65 83', '#8a5a2b', 5) + p('M6 52Q8 12 50 10Q92 12 94 52Q83 42 72 52Q61 42 50 52Q39 42 28 52Q17 42 6 52Z', '#e8364f') + p('M50 10Q28 18 28 52Q39 42 50 52ZM50 10Q72 18 72 52Q83 42 94 52Q92 12 50 10Z', '#ffd23f') + c(50, 9, 4, '#8a5a2b'),
  Obor: p('M50 2C66 18 76 30 68 44Q60 56 44 52Q26 46 34 28Q38 36 44 34C40 22 44 12 50 2Z', '#ff8c2b') + p('M51 20C62 32 64 40 58 46Q50 52 43 45Q40 38 47 30Q48 37 53 36Q48 28 51 20Z', '#ffd23f') + p('M32 52H68L62 66H38Z', '#8d6bd8') + p('M41 66H59L54 97Q50 100 46 97Z', '#a9744a') + g('M43 75L57 79M44 85L55 88', '#7a4a2a', 3),
  Nanas: p('M50 30L36 4 48 16 50 0 54 16 66 4 58 30ZM46 30L24 14 44 22ZM54 30L78 14 58 22Z', '#43a047') + e(50, 62, 28, 34, '#ffc531') + g('M26 48L66 90M34 34L74 76M28 68L46 90M74 48L34 90M66 34L26 76M72 68L54 90', '#e0951a', 2.5) + wajah(50, 56, 10, 4.5, 6) + senyum(50, 66, 6),
  Mobil: p('M6 70V56Q8 46 20 45L30 26Q33 22 40 22H62Q70 22 74 28L84 46Q95 48 95 60V70Q95 74 90 74H11Q6 74 6 70Z', '#e8364f') + p('M34 30H48V45H25ZM54 30H66L75 45H54Z', '#bfeaff') + c(27, 74, 13, '#33344a') + c(73, 74, 13, '#33344a') + c(27, 74, 5, '#cfd8e3') + c(73, 74, 5, '#cfd8e3') + c(90, 58, 5, '#ffd23f') + k(6, 56, 7, 7, 3, '#ff9d8a') + k(44, 52, 13, 4, 2, '#fff'),
  Lampu: p('M14 30L8 24M86 30L92 24M10 50H2M90 50H98', 'none', ' stroke="#ffb400" stroke-width="5" stroke-linecap="round"') + p('M50 6C70 6 80 22 80 36C80 52 66 58 64 70H36C34 58 20 52 20 36C20 22 30 6 50 6Z', '#ffe066') + g('M42 68L40 48 46 54 50 46 54 54 60 48 58 68', '#f09a1a', 3) + k(36, 70, 28, 7, 3, '#8ea2b4') + k(38, 79, 24, 7, 3, '#6b8096') + p('M42 88H58Q56 96 50 96Q44 96 42 88Z', '#4c5d70') + g('M30 28Q34 16 44 13', '#fff', 5),
  Kucing: p('M20 44L16 8 44 24ZM80 44L84 8 56 24Z', '#ff9f43') + p('M23 34L21 16 36 26ZM77 34L79 16 64 26Z', '#ffb3c1') + e(50, 56, 36, 32, '#ff9f43') + p('M42 25L45 36 48 25ZM52 25L55 36 58 25Z', '#e07a1f') + e(50, 68, 18, 13, '#fff1dc') + p('M45 61H55L50 67Z', '#e8607a') + g('M50 67Q48 74 42 72M50 67Q52 74 58 72', '#4a2b2b', 2.4) + g('M30 64L8 60M30 70L10 74M70 64L92 60M70 70L90 74', '#7a4a1f', 2) + wajah(50, 50, 15, 5, 6),
  Jeruk: c(50, 56, 38, '#ff9a1f') + p('M50 20Q58 2 80 8Q76 26 52 24Z', '#43a047') + g('M50 24V12', '#7a4a2a', 5) + g('M22 44Q27 31 40 26', '#ffd08a', 6) + [[30, 76], [42, 84], [70, 78], [76, 64]].map(([x, y]) => c(x, y, 1.8, '#e57f0a')).join('') + wajah(50, 53, 12, 5, 7) + senyum(50, 66, 8),
  Ikan: p('M70 50L96 26Q92 50 96 74Z', '#ff7a2b') + p('M34 26Q52 6 66 28ZM40 74Q52 92 62 72Z', '#ff7a2b') + e(44, 50, 37, 28, '#ffa62b') + g('M56 32Q48 50 56 68M67 37Q61 50 67 63', '#fff', 4) + mata(26, 43, 6) + pipi(32, 56, 5) + g('M10 55Q16 61 22 57', '#8a3b12', 2.6) + c(9, 24, 4, '#bfeaff') + c(17, 12, 2.6, '#bfeaff'),
  Harimau: c(20, 26, 13, '#ff9a1f') + c(80, 26, 13, '#ff9a1f') + c(20, 26, 6, '#fff1dc') + c(80, 26, 6, '#fff1dc') + e(50, 54, 39, 36, '#ff9a1f') + p('M44 19L50 34 56 19ZM30 23L40 34 41 21ZM70 23L60 34 59 21ZM12 46L27 52 12 58ZM88 46L73 52 88 58ZM16 66L29 66 22 76ZM84 66L71 66 78 76Z', '#33344a') + e(38, 70, 14, 12, '#fff') + e(62, 70, 14, 12, '#fff') + e(50, 62, 8, 6, '#8a3b30') + g('M50 68Q48 77 41 74M50 68Q52 77 59 74', '#4a2b2b', 2.4) + wajah(50, 46, 15, 5, 7),
  Gajah: e(18, 44, 18, 25, '#9fb2c9') + e(82, 44, 18, 25, '#9fb2c9') + e(19, 45, 10, 17, '#ffb3c1') + e(81, 45, 10, 17, '#ffb3c1') + e(50, 42, 27, 29, '#b9c9dc') + g('M50 54Q50 82 62 86Q72 88 72 77', '#b9c9dc', 15) + g('M45 66H55M46 75H56', '#8ea2b4', 2) + p('M36 62Q32 76 24 74Q30 68 30 60ZM64 62Q66 72 74 72Q70 66 70 58Z', '#fff7e0') + wajah(50, 40, 11, 4.5, 6),
  Flamingo: g('M52 68V94H60M62 66L74 78 60 84', '#e8607a', 4) + e(56, 58, 27, 17, '#ff8fb1') + p('M62 50Q86 46 92 66Q76 68 62 62Z', '#ff6f9c') + g('M42 56Q20 52 30 38Q42 26 34 18', '#ff8fb1', 9) + c(33, 17, 11, '#ff8fb1') + p('M26 15Q10 14 10 32Q16 24 27 25Z', '#fff1dc') + p('M13 23Q10 27 10 32L18 25Z', '#33344a') + mata(34, 14, 3.2) + pipi(38, 21, 3),
  Elang: p('M36 46Q4 34 4 62Q16 56 18 66Q24 60 28 72Q34 66 42 70ZM64 46Q96 34 96 62Q84 56 82 66Q76 60 72 72Q66 66 58 70Z', '#8a5a36') + e(50, 62, 20, 27, '#a9744a') + p('M38 84L50 98 62 84Z', '#fff') + c(50, 30, 23.5, '#aab4c8') + c(50, 30, 22, '#fff') + mata(41, 27, 4) + mata(59, 27, 4) + g('M33 18L45 22M67 18L55 22', '#8a5a36', 3) + p('M42 34Q50 30 58 34Q58 46 48 50Q52 43 46 42Q42 40 42 34Z', '#ffb400') + g('M40 89V95M60 89V95', '#ffb400', 5),
  Domba: g('M36 74V93M64 74V93', '#4c4e66', 9) + [['#b9b2a2', 2.5], ['#f3eee2', 0]].map(([w, t]) => [[28, 42], [46, 30], [66, 34], [78, 52], [72, 70], [50, 74], [30, 68], [20, 54], [50, 52]].map(([x, y]) => c(x, y, (x === 50 && y === 52 ? 28 : 16) + t, w)).join('')).join('') +
    e(27, 47, 12, 6.5, '#e9b98f', 30) + e(73, 47, 12, 6.5, '#e9b98f', -30) + e(50, 55, 20, 23, '#f6d3ae') + c(42, 34, 9, '#fff') + c(57, 32, 10, '#fff') + wajah(50, 52, 8, 4.2, 5) + senyum(50, 66, 6),
  Cangkir: e(46, 86, 42, 9, '#8d6bd8') + e(46, 83, 34, 6, '#b59ce8') + g('M70 42Q92 40 90 56Q88 70 68 68', '#2f9cc2', 8) + p('M14 34H76L71 68Q68 84 52 84H38Q22 84 19 68Z', '#2f9cc2') + e(45, 34, 31, 8, '#bfeaff') + e(45, 35, 25, 5, '#a9744a') +
    g('M33 24Q27 17 33 11Q37 7 34 3M50 24Q44 17 50 11Q54 7 51 3', '#aab4c8', 3.5) + wajah(45, 53, 11, 4.5, 6) + senyum(45, 63, 7),
  Bola: c(50, 52, 42, '#fff') + p('M50 10Q20 14 10 44Q30 40 50 52Z', '#e8364f') + p('M92 52Q90 22 62 11Q60 34 50 52Z', '#ffd23f') + p('M76 85Q94 68 92 52Q72 44 50 52Z', '#2f6fe0') + p('M24 85Q50 102 76 85Q68 64 50 52Z', '#43b047') + c(50, 52, 9, '#fff') + g('M22 34Q28 22 40 17', '#fff', 5, ' opacity=".7"') + c(50, 52, 42, 'none" stroke="#c3d2e2" stroke-width="2'),
  Apel: p('M50 30C40 20 12 20 12 52C12 78 30 96 42 94Q50 90 58 94C70 96 88 78 88 52C88 20 60 20 50 30Z', '#e8364f') + g('M50 30Q48 16 56 8', '#7a4a2a', 5) + p('M54 20Q66 4 82 14Q70 30 54 20Z', '#43a047') + g('M22 46Q24 34 36 31', '#ff9aa8', 6) + wajah(50, 56, 12, 5, 7) + senyum(50, 70, 8),
  Kuda: p('M62 14Q92 26 84 74L68 66Z', '#6b3f22') + p('M34 22L32 3 48 16ZM58 16L70 3 70 24Z', '#c07a44') + p('M30 34Q32 12 52 12Q74 14 72 40L68 92H40L36 66Q24 54 30 34Z', '#c07a44') + p('M40 14Q56 6 66 22Q52 20 46 32Q44 20 40 14Z', '#6b3f22') + e(42, 70, 20, 16, '#e9b98f') + e(35, 68, 3, 4, '#6b3f22') + e(50, 68, 3, 4, '#6b3f22') + g('M35 78Q42 83 50 78', '#6b3f22', 2.6) + wajah(50, 40, 10, 4.5, 6),
  Meja: k(22, 50, 7, 30, 3, '#8a5a36') + k(71, 50, 7, 30, 3, '#8a5a36') + p('M20 30H80L94 46H6Z', '#e3a765') + k(6, 45, 88, 10, 4, '#c98a4b') + k(10, 53, 9, 40, 4, '#a9744a') + k(81, 53, 9, 40, 4, '#a9744a') + g('M26 36H56M46 41H76', '#c98a4b', 2),
  Roti: p('M12 46C4 26 26 14 50 14S96 26 88 46L84 50V86Q84 90 80 90H20Q16 90 16 86V50Z', '#d98a3a') + p('M22 48C17 34 30 24 50 24S83 34 78 48L76 50V81H24V50Z', '#ffe1a6') + wajah(50, 56, 11, 4.5, 6) + senyum(50, 66, 7),
  Tas: g('M34 32V18Q34 8 50 8T66 18V32', '#8a2f3a', 7) + p('M18 40Q18 28 32 28H68Q82 28 82 40L86 84Q86 94 76 94H24Q14 94 14 84Z', '#e8364f') + p('M18 44Q50 60 82 44L81 36Q78 28 68 28H32Q22 28 19 36Z', '#c22a42') + k(32, 64, 36, 22, 8, '#ff8c2b') + g('M38 72H62', '#fff', 4) + c(50, 52, 6, '#ffd23f'),
  Jam: c(24, 20, 14, '#e8364f') + c(76, 20, 14, '#e8364f') + g('M26 84L18 96M74 84L82 96', '#4c5d70', 7) + g('M38 12H62', '#8ea2b4', 5) + c(50, 55, 38, '#2f9cc2') + c(50, 55, 30, '#fff') + [[50, 30], [75, 55], [50, 80], [25, 55]].map(([x, y]) => c(x, y, 3, '#4c5d70')).join('') + g('M50 55V36M50 55L65 63', '#22243a', 5) + c(50, 55, 4.5, '#ffb400'),
  Sapu: g('M82 8L46 52', '#c98a4b', 8) + p('M36 44L58 62 48 74 26 56Z', '#8d6bd8') + p('M27 57L47 74Q42 92 30 96L26 86 22 94 16 82 10 86 6 74Q18 72 27 57Z', '#ffc531') + g('M30 66L14 78M36 71L26 88M42 75L32 90', '#e0951a', 2.5) + c(70, 80, 4, '#c3d2e2') + c(82, 72, 2.8, '#c3d2e2') + c(62, 90, 2.6, '#c3d2e2')
};
// Huruf awal → benda; dan kata untuk Susun Kata
const BENDA = {A:'Apel', B:'Bola', C:'Cangkir', D:'Domba', E:'Elang', F:'Flamingo', G:'Gajah', H:'Harimau', I:'Ikan', J:'Jeruk', K:'Kucing', L:'Lampu', M:'Mobil', N:'Nanas', O:'Obor', P:'Payung', Q:'Quokka', R:'Roket', S:'Sapi', T:'Topi', U:'Unta', V:'Vas', W:'Wortel', X:'Xilofon', Y:'Yoyo', Z:'Zebra'};
const KATA = ['Zebra', 'Vas', 'Unta', 'Topi', 'Sapi', 'Roket', 'Mobil', 'Lampu', 'Jeruk', 'Ikan', 'Elang', 'Domba', 'Bola', 'Apel', 'Kuda', 'Meja', 'Roti', 'Tas', 'Jam', 'Sapu'];
// Ejaan supaya tidak dibaca dengan logat asing
const UCAP = {Quokka:'Kuoka', Xilofon:'Silofon'};
const gambar = (n, cls = '') => `<svg class="hrf-gbr${cls}" viewBox="0 0 100 100" role="img" aria-label="${n}">${SENI[n]}</svg>`;
const URUT = 'ZYXWVUTSRQPONMLKJIHGFEDCBA';
const KUNCI = 'zkea_huruf';
const $ = id => document.getElementById(id);
const pelan = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

// ── simpanan: huruf selesai per tingkat ──
function muat() {
  const set = [new Set(), new Set()];
  try {
    const d = JSON.parse(localStorage.getItem(KUNCI));
    ['a', 'b'].forEach((k, i) => { if (d && typeof d[k] === 'string') for (const L of d[k]) if (/^[A-Z]$/.test(L)) set[i].add(L); });
  } catch (e) {}
  return set;
}
let selesai = muat();
function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify({a: [...selesai[0]].join(''), b: [...selesai[1]].join('')})); } catch (e) {} }
const bintangDari = n => n >= 26 ? 3 : n >= 13 ? 2 : n >= 5 ? 1 : 0;

// ── keadaan layar ──
let view = '', tingkat = 1, huruf = 'Z', sesi = 0, dirayakan = 0;
let timers = [], raf = 0, tl = null, sk = null, tumpukan = [];
const nanti = (fn, ms) => timers.push(setTimeout(fn, ms));
function bersih() {
  timers.forEach(clearTimeout); timers = [];
  cancelAnimationFrame(raf); raf = 0;
  tl = null; sk = null;
}
// huruf tidak dibacakan: tidak ada suara Indonesia/Melayu, atau browser tanpa suara
const bisu = () => !window.speechSynthesis || suaraCari().status === 'tanpa';
// mengembalikan false bila tidak ada yang diucapkan (selesai() tidak akan dipanggil)
function ucap(teks, tapped, selesaiUcap) {
  if (bisu() || (muted && !tapped)) return false;
  speakFact(teks, tapped, selesaiUcap);
  return !muted;
}
function tandaBisu() {
  const b = bisu();
  $('hrfBody').classList.toggle('bisu', b);
  const n = document.querySelector('#hrfBody .hrf-catatan');
  if (n) n.hidden = !b;
}
function tampil(nama, judul, html, kelas = '', biarBicara) {
  bersih(); if (!biarBicara) stopTTS();
  view = nama;
  $('hrfTitle').textContent = judul;
  $('hrfBody').innerHTML = `<div class="hrf ${kelas}">${html}</div>`;
  $('hrfBody').scrollTop = 0;
  tandaBisu();
  // tap dobel tidak boleh menekan tombol di tampilan berikutnya
  const s = $('hrfGame'); s.classList.add('hold');
  setTimeout(() => s.classList.remove('hold'), 350);
  return $('hrfBody').firstElementChild;
}
const klik = (el, fn) => el.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => fn(b.dataset.a, b)));
const bintangTeks = k => '⭐'.repeat(getStars(k)) + '☆'.repeat(3 - getStars(k));
// huruf digambar dari data goresan yang sama dengan yang ditelusuri
const jalur = P => 'M' + P.map(v => v[0].toFixed(1) + ' ' + v[1].toFixed(1)).join('L');
const bentukSvg = (L, warna = '#1d3557', tebal = 16) => `<svg viewBox="-12 -12 124 164" aria-hidden="true">${BENTUK[L].map(s => `<path class="hrf-garis" d="${jalur(titik(s))}" stroke="${warna}" stroke-width="${tebal}"/>`).join('')}</svg>`;

// ── MENU ──
function menu(dariUbin) {
  const kartu = (a, nama, ket, t, d, ikon, key) => `<button class="hrf-kartu" data-a="${a}" style="--t:${t};--d:${d}">${ikon}<span><b>${nama}</b><small>${ket}</small><small>${bintangTeks(key)}</small></span></button>`;
  const el = tampil('menu', 'Jejak Huruf', `
    <div class="hrf-sapa"><svg viewBox="0 0 372 310" aria-hidden="true"><use href="#k-zavi" x="0" y="0" width="180" height="304"/><use href="#k-arci" x="145" y="48" width="224" height="262"/></svg><p>Mau main yang mana?</p></div>
    <div class="hrf-pilih">
      ${kartu(1, 'Ikuti Jalan', 'sekitar 3 tahun', '#7fd8f5', '#2f9cc2', '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="hrf-garis" d="M22 20H78L22 80H78" stroke="#33415c" stroke-width="20"/><path class="hrf-garis" d="M22 20H78L48 52" stroke="#ffc928" stroke-width="12"/><circle cx="48" cy="52" r="17" fill="#fff"/><use href="#kw-arci" x="33" y="36" width="30" height="31"/></svg>', 'hrf_0')}
      ${kartu(2, 'Tulis Huruf', '4–6 tahun', '#ffb3d3', '#dd6a9e', '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="hrf-garis" d="M50 14L20 86M50 14L80 86M32 60H68" stroke="#fff" stroke-width="13"/><circle cx="50" cy="14" r="12" fill="#1d3557"/><text x="50" y="20" font-size="17" text-anchor="middle" fill="#fff">1</text></svg>', 'hrf_1')}
      ${kartu(3, 'Susun Kata', '6–7 tahun', '#ffe26a', '#d6ac0c', '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#fff"><rect x="4" y="30" width="28" height="36" rx="6"/><rect x="36" y="30" width="28" height="36" rx="6"/><rect x="68" y="30" width="28" height="36" rx="6"/></g><g font-size="26" font-weight="700" text-anchor="middle" fill="#1d3557"><text x="18" y="57">T</text><text x="50" y="57">A</text><text x="82" y="57">S</text></g></svg>', 'hrf_2')}
    </div>
    <p class="hrf-catatan" hidden>Untuk orang tua: suara Indonesia belum ada. Cara memasang: halaman Orang tua → Cek suara.</p>`, '', dariUbin);
  klik(el, a => {
    if (a === '3') { kataMulai(); return; }
    tingkat = +a; peta();
  });
  let n = 0;
  const tunggu = () => { if (suaraKini && n++ < 40) nanti(tunggu, 150); else ucap('Mau main yang mana?'); };
  nanti(tunggu, 700);
}

// ── PETA Z → A ──
const berikut = () => [...URUT].find(L => !selesai[tingkat - 1].has(L)) || '';
function peta() {
  const el = tampil('peta', tingkat === 1 ? 'Peta Z → A' : 'Tulis: Z → A', '<div class="hrf-peta"></div>');
  petaIsi(el.firstElementChild);
  nanti(() => ucap('Pilih hurufnya.'), 500);
}
function petaIsi(box) {
  const w = box.clientWidth, h = box.clientHeight;
  let cols = 5, sel = 0;
  for (let c = 4; c <= 13; c++) { const s = Math.min(w / c, h / Math.ceil(26 / c)); if (s > sel) { sel = s; cols = c; } }
  const rows = Math.ceil(26 / cols), cw = w / cols, ch = Math.min(h / rows, sel * 1.5), d = Math.min(sel - 12, 104), atas = Math.max(0, (h - ch * rows) / 2);
  const pos = [...URUT].map((L, i) => [cw * (i % cols + .5), atas + ch * (Math.floor(i / cols) + .5)]);
  const set = selesai[tingkat - 1], next = berikut();
  box.innerHTML = `<svg width="${w}" height="${h}" aria-hidden="true"><path d="${pos.map((p, i) => (i % cols ? 'L' : 'M') + p.join(' ')).join('')}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 13"/></svg>` +
    [...URUT].map((L, i) => `<button class="hrf-pos${set.has(L) ? ' selesai' : ''}${L === next ? ' lanjut' : ''}" data-a="${L}" style="width:${d}px;height:${d}px;left:${pos[i][0] - d / 2}px;top:${pos[i][1] - d / 2}px" aria-label="Huruf ${L}${set.has(L) ? ', selesai' : ''}">${bentukSvg(L)}${set.has(L) ? `<i class="hrf-bintang">⭐</i>${gambar(BENDA[L], ' hrf-kecil')}` : ''}</button>`).join('');
  klik(box, telusur);
}

// ── TELUSUR ──
// Letak nomor tiap goresan: dekat titik awalnya, tidak menutupi titik awal mana pun atau nomor lain,
// dan sebisanya di luar garis huruf. Dihitung sekali per huruf supaya nomor tidak pindah.
function letakNomor(garis) {
  const jadi = [];
  const semua = garis.flat();
  garis.forEach(Q => {
    const [x0, y0] = Q[0], b = Q[Math.min(6, Q.length - 1)], belakang = Math.atan2(y0 - b[1], x0 - b[0]);
    let terbaik = null, nilai = Infinity;
    for (const r of [13.5, 16, 19]) for (let k = 0; k < 24; k++) {
      const s = belakang + k * Math.PI / 12, x = x0 + r * Math.cos(s), y = y0 + r * Math.sin(s);
      let v = (r - 13.5) * 1.5 + Math.min(k, 24 - k);
      for (const [u, w] of jadi) v += Math.max(0, 15 - Math.hypot(x - u, y - w)) * 100;
      for (const R of garis) v += Math.max(0, 14 - Math.hypot(x - R[0][0], y - R[0][1])) * 100;
      let dekat = Infinity;
      for (const [u, w] of semua) dekat = Math.min(dekat, Math.hypot(x - u, y - w));
      v += Math.max(0, 11 - dekat) * 6;
      if (x < -13 || x > 113 || y < -15 || y > 155) v += 1000;
      if (v < nilai) { nilai = v; terbaik = [x, y]; }
    }
    jadi.push(terbaik);
  });
  return jadi;
}
function telusur(L) {
  huruf = L;
  const el = tampil('telusur', 'Huruf ' + L, `
    <div class="hrf-stage"><svg class="hrf-svg" tabindex="0" role="application" aria-label="Telusuri huruf ${L} dengan jari, atau tekan tombol panah" viewBox="${tingkat === 1 ? '-16 -16 132 172' : '-20 -22 140 184'}"></svg><div class="hrf-hasil" hidden></div><div class="hrf-tengah" hidden></div></div>
    <div class="hrf-bar"></div>`, 'hrf-telusur');
  const svg = el.querySelector('svg');
  const garis = BENTUK[L].map(titik);
  tl = {svg, garis, k: 0, id: null, jj: null, meleset: 0, nada: 0, stage: el.firstElementChild, bar: el.lastElementChild, diam: 0, selesai: false};
  const road = (d, w, c, extra = '') => `<path class="hrf-garis" d="${d}" stroke="${c}" stroke-width="${w}"${extra}/>`;
  const semua = garis.map(jalur);
  svg.innerHTML = (tingkat === 1
    ? semua.map(d => road(d, 22, '#8fa3bf')).join('') + semua.map(d => road(d, 17, '#d5deea')).join('') + semua.map(d => road(d, 1.6, '#fff', ' stroke-dasharray="4 6"')).join('')
    : semua.map(d => road(d, 9, '#e3ebf5') + road(d, 1.2, '#7f93b0', ' stroke-dasharray="2.5 5"')).join('')) +
    '<g class="hrf-jadi"></g>' + road('', tingkat === 1 ? 15 : 8, '#ff9f1c', ' id="hrfIsi"') +
    '<g id="hrfPanah"></g><g id="hrfNomor"></g>' +
    `<g id="hrfKend"><circle id="hrfCincin" r="12" fill="none" stroke="#1d63c4" stroke-width="2" stroke-dasharray="3 3"/><path id="hrfTali" d="M0 -4V-20" stroke="#1d63c4" stroke-width="2"/><circle id="hrfTitik" r="3.5" fill="#1d63c4"/><g id="hrfBadan">${tingkat === 1
      ? '<circle cx="-7" cy="9" r="4.5" fill="#33344a"/><circle cx="7" cy="9" r="4.5" fill="#33344a"/><circle r="12" fill="#fff" stroke="#e8364f" stroke-width="3"/><use href="#kw-arci" x="-10.5" y="-11" width="21" height="21.3"/>'
      : '<circle r="7" fill="#ff7a2b" stroke="#fff" stroke-width="2.5"/>'}</g></g>` +
    '<g id="hrfArah" style="pointer-events:none"></g>' +
    '<g id="hrfTangan" style="display:none;pointer-events:none"><path d="M-3.5 0a3.5 3.5 0 0 1 7 0V14Q14 13 15 18L13 31Q12 36 7 36H-1Q-5 36-8 31L-13 22Q-13 16-7 19L-3.5 23Z" fill="#ffd9b3" stroke="#8a5a36" stroke-width="1.8" stroke-linejoin="round"/></g>';
  svg.addEventListener('pointerdown', turun);
  svg.addEventListener('pointermove', gerak);
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => svg.addEventListener(t, naik));
  svg.addEventListener('keydown', tombol);
  barMain();
  goresanBaru();
  nanti(() => ucap(tingkat === 1 ? `Huruf ${eja(L)}. Ikuti jalannya.` : `Huruf ${eja(L)}. Mulai dari nomor satu.`), 450);
  nanti(contoh, 700);
}
function barMain() {
  tl.bar.innerHTML = '<button class="hrf-btn" data-a="dengar" aria-label="Dengarkan lagi">🔊</button><button class="hrf-btn" data-a="contoh">👆 Contohkan</button>';
  klik(tl.bar, a => { if (a === 'contoh') contoh(); else ucap(`Huruf ${eja(huruf)}. ${tingkat === 1 ? 'Ikuti jalannya.' : 'Mulai dari nomor satu.'}`, true); });
}
function goresanBaru() {
  const P = tl.garis[tl.k], m = tl.svg.getScreenCTM(), skala = m ? Math.abs(m.a) || 2 : 2;
  const tol = tingkat === 1 ? Math.min(17, Math.max(14, 30 / skala)) : Math.min(13, Math.max(10.5, 22 / skala));
  tl.j = jejakBaru(P, tol);
  $('hrfCincin').setAttribute('r', Math.min(tol, 14));
  // panah kecil penunjuk arah di sepanjang goresan
  let panah = '';
  for (let i = 12; i < P.length - 3; i += 18) {
    const a = Math.atan2(P[i + 1][1] - P[i - 1][1], P[i + 1][0] - P[i - 1][0]) * 180 / Math.PI;
    panah += `<path transform="translate(${P[i][0]} ${P[i][1]}) rotate(${a})" d="M-2.5 -4L2.5 0L-2.5 4" class="hrf-garis" stroke="${tingkat === 1 ? '#1d63c4' : '#c0392b'}" stroke-width="2.2"/>`;
  }
  $('hrfPanah').innerHTML = panah;
  if (tingkat === 2) {
    const letak = letakNomor(tl.garis);
    $('hrfNomor').innerHTML = letak.map(([x, y], n) => n < tl.k ? '' :
      `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${n === tl.k ? 1 : .6}"><circle r="6.5" fill="${n === tl.k ? '#1d3557' : '#7f93b0'}" stroke="#fff" stroke-width="1.5"/><text y="3.4" font-size="9.5" font-weight="700" text-anchor="middle" fill="#fff">${n + 1}</text></g>`).join('');
  }
  if (tl.id !== null && tl.pos) { tl.j.turun(...tl.pos); tl.j.sambung(); }
  gambarJejak();
}
function gambarJejak() {
  const P = tl.garis[tl.k], i = tl.j.i, [x, y] = P[i], turunJari = tl.id !== null;
  $('hrfIsi').setAttribute('d', i ? jalur(P.slice(0, i + 1)) : '');
  $('hrfKend').setAttribute('transform', `translate(${x} ${y})`);
  $('hrfBadan').setAttribute('transform', turunJari ? 'translate(0 -30)' : '');
  ['hrfCincin', 'hrfTali', 'hrfTitik'].forEach(n => $(n).style.display = turunJari ? '' : 'none');
}
function nada() {
  if (muted) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const f = [523, 587, 659, 784, 880][tl.nada++ % 5], o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
  g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.07, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + .22);
  o.start(t); o.stop(t + .24);
}
function unit(e) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(tl.svg.getScreenCTM().inverse());
  return [p.x, p.y];
}
function hentiContoh() {
  cancelAnimationFrame(raf); raf = 0;
  const h = $('hrfTangan'); if (h) h.style.display = 'none';
  const a = $('hrfArah'); if (a) a.innerHTML = '';
  if (tl) { clearTimeout(tl.diam); }
}
function tungguDiam() {
  clearTimeout(tl.diam);
  tl.diam = setTimeout(contoh, 7000);
  timers.push(tl.diam);
}
// Peragaan: tangan berjalan sepanjang goresan yang sedang dikerjakan
function contoh() {
  if (!tl || tl.selesai || tl.id !== null) return;
  hentiContoh();
  const P = tl.garis[tl.k], awal = tl.j.i, h = $('hrfTangan');
  const lama = Math.max(900, (P.length - awal) * JARAK * 14);
  let mulai = 0;
  h.style.display = '';
  const taruh = i => h.setAttribute('transform', `translate(${P[i][0]} ${P[i][1]})`);
  taruh(awal);
  if (pelan()) { // gerak dikurangi: tangan diam, arah ditunjukkan dengan garis berpanah
    const sisa = P.slice(awal), z = P[P.length - 1], y = P[Math.max(0, P.length - 5)];
    const s = Math.atan2(z[1] - y[1], z[0] - y[0]) * 180 / Math.PI;
    $('hrfArah').innerHTML = `<path class="hrf-garis" d="${jalur(sisa)}" stroke="#1d3557" stroke-width="2.5"/><path transform="translate(${z[0]} ${z[1]}) rotate(${s})" d="M-7 -6L2 0L-7 6Z" fill="#1d3557" stroke="#fff" stroke-width="1"/>`;
    return;
  }
  const frame = t => {
    if (!tl) return;
    mulai = mulai || t;
    const u = Math.min(1, (t - mulai) / lama);
    taruh(awal + Math.round((P.length - 1 - awal) * u));
    if (t - mulai < lama + 500) raf = requestAnimationFrame(frame);
    else { h.style.display = 'none'; raf = 0; tungguDiam(); }
  };
  raf = requestAnimationFrame(frame);
}
function turun(e) {
  if (!tl || tl.selesai || tl.id !== null || (e.pointerType === 'mouse' && e.button)) return;
  e.preventDefault();
  hentiContoh();
  tl.id = e.pointerId; tl.layar = innerWidth + 'x' + innerHeight;
  try { tl.svg.setPointerCapture(e.pointerId); } catch (x) {}
  tl.pos = unit(e);
  tl.j.turun(...tl.pos);
  gambarJejak();
}
function maju(p) {
  const i = tl.j.i, lepas = tl.j.lepas;
  tl.pos = p;
  const beres = tl.j.gerak(...p);
  if (Math.floor(tl.j.i / 7) > Math.floor(i / 7)) nada();
  if (!lepas && tl.j.lepas && ++tl.meleset % 2 === 0) tl.perluContoh = true;
  if (beres) goresanSelesai();
}
function gerak(e) {
  if (!tl || e.pointerId !== tl.id) return;
  e.preventDefault();
  // layar baru saja diputar: titik lama tidak cocok dengan letak baru
  if (tl.layar !== innerWidth + 'x' + innerHeight) { lepas(); return; }
  const semua = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
  for (const q of semua.length ? semua : [e]) { if (!tl || tl.selesai) return; maju(unit(q)); }
  if (tl && !tl.selesai) gambarJejak();
}
function naik(e) {
  if (!tl || e.pointerId !== tl.id) return;
  if (e.type === 'pointerup' && tl.layar === innerWidth + 'x' + innerHeight) maju(unit(e));
  if (!tl || tl.selesai) return;
  lepas();
  if (tl.perluContoh) { tl.perluContoh = false; contoh(); } else tungguDiam();
}
function lepas() {
  const id = tl.id;
  tl.id = null; tl.pos = null; tl.j.angkat();
  try { if (id !== null) tl.svg.releasePointerCapture(id); } catch (x) {}
  gambarJejak();
}
function tombol(e) {
  if (!tl || tl.selesai || !/^(Arrow(Right|Down)|Enter| )$/.test(e.key)) return;
  e.preventDefault();
  hentiContoh();
  const beres = tl.j.dorong(5);
  nada();
  if (beres) goresanSelesai(); else gambarJejak();
}
function goresanSelesai() {
  const P = tl.garis[tl.k];
  tl.svg.querySelector('.hrf-jadi').insertAdjacentHTML('beforeend', `<path class="hrf-garis" d="${jalur(P)}" stroke="${tingkat === 1 ? '#ff9f1c' : '#2e9e4f'}" stroke-width="${tingkat === 1 ? 15 : 8}"/>`);
  tl.k++;
  if (tl.k < tl.garis.length) { playSound('step'); goresanBaru(); return; }
  hurufSelesai();
}
function hurufSelesai() {
  const L = huruf, nama = BENDA[L], t = tingkat;
  tl.selesai = true; tl.id = null;
  hentiContoh(); stopTTS();
  ['hrfIsi', 'hrfKend', 'hrfPanah', 'hrfNomor'].forEach(n => $(n).style.display = 'none');
  if (!selesai[t - 1].has(L)) { selesai[t - 1].add(L); simpan(); }
  const key = 'hrf_' + (t - 1), lama = getStars(key), baru = bintangDari(selesai[t - 1].size);
  if (baru > lama) { setStars(key, baru); updateAllStarBadges(); }
  sesi++;
  playSound('correct');
  tl.svg.classList.add('jadi');
  const h = tl.stage.children[1];
  h.innerHTML = `${gambar(nama)}<div class="hrf-kata"><b>${nama[0]}</b>${nama.slice(1)}</div>${baru > lama ? `<div class="hrf-baru">${'⭐'.repeat(baru)} Bintang baru!</div>` : ''}`;
  h.hidden = false;
  const bar = tl.bar;
  bar.innerHTML = '';
  const ini = tl, mulai = Date.now();
  let terjadwal = false;
  const keKuis = () => { if (terjadwal || tl !== ini) return; terjadwal = true; nanti(kuis, Math.max(500, 2600 - (Date.now() - mulai))); };
  nanti(() => {
    const bicara = ucap(`${eja(L)}. ${UCAP[nama] || nama}.`, false, t === 2 ? keKuis : undefined);
    if (t === 2) { if (bicara) nanti(keKuis, 9000); else keKuis(); }
  }, 650);
  if (t === 1) nanti(barSelesai, 500);
}
function barSelesai() {
  tl.bar.innerHTML = '<button class="hrf-btn" data-a="ulang" aria-label="Ulangi huruf ini">🔄</button><button class="hrf-btn" data-a="peta" aria-label="Kembali ke peta">🗺️</button><button class="hrf-btn utama" data-a="lanjut">Lanjut ➜</button>';
  klik(tl.bar, a => {
    if (a === 'ulang') telusur(huruf);
    else if (a === 'peta') peta();
    else if (sesi % 5 === 0 && dirayakan !== sesi) pesta();
    else lanjut();
  });
  tl.bar.lastElementChild.focus({preventScroll: true});
}
function lanjut() {
  const i = URUT.indexOf(huruf) + 1;
  if (i < URUT.length) telusur(URUT[i]); else peta();
}
// Pertanyaan dengar-pilih ringan
function kuis() {
  const L = huruf, nama = BENDA[L];
  const opsi = shuffle([L, ...shuffle([...URUT].filter(x => x !== L)).slice(0, 2)]);
  const tuli = bisu();
  tl.stage.children[1].hidden = true;
  const box = tl.stage.children[2];
  box.hidden = false;
  box.innerHTML = (tuli || muted ? gambar(nama) : '') +
    `<p class="hrf-tanya">${tuli || muted ? 'Huruf awalnya?' : 'Mana hurufnya?'}<button class="hrf-btn" data-a="dengar" aria-label="Dengarkan lagi">🔊</button></p>
    <div class="hrf-opsi">${opsi.map((x, i) => `<button class="hrf-huruf" data-a="${x}" aria-label="Pilihan ${i + 1}: huruf ${x}">${bentukSvg(x)}</button>`).join('')}</div>`;
  const tanya = `Mana huruf ${eja(L)}?`;
  let salah = 0, beres = false;
  klik(box, (a, b) => {
    if (a === 'dengar') { ucap(tanya, true); return; }
    if (beres) return;
    if (a === L) {
      beres = true; b.classList.add('betul'); b.classList.remove('tunjuk'); playSound('correct');
      ucap(`Betul! ${eja(L)}.`);
      barSelesai();
    } else {
      b.classList.remove('goyang'); void b.offsetWidth; b.classList.add('goyang'); playSound('wrong');
      ucap(`Itu huruf ${eja(a)}. Cari huruf ${eja(L)}.`);
      if (++salah >= 2) box.querySelector(`[data-a="${L}"]`).classList.add('tunjuk');
    }
  });
  tl.bar.innerHTML = '<button class="hrf-btn" data-a="peta">🗺️ Peta</button>';
  klik(tl.bar, peta);
  ucap(tanya);
}
function pesta() {
  dirayakan = sesi;
  const el = tampil('pesta', 'Hebat!', `<div class="hrf-stage"><div class="hrf-tengah hrf-pesta"><svg class="kar" viewBox="0 0 180 304" aria-hidden="true"><use href="#k-zavi"/></svg><h2>Sudah ${sesi} huruf!</h2></div></div>
    <div class="hrf-bar"><button class="hrf-btn" data-a="stop">Sudah dulu</button><button class="hrf-btn utama" data-a="lanjut">Lanjut ➜</button></div>`);
  klik(el, a => a === 'lanjut' ? lanjut() : menu());
  confetti(); playSound('win');
  ucap(`Hebat! Sudah ${sesi} huruf. Mau lanjut, atau istirahat dulu?`);
}

// ── SUSUN KATA ──
function kataMulai() {
  sk = null;
  // kartu dikocok sekali lalu dibagikan berurutan: kata tidak berulang sebelum ke-20 keluar
  if (tumpukan.length < 5) tumpukan = shuffle(KATA);
  kata({daftar: tumpukan.splice(0, 5), k: 0, salah: 0});
}
function kata(ronde) {
  const nama = ronde.daftar[ronde.k], target = nama.toUpperCase();
  const lain = shuffle([...URUT].filter(x => !target.includes(x) && !'QX'.includes(x))).slice(0, target.length < 4 ? 2 : target.length < 5 ? 2 : 1);
  const el = tampil('kata', 'Susun Kata', `<div class="hrf-susun">
    <div class="hrf-soal"><span class="hrf-nomor">${ronde.k + 1} / 5</span>${gambar(nama)}<button class="hrf-btn" data-a="dengar" aria-label="Dengarkan kata">🔊</button></div>
    <div class="hrf-kerja">
      <div class="hrf-slot" aria-label="Kotak huruf">${[...target].map(() => '<span></span>').join('')}</div>
      <div class="hrf-baki">${shuffle([...target, ...lain]).map(x => `<button class="hrf-ubin" data-h="${x}" aria-label="Huruf ${x}">${x}</button>`).join('')}</div>
      <div class="hrf-bar"></div>
    </div></div>`);
  const ask = `Susun kata. ${UCAP[nama] || nama}.`;
  sk = {ronde, nama, target, n: 0, salah: 0, drag: null, diam: 0, ingat: 0, ask, slot: [...el.querySelectorAll('.hrf-slot span')], bar: el.querySelector('.hrf-bar'), el};
  klik(el, () => ucap(ask, true));
  el.querySelectorAll('.hrf-ubin').forEach(b => {
    b.addEventListener('pointerdown', seretMulai);
    b.addEventListener('pointermove', seretGerak);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => b.addEventListener(t, seretAkhir));
    b.addEventListener('click', e => { if (e.detail === 0) taruh(b); }); // keyboard
  });
  nanti(() => ucap(ask), 500);
  tungguKata();
}
// Anak diam: kata diulang dan huruf berikutnya disorot lembut (tidak mengurangi bintang); paling banyak 3 kali
function tungguKata(ulang = 0) {
  if (!sk) return;
  clearTimeout(sk.diam);
  sk.ingat = ulang;
  if (ulang >= 3) return;
  sk.diam = setTimeout(() => {
    if (!sk || sk.n >= sk.target.length) return;
    if (document.hidden || sk.drag) { tungguKata(ulang); return; }
    padamIngat();
    const x = sk.target[sk.n], b = sk.el.querySelector(`.hrf-ubin[data-h="${x}"]:not(.pakai)`);
    if (b) b.classList.add('ingat');
    ucap(sk.ask);
    tungguKata(ulang + 1);
  }, [9000, 14000, 20000][ulang]);
  timers.push(sk.diam);
}
const padamIngat = () => sk.el.querySelectorAll('.ingat').forEach(q => q.classList.remove('ingat'));
function seretMulai(e) {
  if (!sk || sk.drag || (e.pointerType === 'mouse' && e.button)) return;
  e.preventDefault();
  const b = e.currentTarget;
  sk.drag = {b, id: e.pointerId, x: e.clientX, y: e.clientY, jauh: false, maks: 0, asal: b.getBoundingClientRect()};
  tungguKata();
  try { b.setPointerCapture(e.pointerId); } catch (x) {}
}
function seretGerak(e) {
  const d = sk && sk.drag;
  if (!d || e.pointerId !== d.id) return;
  const dx = e.clientX - d.x, dy = e.clientY - d.y;
  d.maks = Math.max(d.maks, Math.hypot(dx, dy));
  if (d.maks > 12) d.jauh = true;
  if (d.jauh) { d.b.classList.add('seret'); d.b.style.transform = `translate(${dx}px,${dy}px)`; }
}
function seretBatal() {
  const d = sk && sk.drag;
  if (!d) return;
  sk.drag = null;
  d.b.classList.remove('seret'); d.b.style.transform = '';
}
function seretAkhir(e) {
  const d = sk && sk.drag;
  if (!d || e.pointerId !== d.id) return;
  seretBatal();
  if (e.type !== 'pointerup') return;
  // ketukan jari anak sering bergeser sedikit
  const geser = Math.hypot(e.clientX - d.x, e.clientY - d.y);
  if (!d.jauh || (geser <= 28 && d.maks <= 48)) { taruh(d.b); return; }
  // kotak terdekat dengan tempat dilepas
  let pilih = -1, jarak = 64;
  sk.slot.forEach((s, i) => {
    const r = s.getBoundingClientRect(), v = Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2);
    if (!s.classList.contains('isi') && v < jarak) { jarak = v; pilih = i; }
  });
  // geseran pendek ke kotak yang salah, padahal hurufnya cocok untuk kotak berikutnya: anggap ketukan
  const h = d.b.dataset.h, awal = sk.slot.findIndex(s => !s.classList.contains('isi'));
  if (pilih >= 0 && d.maks <= 48 && sk.target[pilih] !== h && sk.target[awal] === h) pilih = awal;
  if (pilih >= 0) { taruh(d.b, pilih); return; }
  if (d.maks > 48) return; // diseret jauh lalu dikembalikan: batal
  const r = d.asal, m = 16; // dilepas masih di sekitar ubin asal
  if (e.clientX >= r.left - m && e.clientX <= r.right + m && e.clientY >= r.top - m && e.clientY <= r.bottom + m) taruh(d.b);
}
function taruh(b, i) {
  if (!sk || b.classList.contains('pakai') || sk.n >= sk.target.length) return;
  const kosong = sk.slot.findIndex(s => !s.classList.contains('isi'));
  if (i === undefined) i = kosong;
  const x = b.dataset.h;
  padamIngat(); tungguKata();
  if (sk.target[i] !== x) {
    sk.salah++; sk.ronde.salah++;
    playSound('wrong');
    b.classList.remove('goyang'); void b.offsetWidth; b.classList.add('goyang');
    ucap(`${eja(x)}. Coba yang lain.`);
    if (sk.salah >= 2) bantu();
    return;
  }
  const s = sk.slot[i];
  s.textContent = x; s.className = 'isi';
  b.classList.remove('tunjuk', 'goyang'); b.classList.add('pakai'); b.disabled = true;
  sk.n++; sk.salah = 0;
  sk.el.querySelectorAll('.tunjuk').forEach(q => q.classList.remove('tunjuk'));
  playSound('step');
  if (sk.n < sk.target.length) { ucap(eja(x)); return; }
  kataSelesai();
}
function bantu() {
  const i = sk.slot.findIndex(s => !s.classList.contains('isi')), x = sk.target[i];
  sk.slot[i].textContent = x; sk.slot[i].className = 'bayang';
  const b = sk.el.querySelector(`.hrf-ubin[data-h="${x}"]:not(.pakai)`);
  if (b) b.classList.add('tunjuk');
}
function kataSelesai() {
  const {ronde, nama, target} = sk;
  clearTimeout(sk.diam); padamIngat();
  playSound('correct'); confetti();
  sk.el.querySelectorAll('.hrf-ubin').forEach(b => { b.disabled = true; });
  ucap(`${[...target].map(eja).join(', ')}. ${UCAP[nama] || nama}.`);
  sk.bar.innerHTML = `<button class="hrf-btn utama" data-a="lanjut">${ronde.k < 4 ? 'Lanjut ➜' : 'Selesai ⭐'}</button>`;
  klik(sk.bar, () => {
    if (++ronde.k < ronde.daftar.length) { kata(ronde); return; }
    const stars = ronde.salah === 0 ? 3 : ronde.salah <= 2 ? 2 : 1;
    setStars('hrf_2', stars);
    showGameResult({emoji: '🔤', title: 'Hebat! 5 kata!', msg: ronde.salah ? 'Kamu sudah menyusun semuanya.' : 'Semua tepat sejak pertama!', stars, again: () => showHrf('kata')});
    ucap('Hebat! Lima kata sudah tersusun.');
  });
  sk.bar.firstElementChild.focus({preventScroll: true});
}

try { speechSynthesis.addEventListener('voiceschanged', () => { if (activeScreen() === 'hrfGame') tandaBisu(); }); } catch (e) {}

// Putar layar: jari dilepas, kemajuan disimpan, peta disusun ulang
window.addEventListener('resize', () => {
  if (activeScreen() !== 'hrfGame') return;
  if (tl && !tl.selesai) { if (tl.id !== null) lepas(); hentiContoh(); tungguDiam(); }
  if (sk) seretBatal();
  if (view === 'peta') petaIsi(document.querySelector('.hrf-peta'));
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (tl && !tl.selesai && tl.id !== null) lepas(); if (sk) seretBatal(); } });

const style = document.createElement('style');
style.textContent = CSS_HURUF;
document.head.appendChild(style);

window.HURUF = {
  V: VERSI,
  start(mode) {
    selesai = muat(); sesi = 0; dirayakan = 0;
    ['a', 'b'].forEach((_, i) => { if (selesai[i].size) setStars('hrf_' + i, bintangDari(selesai[i].size)); });
    if (mode === 'kata') kataMulai(); else menu(true);
  },
  back() {
    if (view === 'menu') showHome();
    else if (view === 'telusur' || view === 'pesta') peta();
    else menu();
  },
  stop() { bersih(); },
  // untuk uji otomatis
  letakNomor: L => ({garis: BENTUK[L].map(titik), nomor: letakNomor(BENTUK[L].map(titik))}),
  uji: () => ({view, tingkat, huruf, tl: tl && {k: tl.k, n: tl.garis.length, i: tl.j.i, selesai: tl.selesai, garis: tl.garis, id: tl.id}, sk: sk && {target: sk.target, n: sk.n}})
};
})();

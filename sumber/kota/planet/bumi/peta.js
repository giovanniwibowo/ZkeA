// Peta Bumi digambar di kanvas: laut, benua sederhana, kepulauan Indonesia, es kutub, dan awan.
// Titik = [bujur, lintang]. Bentuknya disederhanakan; yang penting mudah dikenali.
export const INDONESIA = [
  // Sumatra
  [[95.2, 5.6], [98, 4.2], [100.5, 2.2], [103.8, .2], [106.2, -2.6], [105.9, -5.7], [104.4, -5.8], [101.8, -3.8], [99, -.2], [97.2, 2.4], [95.2, 5]],
  // Jawa dan Bali
  [[105.2, -6], [108, -6.2], [111.2, -6.3], [114.6, -7.6], [114.4, -8.9], [110, -8.2], [106.4, -7.5], [105.2, -6.9]],
  [[114.9, -8.1], [115.8, -8.4], [115.1, -9]],
  // Nusa Tenggara
  [[116, -8.2], [119.1, -8.2], [118.4, -9.2], [116.1, -9]], [[119.9, -8.2], [123.1, -8.1], [122, -9.1], [120, -8.9]], [[123.6, -10.4], [126.9, -8.2], [127.2, -8.8], [124.5, -10.6]],
  // Kalimantan
  [[109, 1.5], [109.7, 2], [111.5, 2.4], [113.5, 4], [115.2, 5.2], [117, 7], [119.2, 5.2], [117.8, 3.6], [119, 1], [117.6, -.8], [116.2, -3.8], [114.4, -4.2], [110.4, -3.1], [109, -1]],
  // Sulawesi
  [[118.8, -5.8], [120.5, -5.6], [120.4, -3.2], [121.4, -2.6], [122.4, -5], [123.4, -4.2], [121.8, -1.6], [123.6, -.7], [121, -1], [120.4, .2], [125.2, 1.3], [124.8, 1.9], [120.6, 1.4], [119.4, .1], [118.8, -2.8], [119.6, -3.6]],
  // Maluku
  [[127.3, 2.2], [128.6, 1], [128, -.8], [127.4, .5]], [[128, -3], [130.6, -3], [130.2, -3.7], [128.2, -3.6]],
  // Papua
  [[130.8, -.9], [132.5, -.4], [134.4, -.9], [135, -3.2], [137.8, -1.5], [141, -2.6], [145, -4.3], [148.2, -6.6], [150.8, -10.4], [147, -9.6], [143.4, -8], [141, -9.2], [138.2, -8], [137.8, -5.4], [134.2, -3.9], [132, -2.8]]
];
const DARAT = [
  // Asia
  [[26, 41], [40, 44], [48, 30], [57, 26], [67, 25], [73, 20], [77, 8], [80, 15], [88, 22], [94, 17], [98, 9], [101, 2.4], [104, 1.4], [103, 6], [100, 13], [105, 9], [109, 12], [106, 20], [113, 22], [122, 30], [120, 38], [126, 35], [129, 36], [128, 41], [140, 47], [142, 54], [156, 52], [163, 60], [180, 66], [170, 70], [130, 73], [100, 77], [70, 72], [40, 67], [28, 60], [28, 45]],
  // Arab
  [[34, 30], [48, 30], [59, 23], [52, 16], [43, 13], [35, 27]],
  // Eropa
  [[-9, 37], [-2, 36], [8, 44], [18, 40], [26, 37], [28, 45], [28, 60], [40, 67], [25, 71], [5, 61], [-5, 48], [-9, 43]],
  // Afrika
  [[-17, 15], [-10, 30], [-5, 36], [10, 37], [20, 32], [32, 31], [43, 12], [51, 12], [40, -3], [40, -15], [33, -26], [19, -35], [12, -18], [9, 4], [-8, 4]],
  // Jepang dan Filipina
  [[130, 32], [136, 34], [141, 36], [145, 44], [140, 42], [132, 35]], [[120, 18], [122, 18], [124, 13], [126, 7], [122, 7], [121, 13]],
  // Australia dan Selandia Baru
  [[114, -22], [122, -17], [129, -14], [136, -12], [137, -16], [142, -11], [146, -19], [153, -27], [150, -37], [140, -38], [131, -31], [115, -34]],
  [[173, -35], [178, -38], [172, -44], [167, -46], [172, -40]],
  // Amerika
  [[-168, 66], [-130, 70], [-95, 72], [-60, 60], [-55, 48], [-75, 35], [-81, 25], [-97, 26], [-88, 16], [-78, 8], [-92, 15], [-107, 23], [-125, 40], [-135, 58], [-165, 55]],
  [[-78, 8], [-60, 10], [-35, -6], [-40, -22], [-58, -38], [-68, -55], [-75, -45], [-70, -18], [-81, -5]],
  [[-45, 60], [-20, 70], [-30, 83], [-60, 80]],
  // Antartika
  [[-180, -68], [-90, -72], [0, -70], [90, -66], [180, -68], [180, -90], [-180, -90]]
];
const acak = i => { const v = Math.sin(i * 78.233 + 1.1) * 43758.5453; return v - Math.floor(v); };

export function dalam(poli, x, y) {
  let d = false;
  for (let i = 0, j = poli.length - 1; i < poli.length; j = i++) {
    const [ax, ay] = poli[i], [bx, by] = poli[j];
    if (ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) d = !d;
  }
  return d;
}

// dibuat bertahap supaya pemasangan zona tidak tersendat
export function* gambarPeta(skala = 1) {
  const W = 2048, H = 1024, c = document.createElement('canvas');
  c.width = W * skala; c.height = H * skala;
  const g = c.getContext('2d');
  g.scale(skala, skala);
  const X = v => (v + 180) / 360 * W, Y = v => (90 - v) / 180 * H;
  const jalur = p => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); };
  const laut = g.createLinearGradient(0, 0, 0, H);
  laut.addColorStop(0, '#2b5fb0'); laut.addColorStop(.5, '#1f7fd6'); laut.addColorStop(1, '#2b5fb0');
  g.fillStyle = laut; g.fillRect(0, 0, W, H);
  g.lineJoin = 'round';
  for (const p of DARAT) { jalur(p); g.strokeStyle = '#4fb4e8'; g.lineWidth = 12; g.stroke(); g.fillStyle = '#4f9e55'; g.fill(); }
  yield;
  // gurun dan es
  g.fillStyle = '#d8b56a';
  for (const [x, y, rx, ry] of [[10, 23, 22, 7], [45, 24, 9, 6], [100, 42, 18, 6], [132, -25, 12, 7], [-110, 35, 9, 7]]) { g.beginPath(); g.ellipse(X(x), Y(y), rx / 360 * W, ry / 180 * H, 0, 0, 7); g.fill(); }
  g.fillStyle = '#f2f8ff';
  jalur(DARAT[DARAT.length - 1]); g.fill(); jalur(DARAT[DARAT.length - 2]); g.fill();
  g.fillRect(0, 0, W, Y(80));
  yield;
  // Indonesia: hijau paling cerah dengan garis pantai terang
  for (const p of INDONESIA) { jalur(p); g.strokeStyle = '#bff3ff'; g.lineWidth = 7; g.stroke(); g.fillStyle = '#4ed44a'; g.fill(); g.strokeStyle = '#fff2a6'; g.lineWidth = 1.6; g.stroke(); }
  // pegunungan kecil di pulau-pulau besar
  g.fillStyle = '#2f9d3c';
  for (const [x, y] of [[100, 0], [102.5, -2.5], [108, -7.1], [112, -7.7], [113.5, .8], [115, 1.8], [121, -2], [137, -4], [140, -4.5]]) { g.beginPath(); g.ellipse(X(x), Y(y), 6, 4, -.5, 0, 7); g.fill(); }
  yield;
  // awan: gumpalan lembut, tidak menutupi Indonesia terlalu tebal
  for (let i = 0; i < 90; i++) {
    const x = acak(i) * 360 - 180, y = (acak(i + 100) - .5) * 130, ind = x > 90 && x < 150 && Math.abs(y) < 16;
    for (let k = 0; k < 6; k++) {
      const px = X(x + (k - 3) * 3.2 + acak(i * 7 + k) * 3), py = Y(y + (acak(i * 13 + k) - .5) * 4), r = 10 + acak(i * 17 + k) * 22;
      const a = (ind ? .22 : .5) * (.5 + acak(i + k * 31) * .5), grad = g.createRadialGradient(px, py, 0, px, py, r);
      grad.addColorStop(0, `rgba(255,255,255,${a})`); grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad; g.fillRect(px - r, py - r, r * 2, r * 2);
    }
    if (i % 30 === 29) yield;
  }
  return c;
}

// lampu kota: kota-kota Indonesia, kota dunia, dan titik acak di daratan
export function* titikLampu() {
  const t = [[106.8, -6.2], [107.6, -6.9], [110.4, -7], [112.7, -7.3], [98.7, 3.6], [104.7, -3], [105.3, -5.4], [101.4, .5], [100.4, -.9], [109.3, 0], [114.6, -3.3], [117.1, -.5], [119.4, -5.1], [124.8, 1.5], [115.2, -8.7], [116.1, -8.6], [123.6, -10.2], [128.2, -3.7], [140.7, -2.6], [131.3, -.9],
    [103.8, 1.4], [101.7, 3.1], [100.5, 13.7], [121, 14.6], [139.7, 35.7], [116.4, 39.9], [121.5, 31.2], [113.3, 23.1], [127, 37.5], [77.2, 28.6], [72.9, 19.1], [80.3, 13.1], [151.2, -33.9], [145, -37.8], [115.9, -32], [55.3, 25.3], [31.2, 30], [37.6, 55.8], [2.3, 48.9], [-.1, 51.5], [-74, 40.7], [-118, 34], [-46.6, -23.5], [28, -26], [3.4, 6.5]];
  const semua = DARAT.slice(0, -2).concat(INDONESIA);
  for (let i = 0; t.length < 300 && i < 6000; i++) {
    if (i % 120 === 119) yield;
    const x = acak(i + 500) * 360 - 180, y = acak(i + 7000) * 110 - 50;
    if (semua.some(p => dalam(p, x, y))) t.push([x, y]);
  }
  return t;
}

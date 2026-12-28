// Gerak pesawat: logika murni (tanpa three dan tanpa inti) supaya bisa diuji di Node.
// Arah h: maju = (sin h, cos h). Belok kanan di layar = h berkurang.
export const BATAS = {x0: -96, x1: 84, z0: -90, z1: 46}, PUSAT = {x: -10, z: -22};
export const LANTAI = 15, ATAP = 25, LAJU = 12, BELOK = .9;
const GARIS = -70, AWAL = {x: 56, h: -Math.PI / 2}, LEPAS = 32, SEJAJAR = 76, SENTUH = 32, HENTI = 10;
// titik putar sebelum pendekatan: di timur, di selatan landasan
const PUTAR = {x: 84, z: -44};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const ease = (k, dt) => 1 - Math.exp(-k * dt);
const smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };

export const buat = () => ({fase: 'parkir', x: 30, y: 0, z: -56, h: -Math.PI / 2, v: 0, vy: 0, rate: 0, t: 0,
  diam: 0, dorong: 0, sub: '', gagal: 0, y0: 0, x0: 0});
export function siap(o) { Object.assign(o, buat(), {fase: 'hitung', x: AWAL.x, z: GARIS, h: AWAL.h}); }
export function lari(o) { if (o.fase === 'hitung') { o.fase = 'lari'; o.t = 0; } }
export function darat(o) {
  if (o.fase !== 'naik' && o.fase !== 'terbang') return false;
  o.fase = 'pulang'; o.sub = 'ke'; o.t = 0; o.gagal = 0;
  // sudah di depan landasan dan menghadapnya: langsung mengikuti garis
  if (o.x > 80 && Math.abs(o.z - GARIS) < 8 && Math.abs(wrap(o.h - AWAL.h)) < .5) o.sub = 'garis';
  return true;
}
// sentuhan singkat pada tombol (atau Enter di papan ketik) tetap terasa naik
export const dorong = o => { o.dorong = .7; o.diam = 0; };

const arahKe = (o, x, z) => Math.atan2(x - o.x, z - o.z);
const belokKe = (o, h) => clamp(wrap(h - o.h) * 2, -BELOK, BELOK);
// menuju titik; bila titiknya di dalam lingkaran belok, lurus dulu supaya tidak berputar mengelilinginya
export function belokMenuju(o, t) {
  const d = Math.hypot(t.x - o.x, t.z - o.z), h = arahKe(o, t.x, t.z);
  return d < 24 && Math.abs(wrap(h - o.h)) > 1.3 ? 0 : belokKe(o, h);
}
function keliling(o, c, r) {
  const dx = o.x - c.x, dz = o.z - c.z;
  return belokKe(o, Math.atan2(dx, dz) + Math.PI / 2 * (1 + clamp((Math.hypot(dx, dz) - r) / (r / 2 + 3), -1, 1)));
}
const melingkar = o => keliling(o, PUSAT, 45);
// di dalam 20 unit dari tepi, kendali dicampur dengan belokan ke pusat (penuh di tepi)
function jagaTepi(o, tuju) {
  const d = Math.min(o.x - BATAS.x0, BATAS.x1 - o.x, o.z - BATAS.z0, BATAS.z1 - o.z);
  if (d >= 20) return tuju;
  const k = clamp((20 - d) / 14, 0, 1), h = arahKe(o, PUSAT.x, PUSAT.z), e = wrap(h - o.h);
  // hampir lurus membelakangi pusat: teruskan arah belok yang sedang berjalan
  const s = Math.abs(e) > 2.8 && Math.abs(o.rate) > .1 ? Math.sign(o.rate) : Math.sign(e);
  return tuju + (s * Math.min(BELOK, Math.abs(e) * 2) - tuju) * k;
}
function maju(o, dt) {
  o.h = wrap(o.h + o.rate * dt);
  o.x += Math.sin(o.h) * o.v * dt; o.z += Math.cos(o.h) * o.v * dt;
}

// masuk = {x: stik kiri-kanan -1..1, tahan: tombol ditahan, tuju: {x,z} | null (diantar), bantu: {x,y,z} | null (dibantu bila stik diam)}
// Mengembalikan peristiwa: '' | 'lepas' | 'terbang' | 'kilat' | 'sentuh' | 'parkir'
export function langkah(o, dt, masuk) {
  o.t += dt;
  const stik = Math.abs(masuk.x) > .15 ? clamp(masuk.x * 1.25, -1, 1) : 0;
  o.diam = stik || masuk.tahan ? 0 : o.diam + dt;
  if (o.fase === 'parkir' || o.fase === 'hitung') return '';
  if (o.fase === 'lari') {
    o.v = Math.min(LAJU, o.v + 8 * dt); o.rate = 0; maju(o, dt);
    if (o.x <= LEPAS) { o.fase = 'naik'; o.t = 0; return 'lepas'; }
    return '';
  }
  if (o.fase === 'naik') {
    o.v = LAJU; o.rate = 0; o.vy += (4.5 - o.vy) * ease(3, dt); o.y += o.vy * dt; maju(o, dt);
    if (o.y >= 12) { o.fase = 'terbang'; o.t = 0; o.diam = 0; return 'terbang'; }
    return '';
  }
  if (o.fase === 'terbang') {
    if (!masuk.putar) o.v += (LAJU - o.v) * ease(2, dt);
    o.dorong = Math.max(0, o.dorong - dt);
    const bantu = masuk.bantu;
    let tuju = -stik * BELOK, naik = masuk.tahan || o.dorong > 0;
    // diantar pemandu (misi): stik diabaikan
    const p = masuk.putar;
    // misi sedang bertanya: berputar mengelilingi hewannya, stik dan tombol diabaikan
    if (p) { tuju = keliling(o, p, 12); naik = false; o.v += (9 - o.v) * ease(3, dt); }
    else if (masuk.tuju) tuju = belokMenuju(o, masuk.tuju);
    else if (!stik) {
      if (bantu) tuju = belokMenuju(o, bantu);
      else if (o.diam > 8) tuju = melingkar(o);
    }
    if (bantu && !stik && !naik && o.y < bantu.y - 1) naik = true;
    o.rate += (jagaTepi(o, tuju) - o.rate) * ease(3, dt);
    const vy = o.y < LANTAI - .05 ? 4 : naik ? (o.y < ATAP ? 4 : 0) : o.y > LANTAI + .05 ? -1.5 : 0;
    o.vy += (vy - o.vy) * ease(5, dt);
    o.y += o.vy * dt;
    if (o.y > ATAP) { o.y = ATAP; o.vy = 0; }
    maju(o, dt);
    return '';
  }
  if (o.fase === 'pulang') return pulang(o, dt);
  if (o.fase === 'turun') {
    o.v += (9 - o.v) * ease(1.5, dt);
    o.rate += (belokKe(o, arahKe(o, o.x - 12, GARIS)) - o.rate) * ease(4, dt);
    maju(o, dt);
    const y = o.y0 * (1 - smooth((o.x0 - o.x) / (o.x0 - SENTUH)));
    o.vy = (y - o.y) / dt; o.y = y;
    if (o.x <= SENTUH) { o.fase = 'rem'; o.t = 0; o.y = o.vy = 0; return 'sentuh'; }
    return '';
  }
  if (o.fase === 'rem') {
    o.v = Math.max(1.5, o.v - 2.2 * dt);
    o.rate += (belokKe(o, arahKe(o, o.x - 12, GARIS)) - o.rate) * ease(4, dt);
    maju(o, dt);
    if (o.v <= 1.5 || o.x <= HENTI) { o.fase = 'parkir'; o.v = o.rate = 0; return 'parkir'; }
  }
  return '';
}
function pulang(o, dt) {
  const tinggi = o.y > LANTAI + .1 ? -2.5 : o.y < LANTAI - .1 ? 4 : 0;
  o.vy += (tinggi - o.vy) * ease(5, dt); o.y += o.vy * dt;
  let tuju;
  if (o.sub === 'ke') {
    o.v += (12 - o.v) * ease(2, dt);
    tuju = belokMenuju(o, PUTAR);
    if (Math.hypot(PUTAR.x - o.x, PUTAR.z - o.z) < 12) o.sub = 'garis';
  } else {
    o.v += (11 - o.v) * ease(2, dt);
    // kejar titik di garis landasan, di depan pesawat
    tuju = belokKe(o, Math.atan2(-14, GARIS - o.z));
    const lurus = Math.abs(o.z - GARIS) < 1.5 && Math.abs(wrap(o.h - AWAL.h)) < .2;
    if (lurus && o.x <= SEJAJAR && o.x >= 62) { o.fase = 'turun'; o.t = 0; o.x0 = o.x; o.y0 = o.y; return ''; }
    if (o.x < 62) { o.sub = 'ke'; o.gagal++; }
  }
  // masih jauh dari titik putar: jangan melewati tepi peta
  if (o.sub === 'ke' && Math.hypot(o.x - PUTAR.x, o.z - PUTAR.z) > 30) tuju = jagaTepi(o, tuju);
  o.rate += (tuju - o.rate) * ease(4, dt);
  maju(o, dt);
  // pendaratan selalu tercapai: dipindah ke garis pendekatan di balik kilat
  if (o.gagal >= 2 || o.t > 45) {
    Object.assign(o, {x: SEJAJAR, z: GARIS, h: AWAL.h, rate: 0, v: 11, x0: SEJAJAR, y0: o.y, fase: 'turun', t: 0});
    return 'kilat';
  }
  return '';
}

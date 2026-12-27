// ── lajur kiri sebagai lintasan tertutup, untuk panah penuntun yang mengikuti jalan ──
const B = 11, JARI = 7.45, LURUS = 2 * B, BUSUR = JARI * Math.PI / 2, SISI = LURUS + BUSUR;
export const KELILING = 4 * SISI;
const PUTAR = [[1, 0], [0, 1], [-1, 0], [0, -1]];
export function titikLajur(u, o) {
  u = ((u % KELILING) + KELILING) % KELILING;
  const k = Math.floor(u / SISI) % 4, t = u - k * SISI, [c, s] = PUTAR[k];
  let x, z;
  if (t <= LURUS) { x = t - B; z = -(B + JARI); }
  else { const a = (t - LURUS) / JARI - Math.PI / 2; x = B + Math.cos(a) * JARI; z = -B + Math.sin(a) * JARI; }
  o.x = x * c - z * s; o.z = x * s + z * c;
  return o;
}
export function jarakLintas(x, z) {
  // putar balik ke sisi atas (z negatif), lalu hitung jarak sepanjang lintasan
  let k = 0;
  if (Math.abs(x) > Math.abs(z)) k = x > 0 ? 1 : 3; else k = z > 0 ? 2 : 0;
  const [c, s] = PUTAR[k], lx = x * c + z * s, lz = -x * s + z * c;
  if (lx <= B) return k * SISI + Math.max(0, lx + B);
  return k * SISI + LURUS + Math.max(0, Math.min(BUSUR, (Math.atan2(lz + B, lx - B) + Math.PI / 2) * JARI));
}
// titik berikutnya untuk mengantar kendaraan ke t: ikuti lajur kiri searah, mundur sedikit bila terlewat
const dekatLajur = {x: 0, z: 0};
export function antarLajur(x, z, t, o) {
  titikLajur(jarakLintas(t.x, t.z), dekatLajur);
  if (Math.hypot(dekatLajur.x - t.x, dekatLajur.z - t.z) > 5) return t;
  const u = jarakLintas(x, z);
  titikLajur(u, o);
  // masih di luar jalan: ke lajur terdekat dulu
  if (Math.hypot(o.x - x, o.z - z) > 3.5) return o;
  let d = jarakLintas(t.x, t.z) - u;
  if (d < -8) d += KELILING; else if (d > KELILING - 8) d -= KELILING;
  return Math.abs(d) < 5 ? t : titikLajur(u + Math.sign(d) * 4, o);
}

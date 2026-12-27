// Data baru di kunci sendiri. Isi localStorage dianggap tidak tepercaya; bintang tetap lewat hooks.bintang.
const KUNCI = 'zkea_kota', VERSI_DATA = 1;
const angka = v => Number.isInteger(v) && v >= 0 && v <= 9999;
let data, mentah, bolehTulis;

function petaAngka(o) {
  const out = {};
  if (o && typeof o === 'object' && !Array.isArray(o)) for (const k of Object.keys(o)) if (angka(o[k]) && k !== '__proto__') out[k] = o[k];
  return out;
}
export function muatSimpanan() {
  mentah = {}; bolehTulis = true;
  try {
    const o = JSON.parse(localStorage.getItem(KUNCI));
    if (o && typeof o === 'object' && !Array.isArray(o)) mentah = o;
  } catch (e) {}
  // data dari versi lebih baru dibaca seperlunya, tidak pernah ditimpa
  if (typeof mentah.v === 'number' && mentah.v > VERSI_DATA) bolehTulis = false;
  data = {stiker: Array.isArray(mentah.stiker) ? mentah.stiker.filter((v, i, a) => angka(v) && v < 4 && a.indexOf(v) === i) : [],
    misi: petaAngka(mentah.misi), bulan: petaAngka(mentah.bulan), jelajah: petaAngka(mentah.jelajah)};
  return data;
}
export const simpanan = () => data || muatSimpanan();
export function tulisSimpanan() {
  if (!bolehTulis) return;
  try { localStorage.setItem(KUNCI, JSON.stringify({...mentah, v: VERSI_DATA, stiker: data.stiker, misi: data.misi, bulan: data.bulan, jelajah: data.jelajah})); } catch (e) {}
}
export function catatMisi(id, stiker) {
  const d = simpanan();
  d.misi[id] = Math.min(9999, (d.misi[id] || 0) + 1);
  if (stiker >= 0 && stiker < 4 && !d.stiker.includes(stiker)) d.stiker.push(stiker);
  tulisSimpanan();
}

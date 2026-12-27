// Kualitas adaptif: turun bila satu jendela 60 frame lambat, naik pelan-pelan, tidak bolak-balik
export const TINGKAT = [
  {dpr: 1.75, partikel: 170, hias: 1}, {dpr: 1.25, partikel: 170, hias: 2},
  {dpr: 1, partikel: 110, hias: 2}, {dpr: .8, partikel: 70, hias: 3}];
export const mutu = {tingkat: 0, fps: 60, sum: 0, n: 0, cepat: 0, sejak: 0, larang: -1, naik: false, buang: false};
export function mulaiMutu() { Object.assign(mutu, {tingkat: 0, fps: 60, sum: 0, n: 0, cepat: 0, sejak: 0, larang: -1, naik: false, buang: false}); }
// setelah jeda, rotasi, atau pindah zona jendela pertama tidak dihitung
export function buangJendela() { mutu.sum = mutu.n = 0; mutu.buang = true; }
// ms = lama satu frame; true bila tingkat berubah
export function ukur(ms) {
  mutu.sum += ms; mutu.sejak += ms;
  if (++mutu.n < 60) return false;
  const avg = mutu.sum / mutu.n; mutu.sum = mutu.n = 0;
  if (mutu.buang) { mutu.buang = false; return false; }
  mutu.fps = Math.round(1000 / avg);
  if (avg > 24) {
    mutu.cepat = 0;
    if (mutu.tingkat >= TINGKAT.length - 1) return false;
    // tingkat hasil naik ternyata terlalu berat: dilarang sampai mulai berikutnya
    if (mutu.naik) mutu.larang = mutu.tingkat;
    mutu.tingkat++; mutu.sejak = 0; mutu.naik = false; return true;
  }
  mutu.cepat = avg < 17.5 ? mutu.cepat + 1 : 0;
  if (mutu.cepat >= 8 && mutu.sejak >= 20000 && mutu.tingkat > 0 && mutu.tingkat - 1 !== mutu.larang) {
    mutu.tingkat--; mutu.sejak = 0; mutu.cepat = 0; mutu.naik = true; return true;
  }
  return false;
}

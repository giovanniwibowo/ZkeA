// Misi "Cari hewan dari udara": 3 ronde terbang ke hewan lalu sebut namanya. Memakai mesin misi umum.
import {wrap,P} from 'kota-inti';
import {HEWAN, PENANDA_HEWAN } from './tata.js';

const gambar = d => `<svg class="kota-hewan" viewBox="0 0 64 64" aria-hidden="true">${d}</svg>`;
const mata = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#2b2238"/><circle cx="${64 - x}" cy="${y}" r="3.5" fill="#2b2238"/>`;
export const HEWAN_INFO = {
  sapi: {nama: 'sapi', ciri: 'Mooo! Cari hewan yang bunyinya mooo.', bunyi: 'Sapi, mooo!',
    svg: gambar('<path d="M14 18L6 8l2 16ZM50 18l8-10-2 16Z" fill="#c9a27a"/><ellipse cx="32" cy="32" rx="22" ry="24" fill="#fff"/><path d="M12 22q10-4 12 8t-14 8ZM44 9q10 6 10 16-12 0-10-16Z" fill="#39415a"/><ellipse cx="32" cy="46" rx="17" ry="12" fill="#ff9bb0"/><circle cx="26" cy="46" r="2.5" fill="#8a2f3a"/><circle cx="38" cy="46" r="2.5" fill="#8a2f3a"/>' + mata(24, 28))},
  ayam: {nama: 'ayam', ciri: 'Kukuruyuk! Cari hewan yang berkokok.', bunyi: 'Ayam, kukuruyuk!',
    svg: gambar('<path d="M22 14q0-12 8-8 2-8 8-2 8-2 6 10Z" fill="#ff4b55"/><circle cx="32" cy="34" r="22" fill="#fff" stroke="#d9c9a0" stroke-width="3"/><path d="M24 36h16l-8 12Z" fill="#ffb400"/><path d="M28 47q4 12 8 0Z" fill="#ff4b55"/>' + mata(23, 28))},
  domba: {nama: 'domba', ciri: 'Mbeee! Cari hewan berbulu tebal.', bunyi: 'Domba, mbeee!',
    svg: gambar('<g fill="#fff" stroke="#c9d3e6" stroke-width="2"><circle cx="16" cy="24" r="11"/><circle cx="48" cy="24" r="11"/><circle cx="24" cy="14" r="11"/><circle cx="40" cy="14" r="11"/><circle cx="14" cy="40" r="10"/><circle cx="50" cy="40" r="10"/></g><ellipse cx="32" cy="36" rx="17" ry="21" fill="#f2cfae"/><path d="M27 46q5 5 10 0" stroke="#8a2f3a" stroke-width="3" fill="none"/>' + mata(25, 33))},
  kuda: {nama: 'kuda', ciri: 'Hiii! Cari hewan yang larinya kencang.', bunyi: 'Kuda, hiii!',
    svg: gambar('<path d="M17 16L14 2l13 10ZM47 16l3-14-13 10Z" fill="#a86b3c"/><path d="M16 20q16-16 32 0l-6 34q-10 10-20 0Z" fill="#c98549"/><path d="M26 8h12l-3 22h-6Z" fill="#5a3520"/><ellipse cx="32" cy="50" rx="11" ry="9" fill="#f2cfae"/><circle cx="28" cy="50" r="2" fill="#5a3520"/><circle cx="36" cy="50" r="2" fill="#5a3520"/>' + mata(23, 30))},
  kepiting: {nama: 'kepiting', ciri: 'Klik klik! Cari hewan bercapit di pantai.', bunyi: 'Kepiting, klik klik!',
    svg: gambar('<g stroke="#e8364f" stroke-width="5" fill="none" stroke-linecap="round"><path d="M16 44L4 52M20 50l-8 10M48 44l12 8M44 50l8 10M18 34l-8-12M46 34l8-12"/></g><circle cx="9" cy="14" r="9" fill="#ff5a4f"/><circle cx="55" cy="14" r="9" fill="#ff5a4f"/><path d="M9 14L2 6h14ZM55 14l-7-8h14Z" fill="#fff"/><ellipse cx="32" cy="40" rx="21" ry="15" fill="#ff5a4f"/><path d="M26 45q6 5 12 0" stroke="#8a2f3a" stroke-width="3" fill="none"/>' + mata(25, 37))},
  penyu: {nama: 'penyu', ciri: 'Cari hewan yang punya tempurung di punggung.', bunyi: 'Penyu, pelan-pelan!',
    svg: gambar('<g fill="#7ed957"><circle cx="32" cy="13" r="11"/><ellipse cx="10" cy="30" rx="9" ry="6"/><ellipse cx="54" cy="30" rx="9" ry="6"/><ellipse cx="13" cy="54" rx="8" ry="6"/><ellipse cx="51" cy="54" rx="8" ry="6"/></g><ellipse cx="32" cy="42" rx="21" ry="20" fill="#2e9e57"/><path d="M32 28l11 7v13l-11 8-11-8V35Z" fill="#57cf74" stroke="#1f7a40" stroke-width="2"/>' + mata(27, 11))}
};
const DARAT = ['sapi', 'ayam', 'domba', 'kuda'], AIR = ['kepiting', 'penyu'];
const kocok = (acak, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = acak(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

// kiri atau kanan dari arah terbang sekarang (yaw = arah pesawat)
export function arah(x, z) {
  const d = wrap(Math.atan2(x - P.x, z - P.z) - P.yaw);
  return Math.abs(d) < .35 ? 'Lurus terus.' : d > 0 ? 'Belok kiri.' : 'Belok kanan.';
}

function cari(i, id, amati) {
  const [x, z] = HEWAN[id], h = HEWAN_INFO[id];
  return {ronde: i + 1, jenis: 'pergi', x, z, r: 9, rem: false, tunjuk: {x, z, y: 7},
    say: h.ciri, text: '🔎 Cari hewan!', bantu: [], sabar: 18,
    saatMulai() { amati(null); },
    // petunjuk menyebut kiri atau kanan sesuai arah saat ini
    langkah() {
      const a = arah(x, z);
      this.bantu[0] = a + ' Ikuti panah.'; this.bantu[1] = a + ' Hewannya di dekat panah.'; this.bantu[2] = 'Ayo terus. ' + a;
    }};
}
function sebut(i, id, opsi, amati) {
  const h = HEWAN_INFO[id];
  return {ronde: i + 1, jenis: 'pilih', benar: id, sabar: 20,
    // hewannya diperlihatkan dari dekat sejak ditanya
    saatMulai() { amati(id); }, say: 'Ketemu! Hewan apa itu?', text: 'Hewan apa?',
    opsi: opsi.map(o => ({n: o, svg: HEWAN_INFO[o].svg, label: HEWAN_INFO[o].nama})),
    bantu: [h.ciri, 'Cari gambar ' + h.nama + '.', 'Yang ini, ' + h.nama + '!'],
    puji: {say: 'Betul! ' + h.bunyi, text: '👍 ' + h.nama + '!'}, sesudah: 1.8};
}

// sudahTerbang(): pesawat sudah mengudara; selesai(): catat rekor
export const buatMisiHewan = ({sudahTerbang, selesai, amati}) => ({
  id: 'hewan', ikon: 'hewan', udara: true, kendaraan: null,
  penanda: {...PENANDA_HEWAN, bentuk(b) {
    b.ball('#ffcb2e', 0, -.05, 0, .42, 1); b.box('#ff4b55', 0, -.12, .05, 1.7, .12, .45, .05); b.box('#ff4b55', 0, .05, -.45, .7, .1, .25, .04);
    b.ball('#ffffff', -.16, .28, .3, .13, 0); b.ball('#ffffff', .16, .28, .3, .13, 0);
  }},
  ajakan: {say: 'Mau mencari hewan dari udara? Tekan tombol besar!', text: 'Cari hewan!'},
  selesai: {say: 'Hebat! Semua hewan ketemu. Kamu pilot yang jeli!', text: '🐮 Ketemu semua!'},
  rekor: selesai,
  bereskan() { amati(null); },
  siapkan(acak) {
    const darat = kocok(acak, DARAT), pilih = kocok(acak, [darat[0], darat[1], AIR[acak(AIR.length)]]);
    const semua = DARAT.concat(AIR);
    const langkah = [{ronde: 1, jenis: 'tunggu', diam: false, say: 'Ayo cari hewan dari udara!', text: '✈️ Cari hewan!',
      sampai: sudahTerbang}];
    pilih.forEach((id, i) => {
      const lain = kocok(acak, semua.filter(o => o !== id)).slice(0, 2);
      langkah.push(cari(i, id, amati), sebut(i, id, kocok(acak, [id, ...lain]), amati));
    });
    return langkah;
  }
});

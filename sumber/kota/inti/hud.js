// Satu-satunya modul yang menulis DOM permainan
import {R,S} from './keadaan.js';
import {ICONS,STIKER} from '../icons.js';
import {M} from './misi.js';
import {simpanan} from './simpan.js';

export const keyboardOnly = () => window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
export function cari(stage) {
  const q = id => stage.querySelector(id);
  R.ui = {stage, view: q('#kotaView'), stars: q('#kotaStars'), say: q('#kotaSay'), sayText: q('#kotaSayText'), wajah: q('#kotaSay use'), joy: q('#kotaJoy'), knob: q('#kotaJoy i'),
    finger: q('#kotaFinger'), act: q('#kotaAct'), skip: q('#kotaSkip'), horn: q('#kotaHorn'), fade: q('#kotaFade'), big: q('#kotaBig'),
    stiker: q('#kotaStiker'), darat: q('#kotaDarat'), keluar: q('#kotaKeluar'), ronde: q('#kotaRonde'), pilih: q('#kotaPilih'), lampu: q('#kotaLampu')};
  lama = {misi: '', stiker: ''};
}
export function balon(short) { const u = R.ui; u.sayText.textContent = short; u.say.classList.remove('pop'); void u.say.offsetWidth; u.say.classList.add('pop'); }
export function bintang(html, label) { R.ui.stars.innerHTML = html; R.ui.stars.setAttribute('aria-label', label); }
export const LABEL = {jump: 'Lompat', enter: 'Naik mobil', exit: 'Turun dari mobil', launch: 'Masuk roket', rocket: 'Roket terbang', misi: 'Main misi', honk: 'Klakson', semprot: 'Semprot air, tahan', angkat: 'Angkat', terbang: 'Naik pesawat', naik: 'Tahan untuk naik'};
let lama = {misi: '', stiker: ''};
// tempat stiker pesawat: 0 belum ada, 1 pesawat sudah terpasang, 2 sudah pernah diraih
const stikerPesawat = () => { const d = simpanan().jelajah; return d.terbang || d.cincin || d.hewan ? 2 : R.modus ? 1 : 0; };
export function setIcon() {
  // tempat stiker pesawat muncul begitu pesawat terpasang, dan menyala begitu diraih
  if (R.zona.id === 'kota' && stikerPesawat() !== lama.pesawat) stiker(simpanan().stiker);
  const u = R.ui, skip = !(S.mode === 'rocket' && S.rk.canSkip);
  if (u.skip.hidden !== skip) u.skip.hidden = skip;
  const k = S.mode === 'rocket' ? 'rocket' : S.action, ikon = k === 'misi' ? M.ajak.ikon : k === 'tahan' ? M.st.ikon || 'semprot' : k;
  const kunci = k === 'misi' ? 'misi-' + ikon : ikon;
  if (u.act.dataset.k === kunci) return;
  u.act.dataset.k = kunci;
  u.act.innerHTML = k === 'misi' ? ICONS[ikon] + '<i class="kota-main" aria-hidden="true">' + ICONS.main + '</i>' : ICONS[ikon];
  u.act.setAttribute('aria-label', k === 'misi' ? 'Main misi' : LABEL[ikon] || LABEL.jump);
}

// 4 tempat stiker; baru = indeks yang baru didapat
export function stiker(daftar, baru) {
  const p = stikerPesawat(), kunci = daftar.join() + ':' + baru + ':' + p;
  if (lama.stiker === kunci) return;
  const pesawatBaru = p === 2 && lama.pesawat === 1;
  lama.stiker = kunci; lama.pesawat = p;
  R.ui.stiker.innerHTML = STIKER.map((n, i) => `<span class="${daftar.includes(i) ? 'ada' : ''}${i === baru ? ' baru' : ''}">${daftar.includes(i) ? ICONS[n] : ''}</span>`).join('') +
    (p ? `<span class="${p === 2 ? 'ada' : ''}${pesawatBaru ? ' baru' : ''}">${p === 2 ? ICONS.terbang : ''}</span>` : '');
  R.ui.stiker.setAttribute('aria-label', `${daftar.length + (p === 2)} dari ${p ? 5 : 4} stiker`);
}
// tempat stiker milik zona lain; stiker kota digambar ulang saat kembali
export function stikerZona(html, label) { lama.stiker = ''; R.ui.stiker.innerHTML = html; R.ui.stiker.setAttribute('aria-label', label); }
// tombol "Selesai dulu" dan titik ronde
export function misi(m) {
  const kunci = m ? m.ronde + '/' + m.dari : '';
  if (lama.misi === kunci) return;
  lama.misi = kunci;
  R.ui.stage.classList.toggle('misi', !!m);
  R.ui.keluar.hidden = !m; R.ui.ronde.hidden = !m;
  if (!m) return;
  R.ui.ronde.innerHTML = Array.from({length: m.dari}, (_, i) => `<i class="${i < m.ronde ? 'isi' : ''}"></i>`).join('');
  R.ui.ronde.setAttribute('aria-label', `Ronde ${m.ronde} dari ${m.dari}`);
}
// titik seperti dadu di atas angka
const TITIK = [[], [[2, 2]], [[1, 1], [3, 3]], [[1, 1], [2, 2], [3, 3]], [[1, 1], [3, 1], [1, 3], [3, 3]], [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]]];
const dadu = n => '<svg viewBox="0 0 40 40" aria-hidden="true">' + (TITIK[n] || []).map(([x, y]) => `<circle cx="${x * 10}" cy="${y * 10}" r="4.6" fill="#2457c5"/>`).join('') + '</svg>';
export function pilih(opsi, fn, kelas) {
  const box = R.ui.pilih;
  box.className = kelas || '';
  box.textContent = ''; box.hidden = !opsi;
  R.ui.stage.classList.toggle('memilih', !!opsi);
  if (!opsi) return;
  opsi.forEach((o, i) => {
    const b = document.createElement('button'), angka = !o.ikon && !o.svg && typeof o.n === 'number';
    b.type = 'button'; b.className = 'kota-balon';
    b.innerHTML = o.svg ? o.svg : o.ikon ? ICONS[o.ikon] : angka ? dadu(o.n) + '<b></b>' : '<b></b>';
    const t = b.querySelector('b'); if (t) t.textContent = angka ? o.n : o.label || '';
    b.setAttribute('aria-label', o.label || String(o.n));
    if (o.warna) b.style.borderColor = o.warna;
    b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); R.hooks.audio(); fn(i); });
    b.addEventListener('click', e => { if (!e.detail) fn(i); });
    box.appendChild(b);
  });
}
// gambar lampu besar di layar, menyala sama dengan lampu di jalan ('' = sembunyi)
export function lampu(nyala) {
  const el = R.ui.lampu;
  if (!el || el.dataset.nyala === nyala) return;
  el.dataset.nyala = nyala; el.hidden = !nyala;
  R.ui.stage.classList.toggle('berlampu', !!nyala);
  if (nyala) el.setAttribute('aria-label', 'Lampu ' + nyala);
}
export function goyang(i) { const b = R.ui.pilih.children[i]; if (b) { b.classList.remove('goyang'); void b.offsetWidth; b.classList.add('goyang'); } }
export function sorot(i) { const b = R.ui.pilih.children[i]; if (b) b.classList.add('sorot'); }
export function flash() { const f = R.ui.fade; f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
export function big(t) { const b = R.ui.big; b.textContent = t; b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); }

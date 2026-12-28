// Suara: nada, mesin kendaraan, dan antrean ucapan
import {R,S} from './keadaan.js';

let sayId = 0;
export let engine = null;
export function tone(f, dur, type = 'sine', vol = .15, to = 0, delay = 0) {
  if (!R.hooks || R.hooks.muted()) return;
  const a = R.hooks.audio(); if (!a) return;
  const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + .02);
}
export function engineSet(level, speed) {
  if (!engine) {
    if (!level || R.hooks.muted()) return;
    const a = R.hooks.audio(); if (!a) return;
    const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain();
    o.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 320; g.gain.value = 0;
    o.connect(f); f.connect(g); g.connect(a.destination); o.start();
    engine = {o, g, a};
  }
  engine.g.gain.setTargetAtTime(R.hooks.muted() ? 0 : level, engine.a.currentTime, .08);
  engine.o.frequency.setTargetAtTime(55 + speed * 7, engine.a.currentTime, .1);
}
export function engineOff() { if (engine) { try { engine.g.gain.value = 0; engine.o.stop(); engine.o.disconnect(); engine.g.disconnect(); } catch (e) {} engine = null; } }

// Satu suara pada satu waktu. pri: 1 = celetukan/hitungan, 2 = petunjuk, 3 = peristiwa (roket, Byur).
// Ucapan yang lebih penting memotong; petunjuk setara atau kurang penting antre (hanya satu).
// Pemandu: wajah di balon dan nama yang disebut = karakter yang sedang bicara
export const NAMA = {zavi: 'Zavi', arci: 'Arci', badu: 'Badu', moko: 'Moko'};
export const pemandu = () => R.zona && R.zona.pemandu ? R.zona.pemandu : S.mode === 'pesawat' || (S.mode !== 'rocket' && R.zona && R.zona.id === 'bulan') ? 'arci' : S.dalamMisi ? 'badu' : 'zavi';
export function wajah(siapa) { const w = R.ui.wajah; if (w) w.setAttribute('href', '#kw-' + siapa); }
export function say(text, short, pri = 2, done, siapa = pemandu()) {
  if (S.sayT > 0 && (pri < S.sayPri || (pri === S.sayPri && pri === 2))) {
    if (!S.queue || pri >= S.queue.pri) S.queue = {text, short, pri, done, siapa};
    return;
  }
  utter(text, short, pri, done, siapa);
}
export function utter(text, short, pri, done, siapa = pemandu()) {
  const id = ++sayId;
  // perkenalan sekali per permainan, tidak pernah di tengah petunjuk misi
  if (short && !S.dalamMisi && !S.kenal[siapa]) {
    S.kenal[siapa] = true;
    const n = NAMA[siapa];
    if (!text.includes('aku ' + n)) { text = 'Halo, aku ' + n + '! ' + text.replace(/^Halo[!,] /, ''); short = 'Aku ' + n + '! ' + short; }
  }
  wajah(siapa);
  S.sayT = R.hooks.muted() ? 1 : Math.min(7, .7 + text.length * .07); S.sayPri = pri;
  // tombol ulang di balon mengulang panduan terakhir, juga yang tanpa tulisan baru
  if (pri >= 2) { S.hintSay = text; S.hintSiapa = siapa; }
  if (short) { S.hint = short; S.hintSay = text; S.hintSiapa = siapa; R.ui.sayText.textContent = short; R.ui.say.classList.remove('pop'); void R.ui.say.offsetWidth; R.ui.say.classList.add('pop'); }
  R.hooks.say(text, false, () => { if (id !== sayId) return; S.sayT = Math.min(S.sayT, .25); if (done) done(); });
}
export const chatter = (text, short, siapa) => { if (S.sayT <= 0) say(text, short, 1, undefined, siapa); };

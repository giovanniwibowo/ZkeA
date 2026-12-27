// Joystick mengambang dan papan ketik
import {R,S,input} from './keadaan.js';
import {act,honk} from './gerak.js';
import {pilihKe,tekan} from './misi.js';
import {pilihTujuan} from './roket.js';

export let offs = [];
export function lepasSemua() { for (const off of offs) off(); offs = []; }
export function moveJoy(cx, cy) {
  const JARI = 52;
  let dx = cx - input.ax, dy = cy - input.ay, d = Math.hypot(dx, dy);
  // pangkal ikut bergeser bila jari melewati tepi
  if (d > JARI) { input.ax += dx / d * (d - JARI); input.ay += dy / d * (d - JARI); dx *= JARI / d; dy *= JARI / d; d = JARI; }
  const m = d < 9 ? 0 : Math.min(1, (d - 9) / (JARI - 17));
  input.jx = d ? dx / d * m : 0; input.jy = d ? dy / d * m : 0;
  R.ui.joy.style.transform = `translate(${input.ax}px,${input.ay}px)`;
  R.ui.knob.style.transform = `translate(${dx}px,${dy}px)`;
}
export function releaseJoy() {
  if (input.joyId !== null && R.el) { try { R.el.releasePointerCapture(input.joyId); } catch (e) {} }
  input.joyId = null; input.jx = input.jy = 0;
  if (R.ui.joy) R.ui.joy.hidden = true;
}
export function releaseAll() { releaseJoy(); input.keys.clear(); tekan(false); }
export function down(e) {
  if (!R.running || R.paused) return;
  const el = R.el, hooks = R.hooks;
  if (e.target.closest('button')) return;
  e.preventDefault();
  hooks.audio();
  if (input.joyId !== null) return;
  const box = el.getBoundingClientRect();
  input.joyId = e.pointerId; input.ax = e.clientX - box.left; input.ay = e.clientY - box.top; input.ox = box.left; input.oy = box.top;
  R.ui.joy.hidden = false; S.idle = 0;
  try { el.setPointerCapture(e.pointerId); } catch (err) {}
  moveJoy(input.ax, input.ay);
}
export function move(e) { if (e.pointerId === input.joyId) moveJoy(e.clientX - input.ox, e.clientY - input.oy); }
export function up(e) { if (e.pointerId === input.joyId) releaseJoy(); }
// tombol besar ditekan; di pesawat, tombol yang tetap ditahan berarti naik
export function tekanAct() { act(); if (R.running && !R.paused && S.mode === 'pesawat') tekan(true); }
export const KEY = {ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r', KeyW: 'u', KeyS: 'd', KeyA: 'l', KeyD: 'r'};
export function keydown(e) {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.code === 'Escape') { e.preventDefault(); if (!e.repeat) R.hooks.togglePause(); return; }
  if (R.paused) return;
  const k = KEY[e.code];
  if (k) { e.preventDefault(); input.keys.add(k); }
  else if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) tekanAct(); }
  else if (e.code === 'KeyM') { if (!e.repeat) R.ui.darat.dispatchEvent(new MouseEvent('click')); }
  else if (e.code === 'KeyH') { if (!e.repeat) honk(); }
  else if (/^Digit[1-3]$|^Numpad[1-3]$/.test(e.code)) { if (!e.repeat) { const i = +e.code.slice(-1) - 1; if (S.mode === 'rocket') pilihTujuan(i); else pilihKe(i); } }
}
export function keyup(e) { const k = KEY[e.code]; if (k) input.keys.delete(k); if (e.code === 'Space') { tekan(false); if (!R.paused) e.preventDefault(); } }
export function on(t, type, fn, opt) { t.addEventListener(type, fn, opt); offs.push(() => t.removeEventListener(type, fn, opt)); }

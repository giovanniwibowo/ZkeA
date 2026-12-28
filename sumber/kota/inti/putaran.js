// Renderer, mulai/berhenti/jeda, simulasi langkah tetap, dan gambar
import {WebGLRenderer,Scene,PerspectiveCamera,HemisphereLight,DirectionalLight,Fog,Color,MeshLambertMaterial,CanvasTexture} from 'three';
import {makeKid,makeRocket,makeBlobs,makeParticles,makeArrows,makeGhost} from '../actors.js';
import {R,S,P,cam,input,reset} from './keadaan.js';
import {engineOff,say,utter,wajah} from './suara.js';
import {cari,setIcon,keyboardOnly,balon} from './hud.js';
import {act,currentAction,honk,readInput,stepKendaraan,stepWalk} from './gerak.js';
import {enterCity,lepasAngkasa,skipRocket,skyMix,stepRocket} from './roket.js';
import {stepCamera} from './kamera.js';
import {guide,pose,reaksi} from './dunia.js';
import {down,keydown,keyup,lepasSemua,move,on,releaseAll,releaseJoy,tekanAct,up} from './masukan.js';
import {kameraAwal,lepas,pasang,SLOT,terapkanLangit} from './zona.js';
import {M,batal,langkahMisi,mulaiSesiMisi,tekan} from './misi.js';
import {TINGKAT,mutu,mulaiMutu,buangJendela,ukur} from './mutu.js';
import {muatSimpanan} from './simpan.js';
import {stiker,misi as hudMisi,pilih as hudPilih} from './hud.js';
import {buatSumber} from './sumber.js';
import {softTexture} from './util.js';

let raf = 0, lastT = 0, ro = null;
export function step(dt) {
  S.t += dt; S.actLock -= dt; S.sayT -= dt; S.play += dt;
  if (S.hello && S.t > 1.2) { if (S.hello.boleh() && (S.mode === 'walk' || R.zona.pemandu)) say(S.hello.say, S.hello.text, 1); S.hello = null; }
  if (S.queue && S.sayT <= 0) { const q = S.queue; S.queue = null; utter(q.text, q.short, q.pri, q.done, q.siapa); }
  readInput();
  let mag = Math.min(1, Math.hypot(input.x, input.y));
  const rel = mag ? Math.atan2(input.x, -input.y) : 0;
  if (mag) { S.idle = 0; S.demo = 0; if (!S.moved) { S.moved = true; S.tapUntil = S.t + 8; } }
  if (S.mode === 'rocket') { stepRocket(dt); if (S.mode === 'rocket') S.action = 'launch'; }
  else if (S.mode === 'pesawat') {
    // M.tahan: tombol besar sedang ditahan (naik)
    R.modus.langkah(dt, mag, rel, M.tahan);
    // baru mendarat di langkah ini: kembali memakai kamera darat
    const udara = S.mode === 'pesawat';
    if (udara) langkahMisi(dt, mag);
    S.action = currentAction();
    if (udara) R.modus.kamera(dt, S.cut); else stepCamera(dt, 0, 0, true);
    S.cut = false;
  }
  else {
    // kendaraan atau anak ditahan di tempat saat misi memintanya
    const g = M.diam || M.antar ? 0 : mag;
    S.diantar = M.antar;
    if (S.mode === 'car') stepKendaraan(S.kend, dt, g, rel); else stepWalk(dt, g, rel);
    langkahMisi(dt, mag);
    S.action = currentAction();
    stepCamera(dt, g, rel, S.cut); S.cut = false;
  }
  setIcon();
  bingkai(dt);
  R.zona.langkah(dt);
  reaksi();
  pose(dt);
  if (S.mode === 'pesawat') R.modus.pose(dt);
  guide(dt);
  R.parts.step(dt);
  R.zona.langit.kubah.position.copy(R.camera.position);
  // istirahat ditunda sampai langkah misi yang aktif selesai
  if (S.play > S.nextBreak && S.mode !== 'rocket' && !(M.fase === 'main' && M.st)) { S.nextBreak += 600; R.hooks.rest(); }
}
export function advance(dt) { while (dt > 1e-4 && !R.paused) { const d = Math.min(1 / 60, dt); step(d); dt -= d; } }

// ── gambar ──
export const perf = {dpr: 1, frame: 0, hias: 0, geser: 0};
// selama memilih, pemandangan digeser turun (hanya proyeksi) supaya balon tidak menutupi yang dihitung
function geserPandang() {
  const {camera, ui} = R, w = ui.view.clientWidth, h = ui.view.clientHeight;
  if (perf.geser && w && h) camera.setViewOffset(w, h, 0, -perf.geser * h, w, h);
  else if (camera.view) camera.clearViewOffset();
}
function bingkai(dt) {
  const tuju = M.fase === 'main' && M.st && M.st.jenis === 'pilih' ? (R.camera.aspect > 1.4 ? .2 : .13) : 0;
  if (perf.geser === tuju) return;
  perf.geser += (tuju - perf.geser) * (R.reduced ? 1 : 1 - Math.exp(-7 * dt));
  if (Math.abs(tuju - perf.geser) < .002) perf.geser = tuju;
  geserPandang();
}
// hiasan (awan, ombak) cukup sekali per gambar, lebih jarang pada kualitas rendah
export function render() { if (R.zona) R.zona.gambar(perf.hias); perf.hias = 0; R.renderer.render(R.scene, R.camera); }
function terapkanMutu() {
  const t = TINGKAT[mutu.tingkat];
  perf.dpr = Math.min(window.devicePixelRatio || 1, t.dpr);
  R.parts.batas(t.partikel);
  resize();
}
export function ukurFrame(ms) { if (ukur(ms)) terapkanMutu(); }
function frame(now) {
  raf = requestAnimationFrame(frame);
  const ms = now - lastT; lastT = now;
  if (ms > 0 && ms < 250) ukurFrame(ms);
  const dt = Math.min(.05, Math.max(0, ms / 1000));
  advance(dt);
  perf.hias += dt;
  if (++perf.frame % TINGKAT[mutu.tingkat].hias === 0) { R.zona.gambar(perf.hias); perf.hias = 0; }
  R.renderer.render(R.scene, R.camera);
}
function resize() {
  const {renderer, el, camera, ui} = R;
  if (!renderer || !el) return;
  const w = ui.view.clientWidth, h = ui.view.clientHeight;
  if (!w || !h) return;
  renderer.setPixelRatio(perf.dpr);
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.fov = w / h < .8 ? 66 : w / h < 1.25 ? 58 : 50;
  camera.updateProjectionMatrix();
  geserPandang();
  if (R.running && R.paused) render();
}

// konteks hilang: lepas semuanya supaya tidak ada acuan ke renderer lama
function bongkar() {
  lepasAngkasa(); lepas();
  const inti = buatSumber();
  for (const o of [R.kid.g, R.rocket.g, R.blobs.mesh, R.parts.mesh, R.arrows.ground, R.arrows.down, R.ghost]) inti.pohon(o);
  inti.lepas(); R.lambert.dispose(); R.lembut.dispose();
  R.built = false;
}
// Aset inti: tetap hidup selama permainan, termasuk saat pindah zona
function build() {
  const scene = R.scene = new Scene(); scene.background = new Color('#cdefff'); scene.fog = new Fog(new Color('#cdefff'), 60, 170);
  R.camera = new PerspectiveCamera(55, 1, .5, 420);
  const sun = new DirectionalLight('#fff2d8', 1.9); sun.position.set(-.5, 1, .45);
  scene.add(new HemisphereLight('#eaf7ff', '#97a494', 1.7), sun);
  R.lambert = new MeshLambertMaterial({vertexColors: true});
  R.lembut = softTexture(CanvasTexture);
  R.lambert.userData.inti = R.lembut.userData.inti = true;
  R.kid = makeKid(R.lambert); R.rocket = makeRocket(R.lambert);
  R.blobs = makeBlobs(R.lembut, SLOT); R.parts = makeParticles(); R.arrows = makeArrows(); R.ghost = makeGhost();
  scene.add(R.kid.g, R.rocket.g, R.blobs.mesh, R.parts.mesh, R.arrows.ground, R.arrows.down, R.ghost);
  R.built = true;
}

export function start(stage, h) {
  stop();
  R.hooks = h; R.el = stage; R.reduced = !!h.reduced;
  cari(stage);
  if (R.lost && R.renderer) { if (R.built) bongkar(); R.renderer.domElement.remove(); try { R.renderer.dispose(); } catch (e) {} R.renderer = null; R.lost = false; }
  if (!R.renderer) {
    R.renderer = new WebGLRenderer({antialias: true, powerPreference: 'high-performance'});
    R.renderer.domElement.setAttribute('aria-hidden', 'true');
    R.renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); R.lost = true; if (R.running) { stop(); R.hooks.lost(); } });
  }
  if (!R.built) build();
  // halaman induk boleh mulai langsung di zona lain (planet); kota lama dilepas, tidak dibangun dulu
  const awal = h.zona || 'kota';
  if (R.zona && R.zona.id !== awal) lepas();
  if (!R.zona) pasang(awal);
  const ui = R.ui;
  muatSimpanan(); mulaiMutu(); mulaiSesiMisi();
  reset();
  R.zona.sesi();
  terapkanLangit();
  if (awal === 'kota') stiker(muatSimpanan().stiker);
  hudMisi(null); hudPilih(null); stage.classList.remove('misi', 'memilih'); ui.keluar.hidden = ui.ronde.hidden = ui.pilih.hidden = true;
  lepasAngkasa();
  R.kid.g.visible = true; R.rocket.g.position.set(R.zona.landasan.x, 0, R.zona.landasan.z); R.rocket.flame.visible = false; enterCity(); skyMix(0); R.parts.clear(); R.ghost.visible = false;
  ui.view.appendChild(R.renderer.domElement);
  ui.act.dataset.k = ''; ui.finger.dataset.k = ''; ui.horn.hidden = true; ui.joy.hidden = true; ui.skip.hidden = true; ui.darat.hidden = true;
  stage.classList.remove('flying'); ui.big.textContent = ''; ui.big.classList.remove('go'); ui.fade.classList.remove('go');
  perf.dpr = Math.min(window.devicePixelRatio || 1, 1.75); perf.hias = 0; perf.geser = 0; R.camera.clearViewOffset(); R.parts.batas(TINGKAT[0].partikel);
  R.running = true; R.paused = false;
  resize();
  const el = stage;
  on(el, 'pointerdown', down); on(el, 'pointermove', move); on(el, 'pointerup', up); on(el, 'pointercancel', up); on(el, 'lostpointercapture', up);
  on(el, 'contextmenu', e => e.preventDefault());
  // tombol bereaksi saat disentuh; klik tanpa penunjuk = keyboard
  on(ui.act, 'pointerdown', e => { e.preventDefault(); h.audio(); try { ui.act.setPointerCapture(e.pointerId); } catch (err) {} tekanAct(); }); on(ui.act, 'click', e => { if (!e.detail) act(); });
  // tombol yang ditahan wajib dilepas lewat jalur apa pun
  const lepasTahan = () => tekan(false);
  on(ui.act, 'pointerup', lepasTahan); on(ui.act, 'pointercancel', lepasTahan); on(ui.act, 'lostpointercapture', lepasTahan);
  const selesaiDulu = () => { if (R.running && !R.paused) batal(); };
  on(ui.keluar, 'pointerdown', e => { e.preventDefault(); h.audio(); selesaiDulu(); }); on(ui.keluar, 'click', e => { if (!e.detail) selesaiDulu(); });
  const skip = () => { if (R.running && !R.paused && S.mode === 'rocket' && S.rk.canSkip) skipRocket(); };
  on(ui.skip, 'pointerdown', e => { e.preventDefault(); skip(); }); on(ui.skip, 'click', e => { if (!e.detail) skip(); });
  // Mendarat: misi di udara diakhiri dulu, lalu pesawat pulang sendiri
  const mendarat = () => { if (!R.running || R.paused || S.mode !== 'pesawat') return; if (M.fase !== 'sepi') batal(); R.modus.darat(); };
  on(ui.darat, 'pointerdown', e => { e.preventDefault(); h.audio(); mendarat(); }); on(ui.darat, 'click', e => { if (!e.detail) mendarat(); });
  on(ui.horn, 'pointerdown', e => { e.preventDefault(); honk(); }); on(ui.horn, 'click', e => { if (!e.detail) honk(); });
  on(ui.say, 'click', () => { S.idle = 0; if (S.hintSay) { wajah(S.hintSiapa); h.say(S.hintSay, true); } });
  on(document, 'keydown', keydown); on(document, 'keyup', keyup);
  on(window, 'blur', releaseAll);
  const tenang = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  if (tenang && tenang.addEventListener) on(tenang, 'change', () => { R.reduced = !!h.reduced; });
  on(window, 'orientationchange', releaseJoy);
  on(window, 'resize', () => { releaseJoy(); buangJendela(); resize(); });
  on(document, 'visibilitychange', () => { if (document.hidden) h.hidden(); });
  if (window.ResizeObserver) { ro = new ResizeObserver(() => resize()); ro.observe(ui.view); }
  setIcon();
  kameraAwal(); pose(0); R.zona.langkah(0); reaksi(); guide(0); R.zona.langit.kubah.position.copy(R.camera.position);
  // sapaan ditunda agar nama permainan dari ubin beranda tidak terpotong
  const hello = R.zona.halo();
  S.hello = hello; S.hintSay = hello.say; S.hintSiapa = R.zona.pemandu || 'zavi'; wajah(S.hintSiapa); S.kenal = {}; ui.sayText.textContent = hello.text;
  stage.classList.add('ready');
  render();
  lastT = performance.now();
  raf = requestAnimationFrame(frame);
}
export function stop() {
  cancelAnimationFrame(raf); raf = 0; R.running = false; R.paused = false;
  if (R.modus) R.modus.batal();
  if (R.zona) { batal(true); if (R.zona.id !== 'kota') lepas(); }
  lepasSemua();
  if (ro) { ro.disconnect(); ro = null; }
  if (R.el) R.el.classList.remove('ready');
  if (R.ui.joy) releaseAll();
  engineOff();
}
export function pause(b) {
  b = !!b;
  if (!R.running || b === R.paused) return;
  R.paused = b; releaseAll();
  if (b) { cancelAnimationFrame(raf); raf = 0; engineOff(); render(); }
  else { S.idle = 0; buangJendela(); lastT = performance.now(); raf = requestAnimationFrame(frame); }
}

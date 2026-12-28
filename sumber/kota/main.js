// Titik masuk kota.js: rakit inti, daftarkan zona kota, pasang window.KOTA
import {kota} from './kota/zona.js';
import {daftarkan,daftarkanPaket,muat,pindah,sumber} from './inti/zona.js';
import {petakDekat} from './inti/petak.js';
import {keadaanMisi} from './inti/misi.js';
import {mutu} from './inti/mutu.js';
import {simpanan} from './inti/simpan.js';
import * as T from './bersama.js';
import * as inti from './inti/api.js';
import {R,S,P,C,cam} from './inti/keadaan.js';
import {groundAt} from './inti/tabrak.js';
import {clearFrac,stepCamera} from './inti/kamera.js';
import {advance,pause,perf,render,start,stop,ukurFrame} from './inti/putaran.js';

daftarkan(kota);
const r2 = v => Math.round(v * 1000) / 1000;
window.KOTA = {
  versi: VERSI, start, stop, pause,
  // untuk bundel zona lain: daftar, muat, pindah, dan bagian yang dipakai bersama
  daftar: daftarkan, daftarPaket: daftarkanPaket, muat, pindah, T, inti,
  // untuk tes: majukan simulasi tanpa menunggu rAF
  tick(dt) { if (R.running && !R.paused) advance(dt); },
  get state() {
    if (!S.mode) return {ready: false};
    const i = R.renderer ? R.renderer.info.render : {}, pad = R.zona ? R.zona.landasan : {x: 0, z: 0};
    return {ready: R.running, paused: R.paused, mode: S.mode, player: {x: r2(P.x), y: r2(P.y), z: r2(P.z), vx: r2(P.vx), vz: r2(P.vz), grounded: P.grounded},
      car: {x: r2(C.x), z: r2(C.z), heading: r2(C.heading), speed: r2(C.speed)}, rocketPad: {x: pad.x, z: pad.z},
      stars: S.stars.map(s => ({x: s.x, y: s.y, z: s.z, got: s.got})), got: S.got, goal: S.goal, launched: S.launched, drove: S.drove, action: S.action,
      phase: S.rk ? S.rk.phase : '', cam: {x: r2(R.camera.position.x), y: r2(R.camera.position.y), z: r2(R.camera.position.z), yaw: r2(cam.yaw)},
      info: {calls: i.calls, triangles: i.triangles, dpr: perf.dpr, fps: mutu.fps},
      petak: petakDekat(), jelajah: R.zona && R.zona.petak ? R.zona.petak.fase : '', pesawat: R.modus && R.modus.status ? R.modus.status() : null,
      zone: R.zona ? R.zona.id : '', mission: keadaanMisi(), quality: mutu.tingkat, stiker: simpanan().stiker.slice(),
      memory: R.renderer ? {geometries: R.renderer.info.memory.geometries, textures: R.renderer.info.memory.textures, programs: R.renderer.info.programs ? R.renderer.info.programs.length : 0} : null};
  },
  dev: {
    get solids() { return R.zona.padat; }, render,
    frame(ms) { ukurFrame(ms); },
    // tes: rakit paket jelajah sekarang juga (skripnya sudah dimuat), tanpa memajukan simulasi
    jelajah() { return R.zona.petak.sekarang(); },
    // tes anggaran: pandangan dari titik mana pun, dengan pengaturan udara
    udara(x, y, z, yaw, tunduk = .5) {
      R.zona.terbang(true, true);
      const c = R.camera; c.position.set(x, y, z); c.lookAt(x + Math.sin(yaw) * Math.cos(tunduk) * 10, y - Math.sin(tunduk) * 10, z + Math.cos(yaw) * Math.cos(tunduk) * 10);
      R.zona.langit.kubah.position.copy(c.position); render();
      const i = R.renderer.info.render, o = [i.calls, i.triangles]; R.zona.terbang(false, true); return o;
    },
    sumber: () => sumber.jumlah, get misi() { return R.zona.misi.map(m => m.id); },
    penanda(id) { const d = R.zona.misi.find(m => m.id === id); return d && {x: d.penanda.x, z: d.penanda.z}; },
    warp(x, z, yaw) { P.x = x; P.z = z; P.y = groundAt(x, z, 0); P.vx = P.vz = P.vy = 0; if (yaw !== undefined) { cam.yaw = yaw; P.yaw = yaw; } stepCamera(0, 0, 0, true); advance(1 / 60); render(); },
    car(x, z, heading) { C.x = x; C.z = z; C.heading = heading; C.speed = 0; if (S.mode === 'car') { P.x = x; P.z = z; } advance(1 / 60); },
    get internals() { return {S, P, C, cam, camera: R.camera, renderer: R.renderer, clear: () => clearFrac(cam.tx, cam.ty, cam.tz, R.camera.position.x, R.camera.position.y, R.camera.position.z)}; }
  }
};

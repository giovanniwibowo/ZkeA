// Pose anak dan kendaraan, sapaan, dan panah petunjuk (berlaku di zona apa pun)
import {R,P,S,input} from './keadaan.js';
import {clamp} from './util.js';
import {say,chatter} from './suara.js';
import {groundAt} from './tabrak.js';
import {M,tujuanMisi} from './misi.js';

export function reaksi() {
  const z = R.zona, sights = z.sapaan;
  if (S.dalamMisi || S.mode === 'pesawat') return;
  const ajak = S.action === 'misi';
  if (ajak) {
    // ajakan memotong sapaan "Itu ...!" (prioritas lebih rendah), tidak menunggunya selesai
    if (S.ajakan !== M.ajak.id) { S.ajakan = M.ajak.id; say(M.ajak.ajakan.say, M.ajak.ajakan.text, 2, undefined, M.ajak.udara ? 'arci' : z.id === 'kota' ? 'badu' : undefined); }
  } else if (!M.ajak) S.ajakan = '';
  if (!ajak) for (let i = 0; i < sights.length; i++) {
    const s = sights[i], d = Math.hypot(P.x - s.x, P.z - s.z);
    if (d < s.r && !S.saw[i] && S.sayT <= 0) { S.saw[i] = true; chatter(s.say, s.text); }
    else if (d > s.r + 3) S.saw[i] = false;
  }
  const PAD = z.landasan;
  if (S.mode === 'walk') {
    const a = S.action;
    if (a === 'enter' && !S.nearCarTold && S.sayT <= 0) { S.nearCarTold = true; say('Tekan tombol besar untuk naik mobil.', '🚗 Naik!'); }
    if (a === 'launch' && S.nearPadTold !== 'walk' && S.sayT <= 0) { S.nearPadTold = 'walk'; say('Tekan tombol besar untuk masuk roket!', '🚀 Masuk!'); }
  } else if (S.mode === 'car' && Math.hypot(S.kend.st.x - PAD.x, S.kend.st.z - PAD.z) < 7 && S.nearPadTold !== 'car' && S.sayT <= 0 && !S.launched) {
    S.nearPadTold = 'car'; say('Sudah sampai roket. Turun dulu, yuk!', '🚀 Turun dulu!');
  }
}

export function pose(dt) {
  const inCar = S.mode === 'car', terbang = S.mode === 'pesawat', speed = inCar || terbang ? 0 : Math.hypot(P.vx, P.vz), k = R.kid;
  R.rocket.pilot.visible = S.mode === 'rocket';
  S.walk += speed * dt * 1.75;
  S.squash *= Math.exp(-9 * dt);
  S.wave = Math.max(0, S.wave - dt);
  k.body.scale.set(1 + S.squash * .5, 1 - S.squash, 1 + S.squash * .5);
  let swing = 0, aR = 0, bob = 0;
  if (inCar) { k.lL.visible = k.lR.visible = false; k.aL.rotation.x = k.aR.rotation.x = -1; }
  else {
    k.lL.visible = k.lR.visible = true;
    if (!P.grounded) { swing = .5; k.aL.rotation.x = k.aR.rotation.x = -.3; }
    else {
      swing = Math.sin(S.walk) * Math.min(1, speed / 4) * .85;
      bob = Math.abs(Math.cos(S.walk)) * Math.min(1, speed / 4) * .1 + Math.sin(S.t * 2.2) * .012;
      k.aL.rotation.x = -swing; k.aR.rotation.x = swing;
      if (S.wave > 0 && speed < .4) { aR = 2.5 + Math.sin(S.t * 11) * .35; k.aR.rotation.x = 0; }
    }
  }
  // lengan: nilai positif = terangkat ke samping luar
  const waving = S.wave > 0 && speed < .4 && P.grounded && !inCar;
  k.aL.rotation.z = P.grounded || inCar ? -.08 : -2.1; k.aR.rotation.z = waving ? aR : P.grounded || inCar ? .08 : 2.1;
  k.lL.rotation.x = !P.grounded && !inCar ? -.5 : swing; k.lR.rotation.x = !P.grounded && !inCar ? .35 : -swing;
  k.body.position.y = bob;
  for (let i = 0; i < R.zona.kendaraan.length; i++) {
    const v = R.zona.kendaraan[i], C = v.st, m = v.mesh, aktif = inCar && S.kend === v;
    m.g.position.set(C.x, R.zona.tanah(C.x, C.z), C.z); m.g.rotation.y = C.heading;
    m.body.rotation.set(C.pitch, 0, C.roll);
    m.body.position.y = aktif ? Math.sin(S.t * 28) * .006 : 0;
    m.setWheels(C.spin, C.steer);
    R.blobs.set(v.slot, C.x, m.g.position.y + .08, C.z, v.par.bayang[0], v.par.bayang[1], C.heading);
  }
  if (inCar) {
    const C = S.kend.st, m = S.kend.mesh;
    // duduk: [maju, tinggi, ke kanan]
    const [maju, tinggi, kanan] = S.kend.par.duduk, fx = Math.sin(C.heading), fz = Math.cos(C.heading);
    k.g.position.set(C.x + fx * maju - fz * kanan, m.g.position.y + tinggi + m.body.position.y, C.z + fz * maju + fx * kanan); k.g.rotation.set(0, C.heading, C.roll); k.g.scale.setScalar(.95);
  } else { k.g.position.set(P.x, P.y, P.z); k.g.rotation.set(0, P.yaw, 0); k.g.scale.setScalar(1.08); }
  const gy = inCar || terbang || S.mode === 'rocket' ? 0 : groundAt(P.x, P.z, P.y);
  if (inCar || terbang || S.mode === 'rocket') R.blobs.set(0, 0, -5, 0, 0);
  else R.blobs.set(0, P.x, gy + .08, P.z, 1.5 * clamp(1 - (P.y - gy) * .2, .4, 1));
}

const sasaran = {x: 0, y: 0, z: 0, tampil: false};
export function guide(dt) {
  const terbang = S.mode === 'pesawat';
  const arrows = R.arrows, o = S.dalamMisi ? tujuanMisi(sasaran) : R.zona.tujuan();
  // di udara panahnya milik pesawat
  const d = Math.hypot(o.x - P.x, o.z - P.z), a = Math.atan2(o.x - P.x, o.z - P.z), r = S.mode === 'car' ? 4 : 2.3;
  arrows.ground.visible = o.tampil && d > r + 1.6;
  const push = r + Math.sin(S.t * 5) * .22;
  arrows.ground.position.set(P.x + Math.sin(a) * push, (S.mode === 'car' ? 0 : P.y) + .3, P.z + Math.cos(a) * push);
  arrows.ground.rotation.y = a;
  arrows.down.visible = o.tampil && d > 1.4;
  arrows.down.position.set(o.x, o.y + Math.sin(S.t * 4) * .25, o.z); arrows.down.rotation.y = S.t * 1.8;
  // penanda yang berada di antara kamera dan pemain dikecilkan agar tidak menutupi
  arrows.down.scale.setScalar(clamp((R.camera.position.distanceTo(arrows.down.position) - 4) / 9, .45, 1));

  if (terbang) R.modus.panah(S.dalamMisi ? o : null);

  // penanda misi melayang; disembunyikan selama misi
  for (let i = 0; i < R.zona.penanda.length; i++) {
    const q = R.zona.penanda[i].g;
    q.visible = !S.dalamMisi && S.mode !== 'rocket' && !terbang;
    q.position.y = 3.4 + Math.sin(S.t * 2.6 + i) * .18; q.rotation.y = S.t * .9;
    q.scale.setScalar(clamp((R.camera.position.distanceTo(q.position) - 3) / 10, .5, 1));
  }
  // diam: ulang petunjuk dan peragakan (selama misi diurus mesin misi)
  if (S.mode !== 'rocket' && !terbang && !S.dalamMisi) {
    S.idle += dt;
    if (S.idle > 12) { S.idle = 0; const h = R.zona.petunjuk(); say(h.say, h.text); S.demo = 4.5; }
  }
  if (S.demo > 0) S.demo -= dt;
  // tidak memperagakan joystick saat kendaraan sengaja ditahan misi (mis. sedang memilih)
  const mode = S.mode === 'rocket' || (terbang && !R.modus.manual()) || input.joyId !== null || (S.dalamMisi && M.diam) ? '' : (!S.moved || S.demo > 0) ? 'joy' : (!S.tapped && S.t < S.tapUntil) ? 'tap' : '';
  if (R.ui.finger.dataset.k !== mode) R.ui.finger.dataset.k = mode;
}

// Pesawat: naik di bandara, lepas landas dan mendarat otomatis, terbang satu jempol + satu tombol,
// cincin awan, dan misi hewan. Dipasang oleh paket jelajah sesudah kawasan siap.
import {R,S,P,cam,input,pasangModus,tambahMisi,tambahSapaan,groundAt,say,utter,tone,engineSet,engineOff,flash,big,bintang,pulangkan,
  keyboardOnly,simpanan,tulisSimpanan,clamp,ease,WORDS,PI} from 'kota-inti';
import {Vector3} from 'three';
import {APRON} from '../tata.js';
import * as G from './gerak.js';
import {kamera,k as kam} from './kamera.js';
import {buatPesawat,KURSI,HIDUNG} from './model.js';
import {buatCincin,TITIK} from './cincin.js';
import {buatAmati} from './amati.js';
import {buatMisiHewan,arah} from '../misi-hewan.js';

// turun di samping badan, di belakang sayap
const DEKAT = 4, TURUN = {x: APRON.x + 1.8, z: APRON.z + 2.5}, TAWAR = 60, KEMUDI = 3;
// tapak pesawat (koordinat pesawat: x ke samping, z ke depan): badan dan sayap
const TAPAK = [[-1, 1, -3.3, 2.9], [-4.3, 4.3, -.45, 1.35]];
const AJAKAN = ['Mau mendarat? Tekan tombol bergambar pesawat turun.', 'Masih mau terbang? Boleh. Tombol pesawat untuk turun.'];
const o = G.buat();
let amati, kemudi = 0, baruTurun = false, keAjakan = 0;
let alat, model, cincin, slot, ui, terpasang = false;
let miring = 0, angguk = 0, putar = 0, diajak = false, dingatkan = false, antre = [], hitung = 0, mulaiHitung = false;
let tawar = 0, sejakCincin = 0, petunjukNaik = 0, tuju = null, tujuSisa = 0;
const duduk = new Vector3(), arahTuju = {x: 0, y: 0, z: 0};

const udara = () => S.mode === 'pesawat';
const sunyi = () => S.sayT <= 0 && !S.queue;
const tombol = () => R.el && R.el.querySelector('#kotaDarat');

// ucapan yang tidak boleh memotong atau menggeser ucapan lain
function nanti(teks, pendek = '') { antre.push([teks, pendek]); }
function ucapAntre() { if (antre.length && sunyi()) { const [t, p] = antre.shift(); say(t, p, 2); } }

// rekor kota_6 = berapa dari tiga hal yang sudah pernah dicapai
function catat(kolom) {
  const d = simpanan().jelajah;
  d[kolom] = Math.min(9999, (d[kolom] || 0) + 1);
  tulisSimpanan();
  R.hooks.bintang('kota_6', ['terbang', 'cincin', 'hewan'].filter(n => d[n] > 0).length);
}

function taruhParkir() { Object.assign(o, G.buat(), {x: APRON.x, z: APRON.z, h: APRON.h}); miring = angguk = 0; }

// jarak titik ke tapak pesawat; hasil = titik terdekat yang berjarak r dari tapak (null = sudah cukup jauh)
function tapak(px, pz, r) {
  const s = Math.sin(o.h), c = Math.cos(o.h), dx = px - o.x, dz = pz - o.z;
  let x = dx * c - dz * s, z = dx * s + dz * c, kena = false;
  for (let n = 0; n < 2; n++) for (const [x0, x1, z0, z1] of TAPAK) {
    const cx = clamp(x, x0, x1), cz = clamp(z, z0, z1), ex = x - cx, ez = z - cz, d = Math.hypot(ex, ez);
    if (d >= r - 1e-6) continue;
    kena = true;
    if (d > 1e-4) { x = cx + ex / d * r; z = cz + ez / d * r; continue; }
    const m = Math.min(x - x0, x1 - x, z - z0, z1 - z);
    if (m === x - x0) x = x0 - r; else if (m === x1 - x) x = x1 + r; else if (m === z - z0) z = z0 - r; else z = z1 + r;
  }
  return kena ? {x: o.x + x * c + z * s, z: o.z - x * s + z * c} : null;
}

// mobil yang diparkir di landasan dipinggirkan supaya pesawat tidak menembusnya
function pinggirkanMobil() {
  for (const v of R.zona.kendaraan) if (v.bebas && v.st.x > 0 && v.st.x < 66 && v.st.z < -46 && (Math.abs(v.st.z + 70) < 7 || Math.hypot(v.st.x - APRON.x, v.st.z - APRON.z) < 6))
    Object.assign(v.st, {x: 16, z: -52, heading: 0, speed: 0});
}

function mulaiTerbang() {
  G.siap(o);
  S.mode = 'pesawat'; S.kend = null; S.actLock = .6; S.cut = true; S.idle = 0; S.left = null; S.wave = 0;
  P.vx = P.vy = P.vz = 0; R.ghost.visible = false; R.ui.horn.hidden = true;
  pinggirkanMobil();
  cincin.ulang(); kemudi = 0; keAjakan = 0; antre = []; hitung = 4; mulaiHitung = false; tawar = 0; sejakCincin = 0; petunjukNaik = 0; tujuSisa = 0;
  flash();
  R.zona.terbang(true);
  R.el.classList.add('udara');
  posisi();
  if (!S.dalamMisi) { S.queue = null; S.sayT = 0; say('Siap terbang! Pegangan, ya.', '✈️ Siap!', 3); }
}

// selesai terbang (mendarat) atau dibatalkan: anak keluar di samping pesawat
function keluar(kilat) {
  lihatHewan(null);
  taruhParkir();
  // tombol terbang baru aktif lagi sesudah anak melangkah, dan tidak ada sapaan ajakan beruntun
  baruTurun = true;
  R.zona.sapaan.forEach((q, i) => { if (q.milik === 'pesawat') S.saw[i] = true; });
  S.mode = 'walk'; S.kend = null; S.actLock = 1; S.cut = true; S.idle = 0; S.action = 'jump';
  Object.assign(P, {x: TURUN.x, y: 0, z: TURUN.z, vx: 0, vy: 0, vz: 0, yaw: PI, grounded: true});
  S.safeX = P.x; S.safeZ = P.z; cam.yaw = PI; cam.rate = 0; cam.pitch = .42;
  cincin.mesh.visible = false; antre = []; diajak = true; tuju = null; tujuSisa = 0;
  R.zona.terbang(false, true);
  R.el.classList.remove('udara');
  engineOff();
  tampilTombol(false);
  if (kilat) flash();
}

function tampilTombol(ada) {
  const t = tombol();
  if (!t) return;
  if (t.hidden === ada) t.hidden = !ada;
  if (!ada) t.classList.remove('sorot');
}

function peristiwa(e) {
  if (e === 'lepas') { tone(300, .9, 'triangle', .1, 800); }
  else if (e === 'terbang') {
    if (!S.dalamMisi) {
      const kb = keyboardOnly();
      nanti(kb ? 'Kita terbang! Panah kiri atau kanan untuk belok.' : 'Kita terbang! Geser kiri atau kanan untuk belok.', '✈️ Belok!');
      nanti(kb ? 'Tahan spasi untuk naik. Lepas untuk turun.' : 'Tahan tombol besar untuk naik. Lepas untuk turun.', '⬆️ Tahan!');
      nanti('Ayo lewati lima cincin awan!', '⭕ Cincin awan!');
    }
  } else if (e === 'kilat') { flash(); }
  else if (e === 'sentuh') {
    tone(160, .25, 'sine', .18, 80);
    for (let i = 0; i < 14; i++) R.parts.emit('#ffffff', o.x + Math.cos(i) * 1.6, .3, o.z + Math.sin(i) * 1.6, Math.cos(i) * 3, 1.2, Math.sin(i) * 3, .26, .7, 3);
  } else if (e === 'parkir') {
    keluar(true);
    catat('terbang');
    R.hooks.sound('win');
    S.queue = null;
    say('Mendarat dengan mulus! Hebat, pilot cilik!', '🛬 Mendarat!', 3, undefined, 'arci');
  }
}

function lihatHewan(id) {
  if (!amati || amati.id === id) return;
  amati.pakai(id);
  // tombol naik tidak berguna saat bertanya: disembunyikan supaya hewannya tidak tertutup
  R.el.classList.toggle('amati', !!id);
  flash(); S.cut = true;
}

// ajakan mendarat bergantian kalimat, supaya tidak terdengar dua kali sama berturut-turut
const ajakan = () => AJAKAN[keAjakan++ % AJAKAN.length];

// hitung mundur menunggu ucapan selesai, lalu satu angka per detik
function langkahHitung(dt) {
  if (!mulaiHitung) { if (!(sunyi() || o.t > 6)) return; mulaiHitung = true; o.t = 0; }
  const n = 3 - Math.floor(o.t);
  if (n >= 1 && n < hitung) { hitung = n; big(String(n)); utter(WORDS[n - 1] + '!', '', 3); tone(520, .2, 'square', .08); }
  if (o.t >= 3) { G.lari(o); utter('Lepas landas!', '🛫 Terbang!', 3); tone(660, .3, 'square', .08, 990); }
}

function langkahCincin(dt) {
  const tampil = !S.dalamMisi && (o.fase === 'naik' || o.fase === 'terbang');
  sejakCincin += tampil ? dt : 0;
  arahTuju.x = o.x; arahTuju.y = o.y; arahTuju.z = o.z;
  if (cincin.langkah(o, S.t, dt, tampil)) {
    sejakCincin = 0; petunjukNaik = 0;
    const n = cincin.jumlah;
    big(String(n)); tone(520 + n * 90, .25, 'square', .08); R.hooks.sound('correct');
    for (let i = 0; i < 18; i++) R.parts.emit(i % 2 ? '#ffd21f' : '#ffffff', o.x + Math.cos(i) * 2, o.y + 2 + Math.sin(i * 1.7), o.z + Math.sin(i) * 2, Math.cos(i) * 4, Math.random() * 3, Math.sin(i) * 4, .3, .9, 4);
    if (n === TITIK.length) {
      // bintang cincin hanya bila anak ikut mengemudi, bukan diantar otomatis
      if (kemudi >= KEMUDI) catat('cincin');
      R.hooks.sound('win');
      say('Lima! Hore, semua cincin awan sudah dilewati!', '🌟 Lima cincin!', 2);
      tawar = 0; nanti(ajakan(), '🛬 Mendarat');
    } else say(WORDS[n - 1] + '!', '⭕ ' + n, 2);
  }
  // petunjuk ke cincin berikutnya bila lama tidak dapat
  if (tampil && o.fase === 'terbang' && sejakCincin > 14 && (petunjukNaik -= dt) <= 0 && sunyi() && !antre.length) {
    const c = cincin.berikut();
    if (c) {
      petunjukNaik = 14;
      const tinggi = c.y - o.y - 1.5 > 2.5;
      say(tinggi ? 'Naik! Tahan tombolnya.' : arah(c.x, c.z) + ' Ke cincin awan.', tinggi ? '⬆️ Naik!' : '⭕ Cincin', 1);
    }
  }
}

const modus = {
  id: 'pesawat',
  // keadaan terbang (untuk tes)
  obj: o,
  langkah(dt, mag, rel, tahan) {
    if (o.fase === 'hitung') langkahHitung(dt);
    tujuSisa -= dt;
    const bebas = o.fase === 'terbang';
    if (bebas && Math.abs(input.x) > .15) kemudi += dt;
    const e = G.langkah(o, dt, {x: input.x, tahan, tuju: tujuSisa > 0 ? tuju : null, putar: amati.id ? amati.titik : null,
      bantu: bebas && !S.dalamMisi && sejakCincin > 30 ? cincin.berikut() : null});
    if (e) peristiwa(e);
    if (!udara()) return;
    posisi();
    // selama melihat hewan, kawasan rinci mengikuti hewannya, bukan pesawat yang berputar di luar layar
    if (amati.id) { const t = amati.titik; P.x = t.x; P.z = t.z; }
    S.idle = o.diam;
    langkahCincin(dt);
    ucapAntre();
    // lama tanpa sentuhan: ajak mendarat, tidak pernah memaksa
    const t = tombol();
    if (o.fase === 'terbang' && !S.dalamMisi) {
      tawar = o.diam > 2 ? tawar + dt : 0;
      if (tawar >= TAWAR && sunyi()) {
        tawar = 0;
        say(ajakan(), '🛬 Mendarat?', 2);
        if (t) t.classList.add('sorot');
      }
    }
    tampilTombol(o.fase === 'naik' || o.fase === 'terbang');
    if (o.fase !== 'hitung') engineSet(o.fase === 'rem' ? .012 : .018 + Math.max(0, o.vy) * .0012, o.v * .7 + Math.max(0, o.vy));
    else engineSet(.012, 3);
  },
  kamera(dt, snap) { if (!udara()) return; if (amati.id) amati.kamera(S.t); else kamera(o, dt, snap); },
  pose(dt) {
    if (!udara()) return;
    if (amati.id) amati.geser();
    const tenang = R.reduced;
    miring += (clamp(-o.rate * .56, -.5, .5) * (tenang ? .3 : 1) - miring) * ease(4, dt);
    angguk += (clamp(-o.vy * .045, -.22, .22) * (tenang ? .4 : 1) - angguk) * ease(4, dt);
    gambarPesawat(dt);
    const k = R.kid, g = model.g;
    g.updateMatrix();
    duduk.set(KURSI.x, KURSI.y, KURSI.z).applyMatrix4(g.matrix);
    k.g.visible = true; k.g.position.copy(duduk); k.g.rotation.order = 'YXZ'; k.g.rotation.set(angguk, o.h, miring); k.g.scale.setScalar(KURSI.s);
    k.body.position.y = 0; k.body.scale.set(1, 1, 1);
    k.lL.visible = k.lR.visible = false;
    k.aL.rotation.set(-.9, 0, -.25); k.aR.rotation.set(-.9, 0, .25);
    // bayangan di tanah: penunjuk posisi, mengecil saat naik
    const y = groundAt(o.x, o.z, 40) + .1, s = clamp(1 - o.y * .018, .5, 1);
    // saat melihat hewan dari dekat, bayangan pesawat tidak menimpanya
    const b = amati.id ? 0 : s;
    R.blobs.set(0, o.x, y, o.z, 2.6 * b, 7.6 * b, o.h);
    R.blobs.set(slot, o.x + Math.sin(o.h) * .4, y + .02, o.z + Math.cos(o.h) * .4, 10 * b, 2.8 * b, o.h);
  },
  // dipanggil guide() sesudah pose; misi = tujuan langkah misi yang aktif (atau null)
  panah,
  // anak sedang memegang kendali (peragaan joystick hanya saat itu)
  manual: () => o.fase === 'terbang' && !amati.id,
  aksi() {
    if (udara()) return 'naik';
    return o.fase === 'parkir' && !baruTurun && P.y < 1.5 && (Math.hypot(P.x - APRON.x, P.z - APRON.z) < DEKAT || tapak(P.x, P.z, 1.6)) ? 'terbang' : null;
  },
  act() {
    if (!udara()) mulaiTerbang();
    else if (o.fase === 'terbang') G.dorong(o);
  },
  batal() { if (udara()) keluar(false); },
  status() {
    const r = v => Math.round(v * 1000) / 1000;
    return {mode: o.fase, x: r(o.x), y: r(o.y), z: r(o.z), h: r(o.h), vy: r(o.vy), miring: r(miring), cincin: cincin ? cincin.jumlah : 0, kamYaw: r(kam.yaw)};
  },
  // tombol Mendarat
  darat() {
    if (!udara() || !G.darat(o)) return false;
    antre = []; tujuSisa = 0; S.queue = null; S.sayT = 0;
    tampilTombol(false);
    tone(520, .2, 'triangle', .14, 390);
    say('Ayo mendarat. Pesawat turun sendiri.', '🛬 Mendarat', 3);
    return true;
  },
  // misi udara: lepas landas bila perlu; diantar = terbang sendiri ke tujuan
  mulaiMisi() { if (!udara()) mulaiTerbang(); },
  antar(t) { tuju = t; tujuSisa = .2; }
};

function posisi() { P.x = o.x; P.y = o.y; P.z = o.z; P.yaw = o.h; P.vx = Math.sin(o.h) * o.v; P.vz = Math.cos(o.h) * o.v; P.grounded = o.y <= 0; }

function gambarPesawat(dt) {
  const g = model.g, terbang = udara();
  g.position.set(o.x, o.y + (terbang && o.y > 1 && !R.reduced ? Math.sin(S.t * 2) * .08 : 0), o.z);
  g.rotation.set(angguk, o.h, miring);
  putar = (putar + dt * (terbang ? 6 + o.v * 2 : 1.6)) % (PI * 2);
  model.prop.rotation.z = putar;
}

// panah penunjuk di udara: dekat hidung pesawat ke arah tujuan, dan di atas tujuan
function panah(misi) {
  const a = R.arrows;
  let t = null;
  if (S.dalamMisi) t = misi && misi.tampil ? misi : null;
  else if (o.fase === 'terbang' || o.fase === 'naik') t = cincin.berikut();
  a.ground.visible = a.down.visible = false;
  if (!t || amati.id) return;
  const d = Math.hypot(t.x - o.x, t.z - o.z), h = Math.atan2(t.x - o.x, t.z - o.z);
  if (d > 9) {
    a.ground.visible = true;
    a.ground.position.set(o.x + Math.sin(h) * (HIDUNG + 3), o.y + 1, o.z + Math.cos(h) * (HIDUNG + 3));
    a.ground.rotation.y = h;
  }
  if (S.dalamMisi) {
    a.down.visible = d > 3;
    a.down.position.set(t.x, 7 + Math.sin(S.t * 4) * .4, t.z); a.down.rotation.y = S.t * 1.8; a.down.scale.setScalar(2);
  }
}

// ── di darat ──
function langkahDarat(dt) {
  angguk = 0; miring = 0;
  const jauh = Math.hypot(P.x - o.x, P.z - o.z);
  model.g.visible = S.mode !== 'rocket' && jauh < 75;
  if (!model.g.visible) { R.blobs.set(slot, 0, -5, 0, 0); return; }
  gambarPesawat(dt);
  R.blobs.set(slot, o.x, .1, o.z, 8.5, 5, o.h);
  if (S.mode === 'rocket' || S.dalamMisi) return;
  // badan dan sayap pesawat tidak bisa ditembus
  if (baruTurun && Math.hypot(P.x - TURUN.x, P.z - TURUN.z) > 1.2) baruTurun = false;
  const mobil = S.mode === 'car', q = P.y < 2.5 ? tapak(P.x, P.z, mobil ? 1.7 : .55) : null;
  if (q) {
    P.x = q.x; P.z = q.z;
    if (mobil) { S.kend.st.x = q.x; S.kend.st.z = q.z; S.kend.st.speed *= .5; }
  }
  if (jauh > 9) { diajak = false; dingatkan = false; return; }
  if (S.mode === 'walk' && S.action === 'terbang' && !diajak && sunyi()) { diajak = true; say('Tekan tombol besar untuk naik pesawat!', '✈️ Naik!'); }
  else if (mobil && jauh < 6 && !dingatkan && sunyi()) { dingatkan = true; say('Turun dari mobil dulu, lalu naik pesawat!', '✈️ Turun dulu!'); }
}

export const pesawat = {
  pasang(a) {
    alat = a; ui = R.ui;
    model = buatPesawat(alat.lambert); alat.tambah(model.g);
    cincin = buatCincin(); alat.tambah(cincin.mesh);
    slot = alat.bayang.ambil();
    amati = buatAmati(); alat.tambah(amati.sorot);
    taruhParkir(); diajak = dingatkan = baruTurun = false;
    tambahMisi(buatMisiHewan({sudahTerbang: () => o.fase === 'terbang', selesai: () => { catat('hewan'); tawar = 0; nanti('Sekarang bebas terbang. ' + ajakan(), '🛬 Mendarat'); }, amati: lihatHewan}));
    tambahSapaan([{milik: 'pesawat', x: APRON.x, z: APRON.z, r: 10, say: 'Lihat, pesawat kecil! Dekati, yuk.', text: '✈️ Pesawat!'}]);
    pasangModus(modus);
    terpasang = true;
  },
  langkah(dt) { if (terpasang && !udara()) langkahDarat(dt); else if (udara()) model.g.visible = true; },
  lepas() { if (terpasang && udara()) keluar(false); terpasang = false; antre = []; tuju = null; }
};

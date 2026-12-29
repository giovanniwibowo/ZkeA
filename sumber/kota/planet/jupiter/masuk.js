// Zona Jupiter (jupiter.js): balon udara di atas lautan awan. Jupiter tidak punya tanah: balon tidak pernah jatuh.
// Kamera tidak pernah berputar (selalu menghadap +z), jadi arah stik = arah di layar dan tidak memusingkan.
import {Group,Mesh,MeshBasicMaterial,SphereGeometry,PlaneGeometry,Float32BufferAttribute,Color,DoubleSide,BackSide,Vector3} from 'three';
import {Bld,R,S,P,input,PI,TAU,clamp,ease,pasangModus,mulaiMisi,bintang,say,tone,LABEL} from 'kota-inti';
import {dasarZona,tombolPulang,stikerPlanet,tungguSuara,progres} from '../bersama.js';
import {baju} from '../baju.js';
import {kulit,WARNA,papan,cincin} from '../tatasurya/benda.js';
import {PLANET} from '../data.js';
import {buatMisiUkur,UKURAN} from './misi.js';

/* global VERSI */
const LAUT = -7, AWAN = 0, TINGGI = 9, LAJU = 9;
// barisan planet misi ada di garis z = BARIS; anak datang dari depan
export const BARIS = 26, BOLA_Y = 8.6, DEPAN = 4.5;
// selama misi balon tidak boleh mundur terlalu dekat ke kamera, dan dikecilkan, supaya Zavi tetap terlihat tanpa menutupi planet
const MUNDUR = 7.5, SKALA = {bebas: .85, misi: .55};
// planet dipilih bila balon berhenti (atau nyaris) di depannya selama ini; sekadar melintas tidak memilih
const LAMA_PILIH = .6, LAJU_DIAM = 2.2;
const PENANDA = {x: 0, z: 9}, BINTIK = {x: -34, z: 92}, WAHANA = {x: 24, z: -4};
// cukup tinggi supaya tidak tertutup balon
const TANDA_Y = 10;
const BATAS = {x: 34, z0: -22, z1: 34};

const warnaAcak = i => { const v = Math.sin(i * 91.7 + 2.3) * 43758.5453; return v - Math.floor(v); };

// langit senja krem-oranye
function langit() {
  const kubah = new SphereGeometry(210, 24, 16), p = kubah.attributes.position, col = [], bawah = new Color('#f6d3a2'), atas = new Color('#7a4a78'), c = new Color();
  for (let i = 0; i < p.count; i++) { c.copy(bawah).lerp(atas, clamp(p.getY(i) / 210 * 1.7, 0, 1)); col.push(c.r, c.g, c.b); }
  kubah.setAttribute('color', new Float32BufferAttribute(col, 3));
  const m = new Mesh(kubah, new MeshBasicMaterial({vertexColors: true, side: BackSide, fog: false, depthWrite: false}));
  m.renderOrder = -3; m.frustumCulled = false;
  return m;
}
// lautan awan berpita: bidang bergaris krem dan cokelat-oranye yang berombak
function laut() {
  const g = new PlaneGeometry(420, 420, 84, 120);
  g.rotateX(-PI / 2);
  const p = g.attributes.position, col = [], c = new Color(), d = new Color();
  const pita = ['#f7e2bd', '#d99a63', '#f2cf9a', '#b9744a', '#fbeed4', '#cf8a58'];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), v = z / 17 + Math.sin(x * .07 + z * .03) * .55 + Math.sin(x * .19) * .12, k = Math.floor(v), t = clamp((v - k - .65) / .35, 0, 1);
    const ambil = n => pita[((n % 6) + 6) % 6];
    c.set(ambil(k)).lerp(d.set(ambil(k + 1)), t * t * (3 - 2 * t));
    c.multiplyScalar(1 + Math.sin(x * .5 + Math.sin(z * .3) * 2) * .04);
    col.push(c.r, c.g, c.b);
    p.setY(i, Math.sin(x * .13 + z * .11) * .9 + Math.sin(x * .31 - z * .23) * .4);
  }
  g.setAttribute('color', new Float32BufferAttribute(col, 3));
  const m = new Mesh(g, new MeshBasicMaterial({vertexColors: true}));
  m.position.y = LAUT;
  return m;
}
// gumpalan awan lembut di atas lautan
function gumpalan() {
  const b = new Bld(), warna = ['#fff3df', '#fbe3c2', '#f3cfa2'];
  for (let i = 0; i < 46; i++) {
    const x = warnaAcak(i) * 130 - 65, z = warnaAcak(i + 100) * 130 - 40, s = 1.4 + warnaAcak(i + 200) * 2.2;
    for (let j = 0; j < 3; j++) b.ball(warna[(i + j) % 3], x + (j - 1) * s * .9, LAUT + .3 + (j === 1 ? s * .25 : 0), z + warnaAcak(i + j) * s, s * (j === 1 ? 1 : .7), 1, .55);
  }
  return new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true}));
}
// Bintik Merah Besar: pusaran lonjong raksasa di kejauhan, berputar pelan
function bintik() {
  const b = new Bld(), N = 48;
  const lingkar = ['#fbe6c8', '#e2794a', '#c4442a', '#e06a45', '#a92f1d', '#d65a3a', '#8f2415'];
  lingkar.forEach((warna, k) => {
    const r = 1 - k * .14, y = k * .06;
    for (let i = 0; i < N; i++) {
      const a = i * TAU / N, c = (i + 1) * TAU / N, t = j => r * (1 + .07 * Math.sin(j * 3 + k * 2.1));
      b.tri(warna, [0, y, 0], [Math.sin(c) * t(c), y, Math.cos(c) * t(c)], [Math.sin(a) * t(a), y, Math.cos(a) * t(a)]);
    }
  });
  const m = new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true, side: DoubleSide, fog: false}));
  const g = new Group();
  g.add(m); g.position.set(BINTIK.x, LAUT + 2.4, BINTIK.z); g.scale.set(34, 14, 20);
  return {g, putar: m};
}
function bulan() {
  const b = new Bld();
  for (const [x, y, z, r, warna, titik] of [[44, 30, 120, 6, '#f2d75c', '#c98a2e'], [-6, 40, 140, 4.2, '#eef4ff', '#9fb4d8'], [-58, 26, 110, 5, '#b9aba0', '#7e6f66']]) {
    b.ball(warna, x, y, z, r, 2);
    for (const [dx, dy, s] of [[-.4, .2, .22], [.3, -.3, .16], [.15, .45, .13]]) b.ball(titik, x + dx * r, y + dy * r, z - r * .9, s * r, 1);
  }
  return new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true, fog: false}));
}
// balon: kain bergaris di atas, keranjang rotan di bawah
function balonUdara(lambert) {
  const g = new Group(), b = new Bld();
  const kain = new SphereGeometry(1, 24, 16), p = kain.attributes.position, col = [], c = new Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), juring = Math.floor((Math.atan2(x, z) + PI) / TAU * 8);
    c.set(y < -.72 ? '#35b4ff' : juring % 2 ? '#ff5a4f' : '#ffd21f').multiplyScalar(.72 + .36 * Math.max(0, -x * .35 + y * .5 - z * .7 + .2));
    col.push(c.r, c.g, c.b);
    // bentuk tetes: bagian bawah meruncing
    const s = y < 0 ? 1 + y * .34 : 1;
    p.setXYZ(i, x * s, y, z * s);
  }
  kain.setAttribute('color', new Float32BufferAttribute(col, 3));
  const atas = new Mesh(kain, new MeshBasicMaterial({vertexColors: true}));
  atas.scale.set(2.3, 2.5, 2.3); atas.position.y = 6;
  for (const [x, z] of [[-.85, -.85], [.85, -.85], [-.85, .85], [.85, .85]]) b.rbox('#7a5300', x, 2.3, z, .09, 2.7, .09, 0, z * -.1, 0, x * .1);
  b.cyl('#b9773a', 0, .5, 0, 1.25, 1.05, 1.1, 14); b.torus('#ffd21f', 0, 1.06, 0, 1.25, .14, PI / 2, 0, TAU, 20); b.torus('#8a5a2a', 0, .45, 0, 1.17, .08, PI / 2, 0, TAU, 20);
  const bawah = new Mesh(b.geometry(), lambert);
  g.add(atas, bawah);
  return g;
}
// kejutan: wahana penjelajah kecil yang ramah
function wahana(lambert) {
  const b = new Bld();
  b.box('#dfe6f2', 0, 0, 0, 1.6, 1.6, 1.6, .3); b.cyl('#ffffff', 0, 1.3, 0, 1.1, .2, .4, 14); b.cyl('#8b96ad', 0, 1.9, 0, .06, .06, 1, 6); b.ball('#ff5a4f', 0, 2.5, 0, .2, 1);
  for (const s of [-1, 1]) { b.box('#2457c5', s * 2.6, 0, 0, 3, .12, 1.3, .04); b.box('#bfe9ff', s * 2.6, .08, 0, 2.8, .02, .06, 0); b.ball('#1d2540', s * .35, .2, -.85, .22, 1); b.ball('#9ff6ff', s * .35, .24, -1.02, .07, 1); }
  const m = new Mesh(b.geometry(), lambert);
  m.position.set(WAHANA.x, 4, WAHANA.z);
  return m;
}
// penanda mulai: cincin bintang berisi tiga bola beda ukuran
function penanda() {
  const g = new Group(), b = new Bld();
  b.torus('#ffe34d', 0, 0, 0, 3.1, .28, 0, 0, TAU, 28);
  for (const [x, r, c] of [[-1.7, .35, '#35b4ff'], [-.55, .65, '#ff5a4f'], [1.25, 1.05, '#ffd21f']]) b.ball(c, x, -1 + r, 0, r, 2);
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8; b.ball('#ffffff', Math.cos(a) * 3.1, Math.sin(a) * 3.1, -.2, .22, 1); }
  g.add(new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true})));
  g.position.set(PENANDA.x, TANDA_Y, PENANDA.z);
  return g;
}

// cincin yang mengisi di atas planet: tanda "sedang memilih yang ini"
function penandaPilih() {
  const el = document.createElement('div');
  el.id = 'jupIsi'; el.hidden = true; el.setAttribute('aria-hidden', 'true');
  const tanpaTengah = 'radial-gradient(closest-side,transparent 66%,#000 68%)';
  el.style.cssText = 'position:absolute;z-index:2;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;pointer-events:none;display:none;-webkit-mask-image:' + tanpaTengah + ';mask-image:' + tanpaTengah;
  R.el.appendChild(el);
  return {
    tulis(isi, x, y) {
      const tampil = isi > 0;
      if (el.hidden === tampil) { el.hidden = !tampil; el.style.display = tampil ? 'block' : 'none'; }
      if (!tampil) return;
      el.style.left = x.toFixed(0) + 'px'; el.style.top = y.toFixed(0) + 'px';
      el.style.background = 'conic-gradient(#ffe34d ' + Math.min(360, isi * 360 | 0) + 'deg,rgba(29,37,87,.55) 0)';
    },
    lepas() { el.remove(); }
  };
}

function* rakit(lembut, lambert) {
  const alas = laut();
  yield;
  const awan = gumpalan();
  yield;
  const kubah = new Group();
  kubah.add(langit(), bulan());
  const merah = bintik();
  yield;
  // bola planet misi: rupa sama dengan di tata surya, supaya dikenali
  const bola = {};
  for (const id of UKURAN) {
    const peta = yield* kulit({r: 4}, WARNA[id]);
    // sisi berbintik/berngarai menghadap anak (-z), terang-gelap dipanggang di titik
    const g = new SphereGeometry(1, 40, 28);
    g.rotateY(PI);
    const n = g.attributes.normal, col = [];
    for (let i = 0; i < n.count; i++) { const f = .52 + .56 * Math.max(0, -n.getX(i) * .38 + n.getY(i) * .5 - n.getZ(i) * .76); col.push(Math.min(1, f), Math.min(1, f), Math.min(1, f)); }
    g.setAttribute('color', new Float32BufferAttribute(col, 3));
    bola[id] = {g, peta};
  }
  return {alas, awan, kubah, merah, bola, balon: balonUdara(lambert), sonde: wahana(lambert), tanda: penanda()};
}

window.KOTA.daftar({
  id: 'jupiter', versi: VERSI,
  siapkan: rakit,
  buat(alat, bahan) {
    let b = bahan;
    if (!b) { const it = rakit(alat.lembut, alat.lambert); let r; do r = it.next(); while (!r.done); b = r.value; }
    const {alas, awan, kubah, merah, balon, sonde, tanda} = b, grup = new Group();
    grup.add(alas, awan, merah.g, balon, sonde, tanda, kubah);
    const setel = baju(alat);
    R.kid.body.add(setel.g); setel.pasang(true);
    const tombol = tombolPulang();
    const isiPilih = penandaPilih(), titikPilih = new Vector3();

    // ── bola planet misi ──
    const isi = {};
    for (const id of UKURAN) {
      const q = b.bola[id], p = PLANET.find(x => x.id === id), g = new Group();
      const badan = new Mesh(q.g, alat.sumber.pakai(new MeshBasicMaterial({map: q.peta, vertexColors: true, fog: false})));
      g.add(badan);
      if (id === 'saturnus' || id === 'uranus') {
        const c = id === 'saturnus' ? cincin(1, [[1.25, 1.45, '#b99c66'], [1.45, 1.75, '#f6e2a4']], 48) : cincin(1, [[1.32, 1.42, '#d9fbff']], 48);
        // Saturnus: cincin mendatar sedikit miring; Uranus: cincin hampir tegak
        c.rotation.set(id === 'saturnus' ? -.38 : .25, 0, id === 'saturnus' ? .22 : 1.42);
        g.add(c);
      }
      const label = papan(p.nama);
      label.renderOrder = 8; label.visible = true; label.userData.huruf = p.nama.length;
      g.visible = label.visible = false;
      grup.add(g, label);
      isi[id] = {id, g, badan, label, r: 1, x: 0, goyang: 0, nomor: 0, angka: null};
    }
    let aktif = [], lebarBaris = 12;
    // nama planet pinggir digeser ke dalam supaya tidak terpotong tepi layar (lebar papan diperkirakan dari panjang nama)
    function taruhNama(q) {
      const c = R.camera, s = c.aspect < .8 ? .5 : .62, z = BARIS - q.r * .2;
      const bebas = (z - c.position.z) * Math.tan(c.fov * PI / 360) * c.aspect - (q.label.userData.huruf * 40 + 72) / 128 * s - .15;
      q.label.position.set(clamp(q.x, c.position.x - bebas, c.position.x + bebas), BOLA_Y + q.r + 1.15, z); q.label.scale.setScalar(s); q.label.rotation.y = PI;
    }
    const dunia = {
      susun(daftar) {
        dunia.bersih();
        aktif = daftar.slice().sort((a, c) => a.tempat - c.tempat).map(d => Object.assign(isi[d.id], {r: d.jari, goyang: 0, nomor: 0}));
        const lebar = q => q.r * (q.id === 'saturnus' ? 1.75 : 1), SELA = aktif.length > 3 ? .7 : 1.5;
        lebarBaris = aktif.reduce((n, q) => n + lebar(q) * 2, 0) + SELA * (aktif.length - 1);
        // +x = kiri layar: urutan tempat 0 di kiri
        let x = lebarBaris / 2;
        for (const q of aktif) {
          q.x = x - lebar(q); x -= lebar(q) * 2 + SELA;
          q.g.position.set(q.x, BOLA_Y, BARIS); q.g.scale.setScalar(q.r); q.g.visible = q.label.visible = true; taruhNama(q);
        }
        P.x = 0; P.z = BARIS - MUNDUR; vx = vz = 0; kunci = '';
      },
      goyang(id) { isi[id].goyang = 1; },
      nyala(id) { isi[id].nomor = 1; },
      kilau(id) {
        const q = isi[id];
        for (let i = 0; i < 30; i++) R.parts.emit(['#ffd21f', '#8ff0ff', '#ffffff', '#ff9ad6'][i % 4], q.x, BOLA_Y, BARIS - q.r, Math.cos(i * .8) * (3 + q.r), Math.sin(i * .8) * (3 + q.r), -1, .22, .9);
      },
      bersih() { for (const id of UKURAN) isi[id].g.visible = isi[id].label.visible = false; aktif = []; },
      tunjuk(id) { const q = isi[id]; return {x: q.x, z: BARIS - DEPAN, y: BOLA_Y - q.r - 1.6}; }
    };
    const misi = buatMisiUkur(dunia);

    let vx = 0, vz = 0, diam = 0, waktu = 0, kunci = '', lama = 0, boleh = true, bantuan = 0, camX = 0, camY = 0, camZ = 0, lihatY = 4, lihatZ = 0, lihatX = 0, kilat = 6, jejak = 0, sondeTold = 0, bulanTold = 0, naikTold = false, skala = SKALA.bebas, dasarBalon = AWAN;
    const tujuan = {x: PENANDA.x, y: TANDA_Y + 5, z: PENANDA.z, tampil: false};
    const dalam = () => S.dalamMisi && aktif.length > 0;

    // gerak ke arah titik; -> jarak
    function ke(x, z, dt, laju) {
      const dx = x - P.x, dz = z - P.z, l = Math.hypot(dx, dz);
      if (l > .1) { vx = dx / l * Math.min(laju, l * 2); vz = dz / l * Math.min(laju, l * 2); }
      return l;
    }
    // planet yang sedang didatangi balon (null bila tidak ada)
    function didekati() {
      for (const q of aktif) if (Math.abs(P.x - q.x) < Math.max(1.6, q.r * .8) && P.z > BARIS - DEPAN - 1.2) return q;
      return null;
    }

    const modus = {
      id: 'balon',
      langkah(dt, mag, rel, tahan) {
        waktu += dt;
        const pegang = !!(mag || tahan);
        diam = pegang ? 0 : diam + dt;
        // stik = arah di layar (kanan layar = -x)
        let mx = -input.x * LAJU, mz = -input.y * LAJU;
        vx += (mx - vx) * ease(4, dt); vz += (mz - vz) * ease(4, dt);
        bantuan = misi.pantau(dt, !!mag);
        if (S.dalamMisi) tungguSuara(dt);
        if (misi.st.ambil || (bantuan === 2 && !mag)) { const t = misi.st.s && misi.st.s.tunjuk; if (t) ke(t.x, BARIS - DEPAN + .5, dt, 6); }
        // di luar misi: diam lama diterbangkan ke penanda, supaya anak yang diam pun bisa bermain
        if (!S.dalamMisi && diam >= 20 && boleh) ke(PENANDA.x, PENANDA.z, dt, 5);
        const otomatis = S.dalamMisi && (misi.st.ambil || (bantuan === 2 && !mag)), x0 = P.x, z0 = P.z;
        P.x += vx * dt; P.z += vz * dt;
        // selama misi juga tidak keluar ke samping layar: lebar pandang di kedalaman balon
        const c = R.camera, lebarPandang = (P.z - c.position.z) * Math.tan(c.fov * PI / 360) * c.aspect - .3;
        // tetapi planet paling pinggir harus selalu bisa didatangi
        const jangkau = aktif.reduce((a, q) => Math.max(a, Math.abs(q.x) - 1.2), 0);
        const bx = dalam() ? Math.max(jangkau, Math.min(lebarBaris / 2 + 1, lebarPandang)) : BATAS.x;
        P.x = clamp(P.x, -bx, bx); P.z = clamp(P.z, dalam() ? BARIS - MUNDUR : BATAS.z0, dalam() ? BARIS - DEPAN + .6 : BATAS.z1);
        // naik selama tombol ditahan; dilepas turun pelan sampai setinggi awan, tidak pernah jatuh
        // selama misi balon diam setinggi dasarBalon (dihitung kamera) supaya keranjangnya tidak terpotong tepi bawah
        const atas = tahan ? (dalam() ? 3.5 : TINGGI) : dalam() ? dasarBalon : AWAN;
        P.y += (atas - P.y) * ease(atas > P.y ? 1.4 : .7, dt);
        P.yaw = 0; P.vx = vx; P.vy = 0; P.vz = vz;

        if (dalam()) {
          // planet dianggap dipilih bila balon berhenti sebentar di depannya (laju sebenarnya, jadi menempel di tepi = berhenti);
          // saat diterbangkan otomatis hanya planet jawaban yang bisa terpilih, yang dilewati di jalan tidak dihitung
          let q = misi.st.tahap === 'cari' ? didekati() : null;
          if (q && (misi.st.urut.includes(q.id) || (otomatis && q.id !== misi.diminta()))) q = null;
          if (!q) { kunci = ''; lama = 0; }
          else if (kunci !== q.id) { kunci = q.id; lama = 0; }
          else if (lama >= 0) {
            if (Math.hypot(P.x - x0, P.z - z0) >= LAJU_DIAM * dt) lama = 0;
            else if ((lama += dt) >= LAMA_PILIH) { lama = -1; misi.datang(q.id); vz = -5; }
          }
        } else {
          const d = Math.hypot(P.x - PENANDA.x, P.z - PENANDA.z);
          if (d > 6) boleh = true;
          else if (boleh && d < 3.2 && P.y < 4 && S.mode === 'pesawat') { boleh = false; mulaiMisi(misi); }
          kejutan(dt);
        }
        const dipilih = dalam() && lama > 0 && isi[kunci];
        if (dipilih) {
          titikPilih.set(dipilih.x, BOLA_Y, BARIS - dipilih.r).project(R.camera);
          isiPilih.tulis(lama / LAMA_PILIH, (titikPilih.x + 1) / 2 * R.el.clientWidth, (1 - titikPilih.y) / 2 * R.el.clientHeight);
        } else isiPilih.tulis(0);
      },
      kamera(dt, snap) {
        const c = R.camera, t = Math.tan(c.fov * PI / 360), potret = c.aspect < .8;
        let x, y, z, lx, ly, lz;
        if (dalam()) {
          // kamera diam dan memuat seluruh barisan: ukuran planet bisa dibandingkan dengan jujur
          // cincin Saturnus di ujung barisan melebar ke depan: beri ruang lebih
          const ujung = aktif[0].id === 'saturnus' || aktif[aktif.length - 1].id === 'saturnus';
          const D = Math.max(potret ? 25 : 23, (lebarBaris / 2 + (ujung ? 1.4 : .5)) / (t * c.aspect));
          // arah pandang menentukan letak barisan: di bawah balon ucapan, dan cukup ruang untuk keranjang Zavi
          const tinggi = R.el.clientHeight;
          x = lx = 0; y = 12.5; z = BARIS - D; ly = potret ? BOLA_Y + (tinggi < 600 ? .8 : -3.6) : BOLA_Y + (tinggi < 600 ? -1.4 : 1); lz = BARIS;
          // tinggi terendah yang masih terlihat di jarak terdekat balon
          dasarBalon = Math.max(AWAN, y - (D - MUNDUR) * Math.tan(Math.atan((y - ly) / D) + Math.atan(t)) + .6);
        } else {
          const D = potret ? 21 : 18;
          x = lx = P.x * .9; y = P.y + 10; z = P.z - D; ly = P.y + (potret ? 3.5 : 6); lz = P.z + 9;
        }
        const k = snap ? 1 : ease(R.reduced ? 2 : 3, dt);
        camX += (x - camX) * k; camY += (y - camY) * k; camZ += (z - camZ) * k; lihatX += (lx - lihatX) * k; lihatY += (ly - lihatY) * k; lihatZ += (lz - lihatZ) * k;
        c.position.set(camX, camY, camZ);
        c.lookAt(lihatX, lihatY, lihatZ);
      },
      pose(dt) {
        const tenang = R.reduced, goyang = tenang ? 0 : Math.sin(waktu * 1.6) * .18, kid = R.kid;
        balon.position.set(P.x, P.y + goyang, P.z);
        balon.rotation.set(tenang ? 0 : vz * .008, 0, tenang ? 0 : vx * .008);
        skala += ((dalam() ? SKALA.misi : SKALA.bebas) - skala) * ease(4, dt || .02);
        balon.scale.setScalar(skala);
        kid.g.visible = true; kid.g.position.set(P.x, P.y + goyang + .3 * skala, P.z); kid.g.rotation.set(0, 0, 0); kid.g.scale.setScalar(1.05);
        kid.body.position.y = 0; kid.body.scale.set(1, 1, 1);
        kid.lL.visible = kid.lR.visible = false;
        kid.aL.rotation.set(-.6, 0, -.5); kid.aR.rotation.set(-.6, 0, .5);
      },
      panah() { const {ground, down} = R.arrows; ground.position.set(P.x, -30, P.z); down.scale.setScalar(1.7); ground.scale.setScalar(1); },
      aksi: () => 'naik',
      act() { tone(440, .2, 'sine', .1, 660); },
      batal() {}, darat() { return false; },
      manual: () => true,
      status: () => ({mode: 'terbang', x: P.x, y: P.y, z: P.z, tahap: S.dalamMisi ? misi.st.tahap : '', jenis: misi.st.jenis, minta: misi.st.minta, urut: misi.st.urut.slice(), bantuan,
        bola: aktif.map(q => ({id: q.id, x: q.x, z: BARIS - DEPAN, r: q.r}))}),
      mulaiMisi() { vx = vz = 0; kunci = ''; diam = 0; bantuan = 0; },
      antar() {}
    };

    function kejutan(dt) {
      if (S.sayT > 0) return;
      if (waktu > sondeTold && Math.hypot(P.x - WAHANA.x, P.z - WAHANA.z) < 8) {
        sondeTold = waktu + 40;
        for (let i = 0; i < 20; i++) R.parts.emit('#9ff6ff', WAHANA.x, 5, WAHANA.z, Math.cos(i) * 4, 2 + (i % 3), Math.sin(i) * 4, .2, 1, 4);
        say('Halo! Itu wahana penjelajah. Ia memotret Jupiter.', '🛰️ Wahana!', 2);
      } else if (waktu > bulanTold && P.y > TINGGI - 1.5) {
        bulanTold = waktu + 40;
        say('Tinggi sekali! Jupiter punya banyak bulan.', '🌙 Banyak bulan!', 2);
      } else if (!naikTold && waktu > 14 && P.y < 1) {
        naikTold = true;
        say('Di Jupiter tidak ada tanah. Isinya gas, jadi kita naik balon.', '🎈 Tidak ada tanah', 1);
      }
    }
    // kilat lembut di dalam awan: menyala dan padam pelan, tidak berkedip
    const nyalaKilat = new Mesh(new PlaneGeometry(14, 14), new MeshBasicMaterial({map: alat.lembut, color: '#fff6c8', transparent: true, opacity: 0, depthWrite: false}));
    nyalaKilat.rotation.x = -PI / 2; grup.add(nyalaKilat);

    function hidup(dt) {
      const tenang = R.reduced;
      merah.putar.rotation.y += dt * (tenang ? .03 : .14);
      kubah.position.set(R.camera.position.x * .9, 0, R.camera.position.z);
      sonde.rotation.y = tenang ? 0 : Math.sin(waktu * .7) * .5;
      tanda.visible = !S.dalamMisi;
      tanda.rotation.z = tenang ? 0 : Math.sin(waktu * 1.3) * .12;
      tanda.position.y = TANDA_Y + (tenang ? 0 : Math.sin(waktu * 2) * .35);
      kilat -= dt;
      if (kilat < -2.4) { kilat = 5 + warnaAcak(waktu | 0) * 6; nyalaKilat.position.set(P.x + (warnaAcak((waktu * 3) | 0) - .5) * 50, LAUT + 2, P.z + 10 + warnaAcak((waktu * 5) | 0) * 30); }
      nyalaKilat.material.opacity = kilat < 0 && !tenang ? Math.sin(-kilat / 2.4 * PI) * .65 : 0;
      for (const q of aktif) {
        q.goyang = Math.max(0, q.goyang - dt * 1.2);
        q.badan.rotation.y = (tenang ? 0 : Math.sin(waktu * .5 + q.x) * .3) + Math.sin(q.goyang * 22) * q.goyang * .5;
        const naik = q.nomor ? .8 : 0;
        q.g.position.set(q.x + Math.sin(q.goyang * 30) * q.goyang * .5, BOLA_Y + naik + (tenang ? 0 : Math.sin(waktu * 1.2 + q.x) * .15), BARIS);
        taruhNama(q);
        q.label.position.y += naik;
      }
    }

    const zona = dasarZona({
      id: 'jupiter', pemandu: 'arci', grup, misi: [misi],
      langit: {bg: '#e9b98a', senja: '#e9b98a', malam: '#e9b98a', dekat: 70, jauh: 260},
      sesi() {
        S.mode = 'pesawat'; S.cut = true; vx = vz = 0; waktu = diam = 0; boleh = true; P.x = 0; P.z = -8; P.y = AWAN; P.yaw = 0;
        LABEL.naik = 'Tahan untuk naik';
        pasangModus(modus); bintang('🪐', 'Di Jupiter'); stikerPlanet();
      },
      masuk() { say('Kita di Jupiter, planet paling besar! Ayo terbang ke cincin bintang.', '🎈 Ke cincin bintang!', 3); },
      halo: () => ({say: 'Kita di Jupiter.', text: '🪐 Jupiter', boleh: () => false}),
      misiUsai() { isiPilih.tulis(0); bintang('🪐', 'Di Jupiter'); boleh = false; diam = 0; P.z = Math.min(P.z, PENANDA.z - 7); },
      langkah() {},
      gambar: hidup,
      tujuan() { tujuan.tampil = !progres().main.jupiter && !S.dalamMisi; return tujuan; },
      petunjuk() { return {say: 'Geser untuk terbang. Tahan tombol besar untuk naik. Terbanglah ke cincin bintang untuk bermain.', text: '⭕ Ke cincin'}; },
      lepas() { misi.lepas(); R.kid.body.remove(setel.g); setel.pasang(false); R.kid.g.scale.setScalar(1); R.kid.aL.rotation.set(0, 0, 0); R.kid.aR.rotation.set(0, 0, 0); R.kid.lL.visible = R.kid.lR.visible = true; R.arrows.down.scale.setScalar(1); tombol.lepas(); isiPilih.lepas(); }
    });
    return zona;
  }
});

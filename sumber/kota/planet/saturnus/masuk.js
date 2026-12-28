// Zona Saturnus (saturnus.js): kapal kecil melayang mengikuti cincin, hanya geser kiri-kanan. Tidak ada tempat berpijak.
// Posisi = sudut pada lingkaran + geseran, jadi tidak mungkin tersesat. Latar (planet, bintang) ikut arah pandang,
// sehingga diam di layar dan tidak memusingkan; hanya bongkahan cincin yang mengalir mendekat.
import {Group,Mesh,MeshBasicMaterial,IcosahedronGeometry,SphereGeometry,BufferGeometry,Float32BufferAttribute,Points,PointsMaterial,Color,DoubleSide} from 'three';
import {Bld,R,S,P,input,PI,TAU,clamp,ease,wrap,pasangModus,mulaiMisi,bintang,say,tone,ICONS,LABEL} from 'kota-inti';
import {dasarZona,tombolPulang,stikerPlanet} from '../bersama.js';
import {baju} from '../baju.js';
import {buatMisiEs,KRISTAL,LEBIH} from './misi.js';

/* global VERSI */
export const JARI = 60, LAJUR = 9, LAJU = 9;
const DALAM = 42, LUAR = 82, N_ES = 24, N_BATU = 30, TINGGI_ES = .9, MUNCUL = 12;
const LATAR = '#181440';

const SVG = isi => '<svg viewBox="0 0 64 64" aria-hidden="true">' + isi + '</svg>';
ICONS.sat_mulai = SVG('<g transform="translate(-6 0)">' + KRISTAL + '</g><circle cx="46" cy="45" r="17" fill="#23a84a" stroke="#fff" stroke-width="3"/><path d="M41 36l14 9-14 9Z" fill="#fff"/>');
ICONS.sat_cukup = SVG('<circle cx="32" cy="23" r="21" fill="#23a84a" stroke="#fff" stroke-width="3"/><path d="M21 23l8 9 15-17" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><text x="32" y="61" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="900" font-size="17" fill="#1d2557">CUKUP</text>');
LABEL.sat_mulai = 'Mulai Kumpulkan Es';
LABEL.sat_cukup = 'Cukup';

const acak = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };

// pita datar melingkar (cincin), tanpa tekstur
function pita(b, r0, r1, y, warna, n = 96) {
  for (let i = 0; i < n; i++) {
    const a = i * TAU / n, c = (i + 1) * TAU / n;
    b.quad(warna, [Math.sin(a) * r0, y, Math.cos(a) * r0], [Math.sin(a) * r1, y, Math.cos(a) * r1], [Math.sin(c) * r1, y, Math.cos(c) * r1], [Math.sin(c) * r0, y, Math.cos(c) * r0]);
  }
}
function lantai() {
  const b = new Bld();
  // pita-pita dengan celah gelap; lajur terbang sedikit lebih terang dan diberi garis tepi
  for (const [r0, r1, c] of [[DALAM, 46.5, '#4b426c'], [47.5, 50, '#77638a'], [50.6, 69.4, '#4f4672'], [70, 74.5, '#8a7286'], [76, LUAR, '#453c66']]) pita(b, r0, r1, -4, c);
  for (const [r, c] of [[50.6, '#d9c08a'], [69.4, '#d9c08a'], [56, '#6a5d88'], [63, '#6a5d88']]) pita(b, r - .14, r + .14, -3.96, c);
  return new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true, side: DoubleSide}));
}
// kerikil cincin jauh di bawah: kecil dan pudar supaya tidak tertukar dengan es atau batu misi
function kerikil() {
  const b = new Bld(), warna = ['#8d7fa6', '#b9a58c', '#6f648c', '#a7b4d0'];
  for (let i = 0; i < 620; i++) {
    const a = acak(i) * TAU, r = DALAM + acak(i + 700) * (LUAR - DALAM), s = .14 + acak(i + 1400) * .4;
    b.ball(warna[i % 4], Math.sin(a) * r, -3.7 + acak(i + 2100) * .7, Math.cos(a) * r, s, 0, .7);
  }
  return new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true}));
}

// warna dipanggang menurut arah muka: terang tanpa bergantung pada lampu
function panggang(g, dasar, kuat) {
  const n = g.attributes.normal, c = g.attributes.color;
  for (let i = 0; i < n.count; i++) {
    const f = dasar + kuat * Math.max(0, -n.getX(i) * .4 + n.getY(i) * .5 - n.getZ(i) * .76);
    c.setXYZ(i, Math.min(1, c.getX(i) * f), Math.min(1, c.getY(i) * f), Math.min(1, c.getZ(i) * f));
  }
  return g;
}
// es: kristal runcing sangat terang
function geoEs() {
  const b = new Bld();
  const runcing = (x, y, z, r, h, c1, c2, miring) => { b.add(kerucut, c1, x, y + h / 2, z, 0, 0, miring, 0, {x: r, y: h, z: r}); b.add(kerucut, c2, x, y - h / 2, z, PI, 0, -miring, 0, {x: r, y: h, z: r}); };
  const alas = new Bld().cone('#fff', 0, 0, 0, 1, 1, 6).geometry(true), kerucut = alas;
  runcing(0, 0, 0, .66, 1.15, '#ffffff', '#a6eaff', 0);
  runcing(.66, -.22, .1, .3, .58, '#d8f8ff', '#77d4fb', -.5);
  runcing(-.64, -.1, -.1, .32, .64, '#e9fcff', '#86dcff', .55);
  alas.dispose();
  return panggang(b.geometry(true), .86, .34);
}
// batu: bongkah bulat tak rata, cokelat hangat dengan lubang gelap
function geoBatu() {
  const b = new Bld(), g = new IcosahedronGeometry(1, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .2 * Math.sin(x * 7.3 + y * 3.1) * Math.cos(z * 5.7 + x * 2.3);
    p.setXYZ(i, x * k, y * k * .85, z * k);
  }
  g.computeVertexNormals();
  b.add(g, '#b46a36', 0, 0, 0);
  g.dispose();
  for (const [x, y, z, r] of [[-.35, .25, -.82, .27], [.45, -.2, -.8, .2], [.2, .72, -.35, .2], [-.75, -.2, -.4, .18]]) b.ball('#4a2614', x, y, z, r, 0);
  return panggang(b.geometry(true), .55, .6);
}
function geoKilau() {
  const b = new Bld();
  for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) b.tri('#ffffff', [dx * .5, dy * .5, 0], [-dy * .07, dx * .07, 0], [dy * .07, -dx * .07, 0]);
  return b.geometry();
}

// latar jauh, ikut posisi dan arah kamera. +z lokal = ke depan, +x lokal = ke kiri layar
function angkasa(lembut) {
  const grup = new Group();
  const pos = [];
  for (let i = 0; i < 420; i++) { const a = acak(i + 3000) * TAU, y = acak(i + 3600) * 1.2 - .45, q = Math.sqrt(Math.max(0, 1 - y * y)); pos.push(Math.cos(a) * q * 250, y * 250, Math.sin(a) * q * 250); }
  const sg = new BufferGeometry(); sg.setAttribute('position', new Float32BufferAttribute(pos, 3));
  const stars = new Points(sg, new PointsMaterial({color: '#fff6d0', size: 2.2, sizeAttenuation: false, fog: false}));
  stars.frustumCulled = false;

  // Saturnus: bola bergaris-garis dengan cincinnya sendiri
  const bola = new SphereGeometry(1, 40, 28), p = bola.attributes.position, col = [], c = new Color();
  const garis = ['#f6e3b0', '#e6c583', '#f3d99c', '#cfa66a', '#efd595', '#dcb879', '#f8e9bf', '#c69a66'];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), v = (y + 1) * 6.5 + Math.sin(x * 3 + z * 2) * .18, k = Math.floor(v), t = v - k;
    c.set(garis[k % 8]).lerp(new Color(garis[(k + 1) % 8]), t * t).multiplyScalar(.5 + .62 * Math.max(0, x * .15 + y * .45 - z * .75 + .25));
    col.push(c.r, c.g, c.b);
  }
  bola.setAttribute('color', new Float32BufferAttribute(col, 3));
  const planet = new Mesh(bola, new MeshBasicMaterial({vertexColors: true, fog: false}));
  const b = new Bld();
  for (const [r0, r1, warna] of [[1.3, 1.55, '#8d7a68'], [1.57, 1.93, '#e9d3a0'], [2.02, 2.28, '#b9a283']]) pita(b, r0, r1, 0, warna, 72);
  const cincin = new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true, side: DoubleSide, fog: false}));
  const saturnus = new Group();
  saturnus.add(planet, cincin);
  saturnus.scale.setScalar(27);
  saturnus.position.set(40, -5, 168);
  saturnus.rotation.set(-.2, 0, -.3);
  // dua bulan kecil
  const bb = new Bld();
  bb.ball('#e8b26a', -58, 30, 170, 5.5, 2); bb.ball('#c9d6ee', -34, 6, 180, 2.4, 1);
  const bulan = new Mesh(panggang(bb.geometry(true), .55, .6), new MeshBasicMaterial({vertexColors: true, fog: false}));
  grup.add(stars, saturnus, bulan);
  return grup;
}

// kapal pengumpul kecil terbuka: anak tampak dari pinggang ke atas
function kapal(mat) {
  const g = new Group(), b = new Bld();
  b.cyl('#f4f7ff', 0, -.2, 0, 1.3, .8, .75, 18); b.cyl('#ff8c1f', 0, -.63, 0, .82, .5, .14, 18); b.torus('#ffd21f', 0, .19, 0, 1.26, .14, PI / 2, 0, TAU, 24);
  b.cone('#ff5a4f', 0, -.1, 1.55, .42, .2, 10); b.rbox('#f4f7ff', 0, -.12, 1.2, .8, .42, .8, .18, 0, 0, 0);
  b.ball('#8ff0ff', 0, .02, 1.62, .17, 1);
  for (const s of [-1, 1]) {
    b.rbox('#35b4ff', s * 1.45, -.25, -.25, 1, .1, .95, .03, 0, s * .25, s * .16);
    b.cyl('#c9d3e6', s * .68, -.28, -1.14, .28, .34, .62, 12, PI / 2); b.cyl('#7ff0ff', s * .68, -.28, -1.47, .2, .2, .06, 12, PI / 2);
    b.ball(s < 0 ? '#ff5a4f' : '#7dffa0', s * 1.93, -.08, -.3, .14, 1);
  }
  g.add(new Mesh(b.geometry(), mat));
  return g;
}

function* rakit(lembut, lambert) {
  const dasar = lantai();
  yield;
  const debu = kerikil();
  yield;
  const latar = angkasa(lembut);
  yield;
  return {dasar, debu, latar, pesawat: kapal(lambert), es: geoEs(), batu: geoBatu(), kilau: geoKilau()};
}

window.KOTA.daftar({
  id: 'saturnus', versi: VERSI,
  siapkan: rakit,
  buat(alat, bahan) {
    let b = bahan;
    if (!b) { const it = rakit(alat.lembut, alat.lambert); let r; do r = it.next(); while (!r.done); b = r.value; }
    const {dasar, debu, latar, pesawat} = b, grup = new Group();
    grup.add(dasar, debu, latar, pesawat);
    const polos = () => alat.sumber.pakai(new MeshBasicMaterial({vertexColors: true, side: DoubleSide}));
    const kEs = alat.kolam(b.es, polos(), N_ES), kBawa = alat.kolam(b.es, polos(), 10), kLepas = alat.kolam(b.es, polos(), LEBIH + 8), kBatu = alat.kolam(b.batu, polos(), N_BATU), kKilau = alat.kolam(b.kilau, polos(), N_ES);
    alat.sumber.pakai(b.es);
    // tempat es dan batu tetap; geseran berselang-seling supaya anak harus berbelok, yang diam pun sesekali dapat
    const POLA = [-6, 0, 5.5, -3, 7, 2.5, -7, 4, -5, 1, 6.5, -1.5];
    const es = Array.from({length: N_ES}, (_, i) => ({a: (i + .5) * TAU / N_ES, o: POLA[i % POLA.length], i: kEs.ambil(), k: kKilau.ambil(), mati: 0, geser: 0}));
    const batu = Array.from({length: N_BATU}, (_, i) => {
      const a = (i + .2) * TAU / N_BATU;
      // jauh dari es terdekat, supaya es tidak tertutup batu
      let o = 0, terbaik = -1;
      for (let c = -7.5; c <= 7.5; c += 2.5) {
        let d = 99;
        for (const e of es) if (Math.abs(wrap(e.a - a)) * JARI < 7) d = Math.min(d, Math.abs(e.o - c));
        const nilai = d + acak(i * 31 + c * 7) * 3;
        if (nilai > terbaik) { terbaik = nilai; o = c; }
      }
      return {a, o, i: kBatu.ambil(), mati: 0, s: .85 + acak(i + 90) * .35, p: acak(i + 40) * TAU};
    });
    const setel = baju(alat);
    R.kid.body.add(setel.g); setel.pasang(true);
    const tombol = tombolPulang();

    let sudut = 0, geser = 0, laju = 0, camGeser = 0, ajak = 4, jejak = 0, rombongan = 0;
    const lepas = [], kedip = new Array(10).fill(0);
    const titik = (a, o) => ({x: Math.sin(a) * (JARI + o), z: Math.cos(a) * (JARI + o)});
    const posisi = () => { const q = titik(sudut, geser); P.x = q.x; P.z = q.z; P.y = 0; P.yaw = sudut + PI / 2; P.vx = P.vy = P.vz = 0; };
    // jarak maju sepanjang cincin dari kapal (negatif = sudah di belakang)
    const depan = q => wrap(q.a - sudut) * JARI;
    const panah = {x: 0, y: 3.4, z: 0};
    function esDepan(jauh = 70) {
      let best = null, d = jauh;
      for (const e of es) if (!e.mati) { const j = depan(e); if (j > 3 && j < d) { d = j; best = e; } }
      return best;
    }
    // lajur terdekat yang tidak berisi es di depan
    function lajurKosong() {
      const dekat = es.filter(e => !e.mati && depan(e) > -1 && depan(e) < 28);
      let x = geser, jarak = 99;
      for (let c = -LAJUR; c <= LAJUR; c += .5) if (Math.abs(c - geser) < jarak && dekat.every(e => Math.abs(e.o + e.geser - c) > 2.8)) { x = c; jarak = Math.abs(c - geser); }
      return x;
    }
    function percik(x, y, z) { for (let i = 0; i < 14; i++) R.parts.emit(i % 2 ? '#ffffff' : '#8fe6ff', x, y, z, Math.cos(i * .9) * 3, 1 + Math.random() * 3, Math.sin(i * .9) * 3, .2, .7, 3); }

    const misi = buatMisiEs({
      lepas(k) {
        const q = titik(sudut, geser);
        lepas.push({i: kLepas.ambil(), x: q.x, y: 2.2, z: q.z, t: 0, vx: (k % 2 ? 1 : -1) * 2});
      },
      lepasSemua() { rombongan = 0; kBawa.kosong(); },
      kedip(k) { kedip[k] = .7; },
      tujuan() { const e = esDepan(); if (!e) return null; const q = titik(e.a, e.o + e.geser); panah.x = q.x; panah.z = q.z; return panah; }
    });

    const taruhEs = (e, t) => {
      const q = titik(e.a, e.o + e.geser), h = TINGGI_ES + (R.reduced ? 0 : Math.sin(t * 2 + e.i) * .18);
      kEs.taruh(e.i, q.x, h, q.z, R.reduced ? e.a + PI / 2 : t * .9 + e.i, 1);
      kKilau.taruh(e.k, q.x + .2, h + 1.25, q.z, e.a + PI / 2, R.reduced ? 1 : .75 + .45 * Math.abs(Math.sin(t * 3 + e.i * 2)));
    };
    const taruhBatu = (q, t) => { const p = titik(q.a, q.o); kBatu.taruh(q.i, p.x, TINGGI_ES - .15, p.z, q.a + PI / 2 + (R.reduced ? 0 : Math.sin(t * .5 + q.p) * .6), q.s); };
    for (const e of es) taruhEs(e, 0);
    for (const q of batu) taruhBatu(q, 0);

    function sentuhan(dt, tarik) {
      const incar = tarik ? esDepan() : null;
      for (const e of es) {
        if (e.mati) {
          // muncul lagi setelah jauh tertinggal di belakang
          if ((e.mati -= dt) <= 0 && depan(e) < -12) { e.mati = 0; e.geser = 0; taruhEs(e, S.t); } else e.mati = Math.max(e.mati, .01);
          continue;
        }
        const d = depan(e);
        // bantuan: es di depan ditarik mendekati lajur kapal
        if (e === incar && d < 30) e.geser += clamp(geser - e.o - e.geser, -7 * dt, 7 * dt);
        if (Math.abs(d) < 1.8 && Math.abs(e.o + e.geser - geser) < 2.3) {
          if (S.dalamMisi && !misi.bolehAmbil()) continue;
          const q = titik(e.a, e.o + e.geser);
          percik(q.x, TINGGI_ES, q.z);
          e.mati = MUNCUL; kEs.taruh(e.i, 0, -30, 0, 0, 0); kKilau.taruh(e.k, 0, -30, 0, 0, 0);
          if (S.dalamMisi) { misi.ambil(); if (rombongan < 10) { rombongan++; kBawa.ambil(); } }
          else tone(880, .18, 'sine', .12, 1320);
        }
      }
      for (const q of batu) {
        if (q.mati) { if ((q.mati -= dt) <= 0 && depan(q) < -12) { q.mati = 0; taruhBatu(q, S.t); } else q.mati = Math.max(q.mati, .01); continue; }
        if (Math.abs(depan(q)) < 1.6 && Math.abs(q.o - geser) < 1.9) {
          // batu hanya terpental pelan; tidak ada yang berkurang
          q.mati = MUNCUL; kBatu.taruh(q.i, 0, -30, 0, 0, 0);
          const p = titik(q.a, q.o);
          for (let i = 0; i < 10; i++) R.parts.emit('#b98a62', p.x, TINGGI_ES, p.z, Math.cos(i) * 4, 1 + (i % 3), Math.sin(i) * 4, .26, .6, 5);
          tone(150, .2, 'sine', .2, 80);
          misi.sentuhBatu();
        }
      }
    }
    // es yang sudah diambil berbaris di kiri-kanan kapal; yang dikembalikan melayang pergi
    function hiasan(dt) {
      const h = P.yaw, fx = Math.sin(h), fz = Math.cos(h);
      while (kBawaTampil > rombongan) kBawa.lepas(--kBawaTampil);
      kBawaTampil = rombongan;
      for (let k = 0; k < rombongan; k++) {
        const s = k % 2 ? 1 : -1, j = k >> 1, sisi = s * (2.2 + j * .68), maju = .3 - j * .12;
        kedip[k] = Math.max(0, kedip[k] - dt);
        const nyala = kedip[k] > 0 ? Math.sin(kedip[k] / .7 * PI) : 0;
        kBawa.taruh(k, P.x + fx * maju - fz * sisi, .35 + nyala * 1.3 + (R.reduced ? 0 : Math.sin(S.t * 3 + k) * .12), P.z + fz * maju + fx * sisi, h, .4 + nyala * .4);
      }
      for (let i = lepas.length - 1; i >= 0; i--) {
        const q = lepas[i];
        q.t += dt; q.y += 4 * dt; q.x += -Math.cos(P.yaw) * q.vx * dt; q.z += Math.sin(P.yaw) * q.vx * dt;
        if (q.t > 2) { kLepas.lepas(q.i); lepas.splice(i, 1); }
        else kLepas.taruh(q.i, q.x, q.y, q.z, q.t * 4, .5 * (1 - q.t / 2));
      }
    }
    let kBawaTampil = 0;

    function kameraLayang(dt, snap) {
      const c = R.camera, potret = c.aspect < .8;
      camGeser = snap ? geser : camGeser + (geser - camGeser) * ease(R.reduced ? 2.5 : 4, dt);
      const mundur = potret ? 14 : 12.5, tinggi = potret ? 9 : 6.8, muka = potret ? 13 : 14;
      // digeser sedikit ke luar lengkung supaya kapal tepat di tengah layar
      const a = titik(sudut - mundur / JARI, camGeser * .8 + 1.3), l = titik(sudut + muka / JARI, camGeser * .55 + 1.1);
      c.position.set(a.x, tinggi, a.z);
      c.lookAt(l.x, .3, l.z);
      latar.rotation.y = Math.atan2(l.x - a.x, l.z - a.z);
    }

    const modus = {
      id: 'layang',
      langkah(dt) {
        const antar = misi.st.tahap === 'kumpul' && S.dalamMisi ? bantuan : 0;
        let arah = input.x;
        // bantuan terakhir: kapal menuju es sendiri
        if (antar === 2) { const e = esDepan(); if (e) arah = clamp((e.o + e.geser - geser) * .6, -1, 1); }
        // jumlahnya sudah cukup dan stik dibiarkan: kapal menghindari es sendiri
        else if (S.dalamMisi && misi.penuh()) arah = clamp((lajurKosong() - geser) * .6, -1, 1);
        laju += (arah * 10 - laju) * ease(8, dt);
        geser = clamp(geser + laju * dt, -LAJUR, LAJUR);
        sudut = wrap(sudut + LAJU / JARI * dt);
        posisi();
        bantuan = misi.pantau(dt, Math.abs(input.x) > .2);
        sentuhan(dt, S.dalamMisi ? bantuan : 0);
        hiasan(dt);
        for (const e of es) if (!e.mati) taruhEs(e, S.t);
        // semburan mesin
        jejak -= dt;
        if (jejak <= 0 && !R.reduced) {
          jejak = .07;
          const fx = Math.sin(P.yaw), fz = Math.cos(P.yaw);
          for (const s of [-.68, .68]) R.parts.emit('#bff4ff', P.x - fx * 1.6 - fz * s, -.28, P.z - fz * 1.6 + fx * s, -fx * 3, 0, -fz * 3, .15, .3);
        }
        // di luar misi: ajak mulai, sesekali
        if (!S.dalamMisi && (ajak -= dt) <= 0 && S.sayT <= 0) { ajak = 16; say('Mau mengumpulkan es? Tekan tombol besar!', '🧊 Tekan tombol!', 1); }
      },
      kamera: kameraLayang,
      pose() {
        const k = R.kid, miring = R.reduced ? 0 : -laju * .025;
        pesawat.position.set(P.x, 0, P.z); pesawat.rotation.set(0, P.yaw, miring, 'YXZ');
        k.g.position.set(P.x, -.55 + (R.reduced ? 0 : Math.sin(S.t * 2) * .03), P.z); k.g.rotation.set(0, P.yaw, miring);
        k.lL.visible = k.lR.visible = false; k.aL.rotation.x = k.aR.rotation.x = -.7;
      },
      panah() {},
      aksi: () => S.dalamMisi ? 'sat_cukup' : 'sat_mulai',
      act() { if (S.dalamMisi) misi.cukup(); else mulaiMisi(misi); },
      batal() {}, darat() {},
      manual: () => true,
      status: () => {
        const e = esDepan(), s = misi.st;
        return {mode: 'terbang', x: P.x, y: P.y, z: P.z, geser, sudut, tahap: S.dalamMisi ? s.tahap : '', jumlah: s.jumlah, target: s.target, bantuan,
          es: e ? {o: e.o + e.geser, d: depan(e)} : null, batu: batu.filter(q => !q.mati && depan(q) > 0 && depan(q) < 30).map(q => ({o: q.o, d: depan(q)}))};
      },
      mulaiMisi() { kBawa.kosong(); rombongan = 0; bantuan = 0; },
      antar() {}
    };
    let bantuan = 0;

    return dasarZona({
      id: 'saturnus', pemandu: 'arci', grup, misi: [misi],
      langit: {bg: LATAR, senja: LATAR, malam: LATAR, dekat: 55, jauh: 190, kubah: latar},
      sesi() { S.mode = 'pesawat'; S.cut = true; sudut = geser = laju = camGeser = 0; posisi(); pasangModus(modus); bintang('🪐', 'Di Saturnus'); stikerPlanet(); },
      masuk() { say('Kita di cincin Saturnus! Cincinnya dari es dan batu.', '🪐 Es dan batu!', 3); },
      halo: () => ({say: 'Kita di cincin Saturnus.', text: '🪐 Saturnus', boleh: () => false}),
      misiUsai() { bintang('🪐', 'Di Saturnus'); ajak = 20; },
      lepas() { misi.lepas(); R.kid.body.remove(setel.g); setel.pasang(false); R.kid.aL.rotation.x = R.kid.aR.rotation.x = 0; R.kid.lL.visible = R.kid.lR.visible = true; tombol.lepas(); }
    });
  }
});

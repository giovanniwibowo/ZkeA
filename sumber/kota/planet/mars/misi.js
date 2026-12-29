// Misi "Es atau Batu?": cari enam benda dengan robot penjelajah, pilah ke wadah yang gambarnya sama.
// Ronde pertama dua jenis (es, batu); sesudah pernah selesai tiga jenis (ditambah besi berkarat).
// Ketiga jenis dibedakan dari BENTUK dan TERANG-GELAP, bukan hanya warna: es = runcing sangat terang,
// batu = bulat tak rata gelap, besi = cincin segi enam berlubang berwarna karat.
import {Mesh,MeshBasicMaterial,IcosahedronGeometry} from 'three';
import {Bld,WORDS,PI,TAU,R,S,P,say,big,tone} from 'kota-inti';
import {progres,catatMain,stikerPlanet,ucapan,tungguSuara} from '../bersama.js';

// ── bentuk benda (dipakai juga untuk gambar di papan wadah dan penanda misi) ──
export function bentukEs(b, x, y, z, s) {
  const tiang = (dx, dz, r, h, c, ujung) => {
    b.cyl(c, x + dx * s, y + h * s / 2, z + dz * s, r * s, r * s, h * s, 6);
    b.cone(ujung, x + dx * s, y + (h + r * 1.1) * s, z + dz * s, r * s, r * 2.2 * s, 6);
  };
  tiang(0, 0, .42, 1.15, '#d4f8ff', '#ffffff');
  tiang(.58, .12, .27, .66, '#86dcff', '#e4fbff');
  tiang(-.54, .2, .29, .8, '#a9e9ff', '#ffffff');
  tiang(.12, -.48, .22, .5, '#6fcdf5', '#d4f8ff');
  b.ball('#ffffff', x - .2 * s, y + 1.2 * s, z + .42 * s, .1 * s, 0);
}
// bongkah tak rata: titik ikosahedron digeser tetap (sama posisinya = sama geserannya, jadi tidak bolong)
export function bongkah(r) {
  const g = new IcosahedronGeometry(r, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .2 * Math.sin(x * 7.3 / r + y * 3.1 / r) * Math.cos(z * 5.7 / r + x * 2.3 / r);
    p.setXYZ(i, x * k, y * k, z * k);
  }
  g.computeVertexNormals();
  return g;
}
export function bentukBatu(b, x, y, z, s) {
  const g = bongkah(.82);
  b.add(g, '#4b3b39', x, y + .55 * s, z, 0, .4, 0, 0, {x: s, y: s * .8, z: s});
  b.add(g, '#5e4b47', x + .62 * s, y + .27 * s, z + .34 * s, .5, 0, 0, 0, {x: s * .46, y: s * .4, z: s * .46});
  for (const [dx, dy, dz, r] of [[-.28, .86, .5, .17], [.3, 1.04, .3, .12], [.08, .52, .76, .13]]) b.ball('#241b1d', x + dx * s, y + dy * s, z + dz * s, r * s, 0, .7);
}
export function bentukBesi(b, x, y, z, s) {
  // cincin segi enam berdiri (seperti mur) dengan lubang besar
  b.torus('#e8862a', x, y + .9 * s, z, .66 * s, .25 * s, 0, 0, TAU, 6);
  b.torus('#8c3f17', x, y + .9 * s, z, .42 * s, .09 * s, 0, 0, TAU, 6);
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + PI / 6; b.ball(i % 2 ? '#ffd9a0' : '#6d3012', x + Math.cos(a) * .58 * s, y + .9 * s + Math.sin(a) * .58 * s, z + .24 * s, .09 * s, 0); }
  b.box('#8c3f17', x, y + .08 * s, z, .9 * s, .16 * s, .5 * s, .04 * s);
}

export const JENIS = [
  {id: 'es', bentuk: bentukEs, dasar: '#bdeeff', tepi: '#ffffff', x: -6, z: -15, ciri: 'Bening, runcing, dan mengilap.', jawab: 'Benar, itu es!', pendek: '🧊 Es!'},
  {id: 'batu', bentuk: bentukBatu, dasar: '#5d5560', tepi: '#8d838f', x: 6, z: -15, ciri: 'Gelap, kasar, dan bulat tidak rata.', jawab: 'Benar, itu batu!', pendek: '🪨 Batu!'},
  {id: 'besi', bentuk: bentukBesi, dasar: '#b5651f', tepi: '#f0a34a', x: 0, z: -21, ciri: 'Berkarat dan ada lubang di tengahnya.', jawab: 'Benar, itu besi berkarat!', pendek: '⚙️ Besi!'}
];
// tempat benda bisa muncul: jauh dari wadah (>= 7) supaya tidak terambil tanpa sengaja
export const TEMPAT = [[-19, -3], [-13, 7], [-3, 13], [10, 10], [20, -1], [17, -13], [21, -24], [-18, -23], [-6, -28], [8, -28], [-24, 11], [4, 23], [-15, 19], [23, 15]];

// wadah: baki rendah + papan besar bergambar benda yang sama
const SELA = 3.4;
// papan dilewati kamera dari atas, tidak ditembus
export const PAPAN_GAMBAR = () => JENIS.map(j => ({x0: j.x - 1.9, x1: j.x + 1.9, z0: j.z - SELA - .3, z1: j.z - SELA + .5, y0: 2, y1: 4.8, cam: true}));
export function bentukWadah(b, q) {
  const {x, z} = q;
  b.cyl(q.tepi, x, .06, z, 3, 3.2, .12, 24); b.cyl(q.dasar, x, .14, z, 2.55, 2.55, .06, 24); b.torus(q.tepi, x, .24, z, 2.75, .22, PI / 2, 0, TAU, 24);
  const pz = z - SELA;
  for (const s of [-1.3, 1.3]) b.cyl('#e8edf7', x + s, 1.2, pz, .11, .11, 2.4, 8);
  b.box(q.tepi, x, 3.35, pz - .12, 3.7, 2.7, .2, .3);
  b.box(q.id === 'es' ? '#1d4f8c' : q.id === 'batu' ? '#f2e9dc' : '#fff1d6', x, 3.35, pz, 3.3, 2.3, .1, .2);
  q.bentuk(b, x, 2.35, pz + .42, 1.12);
}

function goyang(alat, bag) {
  const t = alat.waktu();
  for (let i = 0; i < bag.benda.length; i++) {
    const q = bag.benda[i];
    if (q.selesai || q.dibawa) continue;
    bag.kolam[q.warna].taruh(q.i, q.x, .12 + Math.abs(Math.sin(t * 2.2 + i)) * .16, q.z, bag.diam ? 0 : Math.sin(t * .8 + i) * .5);
    bag.alas.taruh(i, q.x, .1, q.z, t * .5);
  }
}

const AJAK = 'Cari benda, lalu pilah. Ikuti panah.';
function langkahAntar(i, bag, wadah, suara) {
  return {
    ronde: 1 + Math.floor(i / 2), jenis: 'antar', benda: {x: 0, z: 0, warna: 'es'}, tujuan: wadah, r: 3, sabar: 60, tunjukBenar: i === 0, sesudah: 1.2,
    // perintah diucapkan di saatMulai supaya bisa ditunggu sampai selesai
    say: '', text: `🔎 Benda ${i + 1} dari 6`,
    bantu: null, puji: null, q: null, perintah: '', tunda: '',
    // tujuan selalu benda terdekat yang belum dipilah, jadi anak bebas memilih urutan
    cari() {
      if (this.q && this.q.dibawa) return;
      let best = 1e9;
      for (const q of bag.benda) if (!q.selesai) {
        const d = (q.x - P.x) ** 2 + (q.z - P.z) ** 2;
        if (d < best) { best = d; this.q = q; }
      }
      const q = this.q;
      this.benda.x = q.x; this.benda.z = q.z; this.benda.warna = q.warna;
    },
    saatMulai() {
      this.q = null; this.cari();
      this.bantu = ['Ikuti panah ke benda yang bersinar.', 'Dekati benda di dalam lingkaran kuning.', 'Itu dia. Jalan ke sana, ya.'];
      this.tunda = ''; this.perintah = i ? 'Cari benda berikutnya.' : 'Ayo cari benda, lalu pilah. Ikuti panah.';
      suara.ucap(this.perintah, this.text, 2);
      this.perintah = i ? AJAK : this.perintah;
    },
    langkah(dt) {
      this.cari();
      // balon selalu mengulang perintah yang sedang berlaku, bukan pujian atau teguran terakhir
      S.hintSay = this.perintah; S.hintSiapa = 'moko';
      if (!suara.sibuk(dt) && this.tunda) { say(this.tunda, '🤔 Wadah mana?', 2); this.tunda = ''; }
    },
    ambil(alat) {
      const q = this.q, j = JENIS.find(k => k.id === q.warna);
      q.dibawa = true;
      bag.alas.taruh(bag.benda.indexOf(q), 0, -9, 0, 0, 0);
      tone(420, .25, 'sine', .14, 900);
      this.perintah = j.ciri + ' Wadah mana?';
      // perintah ronde belum selesai terdengar: ciri benda menyusul
      if (suara.sibuk()) this.tunda = this.perintah;
      else { S.sayT = 0; S.queue = null; say(this.perintah, '🤔 Wadah mana?', 2); }
      this.bantu = ['Cari papan dengan gambar yang sama.', j.ciri + ' Samakan dengan gambar di papan.', 'Ikuti panah. Itu wadahnya.'];
      this.text = '🤔 Wadah mana?';
    },
    bawa(x, z, h, alat) { bag.kolam[this.q.warna].taruh(this.q.i, x, P.y + 3.3, z, h, .72); },
    kembali() {
      this.q.dibawa = false; goyang({waktu: () => 0}, bag);
      this.perintah = AJAK; this.tunda = ''; suara.henti();
      // langsung terdengar; petunjuk dari mesin misi menyusul sesudahnya
      S.sayT = 0; S.queue = null;
      say('Belum sama. Lihat bentuk dan warnanya.', 'Belum sama', 2);
    },
    taruh(t, alat) {
      const q = this.q, j = JENIS.find(k => k.id === q.warna), n = bag.isi[q.warna]++;
      q.selesai = true; q.dibawa = false; this.tunda = ''; suara.henti();
      bag.kolam[q.warna].taruh(q.i, t.x + (n % 3 - 1) * 1.3 + (n > 2 ? .6 : 0), .2, t.z + (n > 2 ? 1 : -.2), 0, .72);
      alat.kembangApi(t.x, 3, t.z);
      big(String(n + 1)); tone(560 + i * 70, .25, 'square', .08);
      this.puji = {say: j.jawab + ' ' + WORDS[n] + '!', text: j.pendek};
    }
  };
}

// bagian yang dibuat sekali bersama zona
export function buatMisiPilah(diam) {
  const suara = ucapan();
  let ulang = null;
  const misi = {
    id: 'pilah', ikon: 'mars_pilah', kendaraan: 'robot',
    penanda: {x: -5, z: -5, bentuk(b) { bentukEs(b, -.42, -.55, 0, .62); bentukBatu(b, .55, -.55, 0, .6); }},
    mulai: {x: 0, z: -6, h: PI},
    ajakan: {say: 'Mau memilah es dan batu? Tekan tombol besar!', text: 'Es atau batu?'},
    selesai: {say: '', text: ''},
    pasang(b, alat) {
      const kolam = {};
      for (const j of JENIS) {
        const g = new Bld(); j.bentuk(g, 0, 0, 0, 1);
        kolam[j.id] = alat.kolam(g.geometry(), alat.lambert, 3);
      }
      const cincin = new Bld();
      cincin.torus('#ffe34d', 0, 0, 0, 1.25, .11, PI / 2, 0, TAU, 20);
      for (let k = 0; k < 4; k++) cincin.ball('#ffffff', Math.cos(k * PI / 2) * 1.25, .05, Math.sin(k * PI / 2) * 1.25, .17, 0);
      const alas = alat.kolam(cincin.geometry(), alat.sumber.pakai(new MeshBasicMaterial({vertexColors: true})), 6);
      for (let k = 0; k < 6; k++) { alas.ambil(); alas.taruh(k, 0, -9, 0, 0, 0); }
      // wadah es dan batu selalu ada; wadah besi muncul sejak ronde tiga jenis
      for (const j of JENIS.slice(0, 2)) bentukWadah(b, j);
      const tiga = new Bld(); bentukWadah(tiga, JENIS[2]);
      const wadahBesi = new Mesh(tiga.geometry(), alat.lambert);
      wadahBesi.visible = progres().main.mars > 0;
      alat.tambah(wadahBesi);
      return {kolam, alas, wadahBesi, benda: [], isi: {es: 0, batu: 0, besi: 0}, jadi: false, diam};
    },
    siapkan(acak, alat, bag) {
      if (!ulang) {
        ulang = () => { if (S.dalamMisi) suara.tahan(S.hintSay); };
        R.ui.say.addEventListener('click', ulang);
      }
      const tiga = progres().main.mars > 0, jenis = tiga ? ['es', 'es', 'batu', 'batu', 'besi', 'besi'] : ['es', 'es', 'es', 'batu', 'batu', 'batu'];
      for (const k in bag.kolam) bag.kolam[k].kosong();
      bag.benda.length = 0; bag.isi = {es: 0, batu: 0, besi: 0}; bag.jadi = false;
      bag.wadahBesi.visible = tiga;
      const sisa = TEMPAT.slice(), urut = jenis.slice();
      for (let i = urut.length - 1; i > 0; i--) { const j = acak(i + 1), t = urut[i]; urut[i] = urut[j]; urut[j] = t; }
      for (const warna of urut) {
        const [x, z] = sisa.splice(acak(sisa.length), 1)[0];
        bag.benda.push({x, z, warna, i: bag.kolam[warna].ambil(), dibawa: false, selesai: false});
      }
      goyang(alat, bag);
      this.selesai = tiga
        ? {say: 'Hebat! Es, batu, dan besi sudah dipilah. Mars merah karena karat besi.', text: '🔴 Sudah dipilah!'}
        : {say: 'Hebat! Es dan batu sudah dipilah. Ternyata di Mars ada es!', text: '🧊 Ada es di Mars!'};
      const wadah = JENIS.slice(0, tiga ? 3 : 2).map(j => ({x: j.x, z: j.z, warna: j.id}));
      return urut.map((q, i) => langkahAntar(i, bag, wadah, suara));
    },
    langkah: (dt, alat, bag) => { tungguSuara(dt); goyang(alat, bag); },
    // kembang api selesai lalu wadah tetap terisi sebagai hadiah
    pesta(dt, t, alat, bag) { bag.jadi = true; },
    // 3 bintang hanya bila mandiri tanpa salah; selebihnya 2, sama dengan anak diam (mencoba tidak pernah lebih rugi)
    rekor(bintang) {
      const m = window.KOTA.state.mission;
      catatMain('mars', bintang === 3 && !(m && m.tolong) ? 3 : 2); stikerPlanet();
    },
    lepas() { suara.henti(); if (ulang) R.ui.say.removeEventListener('click', ulang); ulang = null; },
    bereskan(alat, bag) {
      bag.alas && [0, 1, 2, 3, 4, 5].forEach(k => bag.alas.taruh(k, 0, -9, 0, 0, 0));
      if (bag.jadi) { bag.jadi = false; return; }
      for (const k in bag.kolam) bag.kolam[k].kosong();
      bag.benda.length = 0;
      bag.wadahBesi.visible = progres().main.mars > 0;
    }
  };
  return misi;
}

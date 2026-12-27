// Dua misi Bulan di atas mesin misi umum: Batu Bulan (hitung 5) dan Panel Surya (cocokkan bentuk)
import {Mesh,MeshBasicMaterial} from 'three';
import {Bld,WORDS,PI,TAU,P,say,big,tone} from 'kota-inti';

// ── Batu Bulan ──
const TEMPAT = [[-14, 1], [-10, -16], [-2, 18], [13, 4], [12, -14], [4, 27], [-17, 21], [28, -10], [-28, 3], [24, 20]];
function batuGeo() {
  const b = new Bld();
  b.ball('#7f7ab8', 0, .42, 0, .55, 0, .8); b.ball('#a49ee0', .3, .3, .2, .3, 0); b.ball('#6ff2ff', -.1, .8, .12, .14, 0);
  b.torus('#ffd21f', 0, .06, 0, .9, .07, PI / 2, 0, TAU, 18);
  return b.geometry();
}
function goyang(alat, bag) {
  for (let i = 0; i < bag.batu.length; i++) { const q = bag.batu[i]; if (!q.ambil) bag.kolam.taruh(q.i, q.x, Math.abs(Math.sin(alat.waktu() * 2.4 + i)) * .18, q.z, alat.waktu() * .6 + i); }
}
const KATA = n => WORDS[n - 1].toLowerCase();
function cari(i, n) {
  return {ronde: 1 + Math.floor(i * 3 / n), jenis: 'pergi', x: 0, z: 0, r: 1.8, rem: false, tunjuk: {x: 0, z: 0, y: 3.4},
    say: i ? '' : `Ayo kumpulkan ${KATA(n)} batu Bulan! Ikuti panah.`, text: i ? `Cari lagi! ${i}/${n}` : '🪨 Cari batu!',
    bantu: ['Ikuti panah kuning, ya.', 'Jalan ke batu yang bersinar.', 'Itu dia batunya. Dekati, ya.'],
    saatMulai(alat, bag) { this.bag = bag; this.langkah(); },
    // tujuan selalu batu terdekat yang belum diambil, jadi anak bebas memilih urutan
    langkah() {
      let best = 1e9;
      for (const q of this.bag.batu) if (!q.ambil) { const d = (q.x - P.x) ** 2 + (q.z - P.z) ** 2; if (d < best) { best = d; this.x = this.tunjuk.x = q.x; this.z = this.tunjuk.z = q.z; this.kena = q; } }
    },
    saatSelesai(alat, bag) {
      const q = this.kena;
      q.ambil = true; bag.kolam.lepas(q.i);
      for (let k = 0; k < 16; k++) alat.partikel(k % 2 ? '#6ff2ff' : '#ffd21f', q.x, .8, q.z, Math.cos(k) * 3, 2 + Math.random() * 3, Math.sin(k) * 3, .18, .9, 6);
      big(String(i + 1)); tone(520 + i * 80, .22, 'square', .08);
    },
    // hitungan diucapkan sesudah panduan selesai (aturan mesin misi)
    puji: {say: WORDS[i] + '!', text: WORDS[i] + '!'}, sesudah: 1.2};
}
export const batu = {
  id: 'batu', ikon: 'batu', kendaraan: null,
  penanda: {x: -9, z: -1, bentuk(b) { b.ball('#8c86c8', 0, -.05, 0, .62, 0, .8); b.ball('#b7b2e8', .35, .2, .3, .28, 0); }},
  mulai: {x: -9, z: 1.5, h: PI},
  ajakan: {say: 'Mau mencari batu Bulan? Tekan tombol besar!', text: 'Cari batu!'},
  selesai: {say: '', text: ''},
  pasang(b, alat) { return {kolam: alat.kolam(batuGeo(), alat.lambert, 5), batu: []}; },
  siapkan(acak, alat, bag) {
    const sisa = TEMPAT.slice();
    bag.kolam.kosong(); bag.batu.length = 0;
    // jumlahnya berganti tiap main: 3, 4, atau 5
    const n = 3 + acak(3), kata = KATA(n), Kata = WORDS[n - 1];
    this.selesai = {say: `Hebat! ${Kata} batu Bulan terkumpul. Astronot juga membawa batu dari Bulan untuk dipelajari.`, text: `🪨 ${Kata} batu!`};
    for (let i = 0; i < n; i++) { const [x, z] = sisa.splice(acak(sisa.length), 1)[0]; bag.batu.push({x, z, i: bag.kolam.ambil(), ambil: false}); }
    goyang(alat, bag);
    return Array.from({length: n}, (_, i) => cari(i, n)).concat({ronde: 3, jenis: 'pilih', opsi: alat.angkaDekat(n, 3), benar: n, say: 'Ada berapa batu yang kamu kumpulkan?', text: 'Ada berapa?',
      bantu: ['Ingat hitungan tadi, ya.', `Titik di balon menunjukkan jumlahnya. Cari yang titiknya ${kata}.`, `Yang ini, ${kata}!`],
      puji: {say: `Betul! Ada ${kata} batu.`, text: `👍 ${n}!`}, sesudah: 2});
  },
  langkah: (dt, alat, bag) => goyang(alat, bag),
  bereskan(alat, bag) { bag.kolam.kosong(); bag.batu.length = 0; }
};

// ── Panel Surya ──
const BENTUK = [{id: 'bulat', nama: 'bulat', c: '#ff5a4f', seg: 20, ry: 0}, {id: 'segitiga', nama: 'segitiga', c: '#ffd21f', seg: 3, ry: PI}, {id: 'kotak', nama: 'kotak', c: '#35b4ff', seg: 4, ry: PI / 4}];
const AWAL = [12, 19, 26].map(x => ({x, z: -7})), SLOT = [12, 19, 26].map(x => ({x, z: -17}));
const bentuk = (b, q, x, y, z, r, tebal) => b.cyl(q.c, x, y, z, r, r, tebal, q.seg, 0, q.ry);
function panelGeo(q) {
  const b = new Bld();
  b.cyl('#8b96ad', 0, .5, 0, .1, .14, 1, 8); b.cyl('#c9d3e6', 0, .06, 0, .55, .65, .12, 12);
  b.rbox('#2457c5', 0, 1.2, 0, 2.1, .14, 1.3, .04, .45, 0, 0); for (const x of [-.5, .5]) b.rbox('#bfe9ff', x, 1.285, .01, .06, .02, 1.25, 0, .45, 0, 0);
  // lambang bentuk berdiri di atas panel
  b.cyl('#ffffff', 0, 2.2, -.3, .66, .66, .1, 20, PI / 2);
  // dua muka: saat dibawa, kamera melihat panel dari belakang
  for (const z of [-.22, -.38]) b.cyl(q.c, 0, 2.2, z, .48, .48, .12, q.seg, PI / 2, q.id === 'segitiga' ? PI : q.id === 'kotak' ? PI / 4 : 0);
  return b.geometry();
}
function lampu() {
  const b = new Bld();
  for (const x of [-2.6, 2.6]) b.box('#fff27a', 20 + x, 1.9, -23.3, 1.16, 1.06, .42, .25);
  b.box('#fff27a', 20, 1.7, -22.25, .96, 1.06, .12, .2); b.ball('#fff27a', 20, 5.2, -27, .8, 1);
  for (let i = 0; i < 10; i++) b.ball('#fff6a8', 20 + Math.cos(i * TAU / 10) * 5.6, .3, -27 + Math.sin(i * TAU / 10) * 5.6, .28, 1);
  return new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true, fog: false}));
}
function antar(n, q, dari, slots, taruhDi) {
  const benda = {x: dari.x, z: dari.z, warna: q.id};
  return {ronde: n + 1, jenis: 'antar', benda, tujuan: slots, r: 2.6, tunjukBenar: n === 0,
    say: (n ? 'Sekarang panel ' : 'Matahari memberi listrik lewat panel surya. Bawa panel ') + q.nama + (n ? '. Antar ke bentuk yang sama.' : ' ke gambar ' + q.nama + '.'),
    text: `Panel ${q.nama}`,
    bantu: ['Ambil panelnya, lalu cari bentuk yang sama.', `Cari gambar ${q.nama} di tanah.`, `Ikuti panah. Itu tempat ${q.nama}.`],
    ambil() { tone(420, .25, 'sine', .14, 900); },
    bawa(x, z, h, alat, bag) { taruhDi(bag, q, x, P.y + 1.5, z, h, .8); },
    kembali(t, alat, bag) { taruhDi(bag, q, benda.x, 0, benda.z, 0, 1); say('Bentuknya belum sama. Coba lagi, ya.', 'Belum sama', 2); },
    taruh(t, alat, bag) { taruhDi(bag, q, t.x, 0, t.z, 0, 1); alat.kembangApi(t.x, 2.5, t.z); },
    puji: {say: `${WORDS[n]} panel terpasang!`, text: `⚡ ${n + 1}!`}, sesudah: 1.8};
}
const taruhDi = (bag, q, x, y, z, ry, s) => bag.panel[BENTUK.indexOf(q)].taruh(0, x, y, z, ry, s);
export const panel = {
  id: 'panel', ikon: 'panel', kendaraan: null,
  penanda: {x: 10, z: -1, bentuk(b) { b.rbox('#2457c5', 0, -.05, 0, 1.5, .12, .9, .03, .6, 0, 0); b.ball('#ffd21f', .5, .55, 0, .28, 1); }},
  mulai: {x: 12, z: -1, h: PI},
  ajakan: {say: 'Mau memasang panel surya? Tekan tombol besar!', text: 'Pasang panel!'},
  selesai: {say: 'Lampu markas menyala! Matahari memberi listrik.', text: '💡 Menyala!'},
  pasang(b, alat) {
    BENTUK.forEach((q, i) => { bentuk(b, q, SLOT[i].x, .05, SLOT[i].z, 2, .06); bentuk(b, {...q, c: '#eef0f8'}, SLOT[i].x, .075, SLOT[i].z, 1.35, .04); bentuk(b, q, SLOT[i].x, .1, SLOT[i].z, .7, .02); });
    const nyala = lampu();
    nyala.visible = false; alat.tambah(nyala);
    const kolam = BENTUK.map(q => alat.kolam(panelGeo(q), alat.lambert, 1));
    return {panel: kolam, nyala};
  },
  siapkan(acak, alat, bag) {
    const kocok = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = acak(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
    const urut = kocok(BENTUK), awal = kocok(AWAL);
    // gambar di tanah tetap; urutan panel dan tempat mulainya yang diacak
    const slots = SLOT.map((s, i) => ({x: s.x, z: s.z, warna: BENTUK[i].id}));
    bag.nyala.visible = false;
    urut.forEach((q, i) => { bag.panel[BENTUK.indexOf(q)].ambil(); taruhDi(bag, q, awal[i].x, 0, awal[i].z, 0, 1); });
    return urut.map((q, i) => antar(i, q, awal[i], slots, taruhDi)).concat({ronde: 3, jenis: 'tunggu', t: 2.5, say: 'Lihat! Lampu markas menyala.', text: '💡 Menyala!',
      saatMulai(al) { bag.nyala.visible = true; bag.jadi = true; al.nada(392, 1, 'sine', .12, 784); al.kembangApi(20, 6, -25); }});
  },
  bereskan(alat, bag) {
    // selesai: panel dan lampu tetap menyala sebagai hadiah; keluar di tengah jalan: semua dibereskan
    if (bag.jadi) { bag.jadi = false; return; }
    for (const k of bag.panel) k.kosong();
    bag.nyala.visible = false;
  }
};

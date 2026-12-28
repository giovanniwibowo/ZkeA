// Daftar zona, muat skrip, pasang, lepas, dan pindah. Hanya satu zona yang hidup pada satu waktu.
import {Group,Mesh} from 'three';
import {Bld,kosongkanCache} from '../geo.js';
import {R,S,cam,masukZona} from './keadaan.js';
import {buatSumber} from './sumber.js';
import {buatGrid} from './tabrak.js';
import {makeKolam} from './kolam.js';
import {buatAlat,pasangPenanda,batal,M,mulaiSesiMisi} from './misi.js';
import {flash} from './hud.js';
import {stepCamera} from './kamera.js';
import {buangJendela} from './mutu.js';

/* global VERSI */
const daftar = {};
export function daftarkan(def) {
  // bundel dari rilis lain ditolak: kota tetap utuh, zona dianggap gagal dimuat
  if (def.versi !== undefined && def.versi !== VERSI) return false;
  daftar[def.id] = def; return true;
}
// nama berkas berasal dari daftar tetap, tidak pernah dari URL atau penyimpanan
const BERKAS = {bulan: 'bulan.js', jelajah: 'jelajah.js', uji: 'zona-uji.js', tatasurya: 'tatasurya.js'};
// planet lain: nama berkas = id, hanya huruf kecil; dipanggil bundel planet dengan id dari daftarnya sendiri
export function tambahBerkas(id) { if (/^[a-z]{3,12}$/.test(id) && !Object.prototype.hasOwnProperty.call(BERKAS, id)) BERKAS[id] = id + '.js'; }
// paket: isi tambahan untuk zona yang sudah ada (mis. kawasan dan pesawat untuk kota)
export const paket = {};
export function daftarkanPaket(def) {
  if (def.versi !== VERSI) return false;
  paket[def.id] = def; return true;
}
const ada = id => !!(daftar[id] || paket[id]);
const muatan = {};
// berkas yang pernah gagal diminta ulang dengan alamat baru, supaya salinan basi di cache tidak terulang
const pernahGagal = {};
export function muat(id) {
  if (ada(id)) return Promise.resolve(id);
  if (!Object.prototype.hasOwnProperty.call(BERKAS, id)) return Promise.reject(new Error('zona'));
  return muatan[id] || (muatan[id] = new Promise((ok, no) => {
    const s = document.createElement('script');
    let selesai = false;
    const akhir = berhasil => {
      if (selesai) return;
      selesai = true; clearTimeout(t); delete muatan[id];
      if (berhasil) ok(id); else { pernahGagal[id] = true; s.remove(); no(new Error(BERKAS[id])); }
    };
    const t = setTimeout(() => akhir(false), 15000);
    s.src = BERKAS[id] + '?v=' + VERSI + (pernahGagal[id] ? '&u=' + Date.now() : '');
    s.onload = () => akhir(ada(id));
    s.onerror = () => akhir(false);
    document.head.appendChild(s);
  }));
}

// slot bayangan: 0 anak, 1 mobil, sisanya dipinjam zona
export const SLOT = 40;
let pakai = 2;
export const bayang = {ambil: () => pakai < SLOT ? pakai++ : SLOT - 1};
export const sumber = buatSumber();

export function pasang(id, bahan) {
  pakai = 2;
  const grup = new Group();
  const alat = buatAlat({
    lambert: R.lambert, lembut: R.lembut, bayang, sumber,
    kolam: (geometri, material, n) => { const k = makeKolam(geometri, material, n); grup.add(k.mesh); return k; },
    tambah: obj => { grup.add(obj); return obj; },
    bayangan: (i, x, y, z, w, d, ry) => R.blobs.set(i, x, y, z, w, d, ry)
  });
  const z = daftar[id].buat(alat, bahan);
  z.alat = alat; alat.zona = z; alat.padat = z.padat;
  z.bag = {}; z.penanda = []; z.darat = [];
  // salinan, supaya paket boleh menambah tanpa mengubah daftar asli
  z.misi = z.misi.slice(); z.sapaan = z.sapaan.slice();
  // benda diam semua misi digabung menjadi satu geometri
  const b = new Bld();
  for (const def of z.misi) { z.bag[def.id] = (def.pasang && def.pasang(b, alat)) || {}; z.penanda.push({def, g: pasangPenanda(alat, def)}); }
  if (b.p.length) grup.add(new Mesh(b.geometry(), R.lambert));
  z.grup.add(grup); z.milikMisi = grup;
  // benda yang harus dihindari kamera
  z.occ = z.padat.filter(s => s.cam && s.y1 > 1.6).concat(z.lis);
  z.sel = buatGrid(z.padat);
  sumber.pohon(z.grup);
  kosongkanCache();
  R.scene.add(z.grup);
  R.zona = z;
  return z;
}
// menambah misi/sapaan ke zona yang sudah terpasang (dipakai paket)
export function tambahMisi(def) {
  const z = R.zona, b = new Bld();
  if (z.misi.some(m => m.id === def.id)) return;
  z.bag[def.id] = (def.pasang && def.pasang(b, z.alat)) || {};
  z.misi.push(def); z.penanda.push({def, g: pasangPenanda(z.alat, def)});
  if (b.p.length) z.milikMisi.add(new Mesh(b.geometry(), R.lambert));
  sumber.pohon(z.milikMisi);
  kosongkanCache();
}
export function tambahSapaan(daftarSapaan) { R.zona.sapaan.push(...daftarSapaan); }
// bagian berat zona (bila zona menyediakannya) dirakit bertahap; hasilnya diberikan ke pasang()
pasang.bertahap = function* (id) {
  const d = daftar[id];
  if (!d.siapkan) return;
  const it = d.siapkan(R.lembut, R.lambert);
  for (;;) {
    const t = performance.now();
    let r;
    do r = it.next(); while (!r.done && performance.now() - t < 6);
    if (r.done) return r.value;
    yield;
  }
};
// zona tanpa isi selama perjalanan, ketika tidak ada zona yang hidup di GPU
export function pasangKosong() {
  const diam = () => {}, tujuan = {x: 0, y: 0, z: 0, tampil: false};
  R.zona = {id: 'angkasa', grup: new Group(), kendaraan: [], penanda: [], misi: [], sapaan: [], padat: [], occ: [], pudar: [],
    landasan: {x: 0, z: 0, turun: 6, parkir: {x: 0, z: 0, h: 0}}, langit: {tetap: true, kubah: {position: {copy: diam}}},
    tanah: () => 0, langkah: diam, gambar: diam, tampil: diam, lepas: diam, tujuan: () => tujuan};
}
// unggah geometri, tekstur, dan shader zona beberapa benda per gambar, ke area gambar berukuran nol (tidak terlihat)
export function* pemanas() {
  const z = R.zona, semua = [];
  z.grup.traverse(n => { if (n.geometry) semua.push(n); });
  for (let i = 0; i < semua.length; i += 3) {
    if (R.zona !== z) return;
    const lihat = semua.map(m => m.visible), culled = semua.map(m => m.frustumCulled), grup = z.grup.visible;
    z.grup.visible = true;
    semua.forEach((m, j) => { m.visible = j >= i && j < i + 3; m.frustumCulled = false; });
    R.renderer.setScissorTest(true); R.renderer.setScissor(0, 0, 0, 0);
    R.renderer.render(R.scene, R.camera);
    R.renderer.setScissorTest(false);
    semua.forEach((m, j) => { m.visible = lihat[j]; m.frustumCulled = culled[j]; });
    z.grup.visible = grup;
    yield;
  }
}
// shader yang sudah dikompilasi ditahan (jumlahnya tetap, sekitar dua puluh): kompilasi ulang tiap pindah zona membuat layar tersendat
export function tahanProgram() {
  for (const p of (R.renderer && R.renderer.info.programs) || []) if (!p.ditahan) { p.ditahan = true; p.usedTimes++; }
}
export function lepas() {
  const z = R.zona;
  if (!z) return;
  tahanProgram();
  batal(true);
  if (R.modus) R.modus.batal();
  if (z.keluar) z.keluar();
  R.scene.remove(z.grup);
  z.lepas();
  sumber.lepas();
  for (let i = 1; i < SLOT; i++) R.blobs.set(i, 0, -5, 0, 0);
  R.parts.clear();
  R.zona = null;
}
export function terapkanLangit() {
  const L = R.zona.langit;
  R.scene.background.set(L.bg); R.scene.fog.color.set(L.bg); R.scene.fog.near = L.dekat; R.scene.fog.far = L.jauh;
}
// pindah zona di balik kilat layar
// kamera sesaat setelah mulai atau pindah: zona yang langsung terbang memakai kameranya sendiri
export const kameraAwal = () => { if (S.mode === 'pesawat') R.modus.kamera(0, true); else stepCamera(0, 0, 0, true); };
export function masuk(id, bahan) {
  const dari = R.zona && R.zona.id;
  if (dari === id) return;
  if (R.zona) flash();
  lepas();
  pasang(id, bahan);
  masukZona(); mulaiSesiMisi();
  if (R.zona.sesi) R.zona.sesi();
  terapkanLangit();
  R.rocket.g.position.set(R.zona.landasan.x, 0, R.zona.landasan.z);
  if (R.zona.masuk) R.zona.masuk(dari);
  kameraAwal();
  buangJendela();
}
export function pindah(id) {
  return muat(id).then(() => { if (R.running && S.mode !== 'rocket') masuk(id); });
}

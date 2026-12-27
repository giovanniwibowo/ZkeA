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
const BERKAS = {bulan: 'bulan.js', uji: 'zona-uji.js'};
const muatan = {};
export function muat(id) {
  if (daftar[id]) return Promise.resolve(id);
  if (!Object.prototype.hasOwnProperty.call(BERKAS, id)) return Promise.reject(new Error('zona'));
  return muatan[id] || (muatan[id] = new Promise((ok, no) => {
    const s = document.createElement('script');
    let selesai = false;
    const akhir = berhasil => {
      if (selesai) return;
      selesai = true; clearTimeout(t); delete muatan[id];
      if (berhasil) ok(id); else { s.remove(); no(new Error(BERKAS[id])); }
    };
    const t = setTimeout(() => akhir(false), 15000);
    s.src = BERKAS[id] + '?v=' + VERSI;
    s.onload = () => akhir(!!daftar[id]);
    s.onerror = () => akhir(false);
    document.head.appendChild(s);
  }));
}

// slot bayangan: 0 anak, 1 mobil, sisanya dipinjam zona
export const SLOT = 40;
let pakai = 2;
export const bayang = {ambil: () => pakai < SLOT ? pakai++ : SLOT - 1};
export const sumber = buatSumber();

export function pasang(id) {
  pakai = 2;
  const grup = new Group();
  const alat = buatAlat({
    lambert: R.lambert, lembut: R.lembut, bayang, sumber,
    kolam: (geometri, material, n) => { const k = makeKolam(geometri, material, n); grup.add(k.mesh); return k; },
    tambah: obj => { grup.add(obj); return obj; },
    bayangan: (i, x, y, z, w, d, ry) => R.blobs.set(i, x, y, z, w, d, ry)
  });
  const z = daftar[id].buat(alat);
  z.alat = alat; alat.zona = z; alat.padat = z.padat;
  z.bag = {}; z.penanda = [];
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
export function lepas() {
  const z = R.zona;
  if (!z) return;
  batal(true);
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
export function masuk(id) {
  const dari = R.zona && R.zona.id;
  if (dari === id) return;
  if (R.zona) flash();
  lepas();
  pasang(id);
  masukZona(); mulaiSesiMisi();
  if (R.zona.sesi) R.zona.sesi();
  terapkanLangit();
  R.rocket.g.position.set(R.zona.landasan.x, 0, R.zona.landasan.z);
  if (R.zona.masuk) R.zona.masuk(dari);
  stepCamera(0, 0, 0, true);
  buangJendela();
}
export function pindah(id) {
  return muat(id).then(() => { if (R.running && S.mode !== 'rocket') masuk(id); });
}

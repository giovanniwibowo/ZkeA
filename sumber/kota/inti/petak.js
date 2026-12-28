// Kawasan (petak): paket dimuat di latar, dirakit bertahap, lalu gerbangnya dibuka.
// Data dan tabrakan berlaku untuk seluruh peta; hanya gambar rinci yang mengikuti jarak.
import {Group,Mesh,MeshLambertMaterial} from 'three';
import {Bld,starGeometry,kosongkanCache} from '../geo.js';
import {shadowBatch} from '../kota/bangun.js';
import {R,S,P,C,input} from './keadaan.js';
import {muat,paket,sumber} from './zona.js';
import {buatGrid,dekat as benda,hit,jagaDarat,pushOut} from './tabrak.js';
import {R_KID} from './gerak.js';
import {makeKolam} from './kolam.js';
import {tembus} from './tembus.js';
import {buatRute} from './rute.js';
import {say,chatter} from './suara.js';

const MASUK = 20, KELUAR = 28, BEDA = 6;
const NAMA = 'jelajah';
export const petakDekat = () => (R.zona && R.zona.petak && R.zona.petak.dekat) ? [R.zona.petak.dekat] : [];
// jarak ke daratan utama petak (kotak pertama); koridor tidak dihitung
function jarak(d) {
  const a = d.darat[0];
  return Math.hypot(Math.max(a.x0 - P.x, 0, P.x - a.x1), Math.max(a.z0 - P.z, 0, P.z - a.z1));
}
// unggah ke GPU satu benda per kali, ke area gambar berukuran nol
function unggah(obj) {
  const r = R.renderer;
  if (!r || R.lost) return;
  const v = obj.visible, c = obj.frustumCulled;
  obj.visible = true; obj.frustumCulled = false;
  r.setScissorTest(true); r.setScissor(0, 0, 0, 0); r.render(R.scene, R.camera); r.setScissorTest(false);
  obj.visible = v; obj.frustumCulled = c;
}

export function buatPetak(zona, {grup, alat, gerbang}) {
  let it = null, t = 0, list = [], dekat = '', waktuKabar = 0, pesawat = null, bintang = null, bintangMesh = null, mati = false, dipalang = false;
  const api = {fase: 'tunggu', dekat: '', bantu: 0}, rute = buatRute(), jangkar = {x: 0, z: 0, t: 0, macet: 0, lx: 0, lz: 0, bantu: 0, pandu: 0};
  const diLuar = () => Math.max(Math.abs(P.x), Math.abs(P.z)) > 32.6;
  // titik panah dari posisi pemain: menuju bintang kawasan b bila ada jalurnya, selain itu pulang ke kota
  api.titik = b => {
    const mode = S.mode === 'car' ? 'mobil' : 'jalan', o = b && rute.titik(P.x, P.z, mode, b, jangkar.pandu > 0);
    if (o) { if (o.sampai) { o.x = b.x; o.z = b.z; } return o; }
    return rute.titik(P.x, P.z, mode, null, jangkar.pandu > 0);
  };
  // geseran bantuan melewati benda padat dan batas daratan yang sama dengan gerak biasa
  function geser(dx, dz) {
    const mobil = S.mode === 'car', o = mobil ? C : P, F = R.zona.fisika, r = mobil ? S.kend.par.r : R_KID;
    const poros = mobil ? S.kend.par.poros : [0], fx = Math.sin(C.heading), fz = Math.cos(C.heading), px = o.x, pz = o.z;
    o.x += dx; o.z += dz;
    for (const p of poros) for (const s of benda(o.x + fx * p, o.z + fz * p))
      if ((mobil ? s.y0 < 1.5 : s.y0 < P.y + 1.6 && s.y1 > P.y + .55) && pushOut(o.x + fx * p, o.z + fz * p, r, s)) { o.x = hit.x - fx * p; o.z = hit.z - fz * p; }
    jagaDarat(px, pz, o, r, mobil ? F.batas - r + .5 - (poros.length > 1 ? Math.abs(poros[0]) : 0) : F.batas);
    if (mobil) { P.x = C.x; P.z = C.z; }
  }
  // jaring pengaman: 3 detik didorong tetapi terhalang dan tidak ke mana-mana = digeser lembut menyusuri jalur
  function langkahBantu(dt) {
    const maju = Math.hypot(P.x - jangkar.lx, P.z - jangkar.lz), mag = Math.min(1, Math.hypot(input.x, input.y));
    const ulang = () => { jangkar.x = P.x; jangkar.z = P.z; jangkar.t = jangkar.macet = 0; };
    jangkar.lx = P.x; jangkar.lz = P.z; jangkar.pandu -= dt;
    if (!diLuar() || S.dalamMisi || S.splashT > 0 || (S.mode !== 'walk' && S.mode !== 'car') || !mag) { ulang(); jangkar.bantu = 0; return; }
    const laju = S.mode === 'car' ? S.kend.par.laju : R.zona.fisika.laju;
    jangkar.t += dt;
    // terhalang = jauh lebih lambat daripada dorongan stik (berputar-putar tetap melaju, jadi tidak dihitung)
    if (maju < .4 * laju * mag * dt) jangkar.macet += dt;
    if (Math.hypot(P.x - jangkar.x, P.z - jangkar.z) > 2.5) ulang();
    else if (jangkar.t > 3) {
      if (jangkar.macet > .4 * jangkar.t) { jangkar.bantu = 1.2; jangkar.pandu = 4; api.bantu++; }
      ulang();
    }
    if (jangkar.bantu <= 0) return;
    jangkar.bantu -= dt;
    const o = api.titik(api.bintangDekat());
    if (!o) return;
    const dx = o.x - P.x, dz = o.z - P.z, d = Math.hypot(dx, dz);
    if (d < .3) return;
    const g = Math.min(d, 3.5 * dt) / d;
    geser(dx * g, dz * g);
    jangkar.lx = P.x; jangkar.lz = P.z;
  }

  function perkakas(rinciG) {
    const solids = [], sh = shadowBatch(), pokok = new Bld(), rinci = new Bld();
    const padat = (x, z, w, d, y1, y0 = 0, cam = false) => { solids.push({x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y0, y1, cam}); };
    const k = {
      pokok, rinci, padat, alat,
      bayang: (x, z, w, d) => sh.add(x, z, w, d),
      pohon(x, z, jenis = 0, s = 1) {
        pokok.cyl('#9a6236', x, .9 * s, z, .22 * s, .3 * s, 1.8 * s, 5);
        if (jenis === 1) { pokok.cone('#2e9e57', x, 2.5 * s, z, 1.3 * s, 2 * s, 6); pokok.cone('#57cf74', x, 3.6 * s, z, .9 * s, 1.5 * s, 6); }
        else { pokok.ball(jenis === 2 ? '#ff8fb6' : '#46b64f', x, 2.5 * s, z, 1.2 * s, 0); pokok.ball(jenis === 2 ? '#ffa9c8' : '#62c95a', x + .4 * s, 3.2 * s, z, .8 * s, 0); }
        // pohon kawasan tidak bisa dipudarkan, jadi kamera yang menghindar
        // tapak selebar tajuk bawah: anak tidak bisa berdiri di dalam daun
        padat(x, z, .7, .7, 4.2 * s, 0, true); padat(x, z, 2.2 * s, 2.2 * s, 3.8 * s);
        sh.add(x + .4, z + .4, 3.6 * s, 3.6 * s);
      },
      kolam(geometri, n, material = R.lambert) { const q = makeKolam(geometri, material, n); rinciG.add(q.mesh); return q; },
      tambah(obj) { rinciG.add(obj); return obj; }
    };
    return {k, solids, sh, pokok, rinci};
  }

  function* cicil(pk) {
    const z = R.zona, solids = [];
    for (const d of pk.petak) {
      const rinciG = new Group(), w = perkakas(rinciG);
      rinciG.visible = false; rinciG.name = 'rinci-' + d.id;
      const q = {d, pokok: null, rinci: rinciG, saw: (d.sapaan || []).map(() => false)};
      list.push(q);
      yield* d.siapkan(w.k);
      yield;
      if (w.pokok.p.length) { q.pokok = new Mesh(w.pokok.geometry(), R.lambert); q.pokok.visible = false; q.pokok.name = 'pokok-' + d.id; if (w.pokok.acuan) w.pokok.acuan.mesh = q.pokok; grup.add(q.pokok); }
      yield;
      if (w.rinci.p.length) rinciG.add(new Mesh(w.rinci.geometry(), R.lambert));
      if (w.rinci.acuan) w.rinci.acuan.mesh = rinciG.children[rinciG.children.length - 1];
      rinciG.add(w.sh.mesh(R.lembut));
      grup.add(rinciG);
      tembus(rinciG); if (q.pokok) tembus(q.pokok);
      if (q.pokok) sumber.pohon(q.pokok);
      sumber.pohon(rinciG);
      solids.push(...w.solids);
      yield;
    }
    // bintang kawasan: satu InstancedMesh
    bintang = [];
    for (const q of list) for (const b of q.d.bintang || []) bintang.push({x: b.x, z: b.z, id: q.d.id, got: false, pop: 0});
    if (bintang.length) {
      bintangMesh = makeKolam(starGeometry(.85, .42, .3), new MeshLambertMaterial({vertexColors: true, emissive: '#806000'}), bintang.length);
      for (let i = 0; i < bintang.length; i++) bintangMesh.ambil();
      bintangMesh.mesh.visible = false; grup.add(bintangMesh.mesh); sumber.pohon(bintangMesh.mesh);
    }
    for (const q of list) {
      if (q.pokok) { unggah(q.pokok); yield; }
      const anak = q.rinci.children;
      q.rinci.visible = true;
      for (let i = 0; i < anak.length; i++) { unggah(anak[i]); yield; }
      q.rinci.visible = false;
    }
    kosongkanCache();
    // semua sekaligus: tabrakan, daratan, gambar, gerbang
    for (const s of solids) { z.padat.push(s); if (s.cam && s.y1 > 1.6) z.occ.push(s); }
    z.sel = buatGrid(z.padat);
    const darat = [];
    const corong = [];
    for (const q of list) {
      darat.push(...q.d.darat);
      (z.halang || (z.halang = [])).push(...q.d.halang || []);
      corong.push(...q.d.darat.slice(1));
      if (q.pokok) q.pokok.visible = true;
      if (gerbang[q.d.gerbang]) gerbang[q.d.gerbang].visible = false;
    }
    z.darat = darat; z.corong = corong;
    yield;
    if (pk.pesawat) {
      // galat di pesawat tidak boleh menutup kawasan
      try {
        const lama = new Set(); z.grup.traverse(n => lama.add(n));
        pesawat = pk.pesawat; pesawat.pasang(alat);
        // pesawat parkir juga tidak boleh menutupi anak
        z.grup.traverse(n => { if (!lama.has(n)) tembus(n); });
        sumber.pohon(z.grup);
      }
      catch (e) { pesawat = null; R.modus = null; setTimeout(() => { throw e; }); }
    }
  }
  function gagal(e) {
    for (const q of list) { if (q.pokok) grup.remove(q.pokok); grup.remove(q.rinci); }
    list = []; it = null; api.fase = 'gagal';
    if (e) setTimeout(() => { throw e; });
  }
  function maju() {
    try { if (it.next().done) { it = null; api.fase = 'siap'; return true; } }
    catch (e) { gagal(e); return true; }
    return false;
  }
  function mulaiCicil() {
    const pk = paket[NAMA];
    if (!pk || pk.untuk !== zona) { gagal(); return false; }
    api.fase = 'cicil'; it = cicil(pk);
    return true;
  }

  function langkahDekat() {
    let best = null, jb = 1e9, kini = null, jk = 1e9;
    for (const q of list) { const j = jarak(q.d); if (j < jb) { jb = j; best = q; } if (q.d.id === dekat) { kini = q; jk = j; } }
    if (kini && (jk > KELUAR || (best !== kini && jb < MASUK && jb <= jk - BEDA))) kini = null;
    if (!kini && jb < MASUK) kini = best;
    const id = kini ? kini.d.id : '';
    if (id !== dekat) {
      dekat = api.dekat = id;
      for (const q of list) q.rinci.visible = q === kini;
    }
    return kini;
  }
  function langkahBintang(dt) {
    if (!bintangMesh) return;
    bintangMesh.mesh.visible = !!dekat && S.mode !== 'rocket';
    if (!bintangMesh.mesh.visible) return;
    for (let i = 0; i < bintang.length; i++) {
      const b = bintang[i], r = S.mode === 'car' ? 2.5 : 1.6;
      if (!b.got && S.mode !== 'pesawat' && !S.dalamMisi && (P.x - b.x) ** 2 + (P.z - b.z) ** 2 < r * r && P.y < 2.2) {
        b.got = true; b.pop = .6;
        R.hooks.sound('correct');
        for (let k = 0; k < 16; k++) R.parts.emit(k % 2 ? '#ffd21f' : '#ff8fb6', b.x, 1.4, b.z, Math.cos(k * .8) * 3.5, 1 + Math.random() * 4, Math.sin(k * .8) * 3.5, .24, .8, 7);
        const sisa = bintang.filter(c => c.id === b.id && !c.got).length;
        say(sisa ? 'Dapat bintang!' : 'Hore! Semua bintang di sini sudah dapat!', '⭐', 1);
      }
      if (b.pop > 0) b.pop -= dt;
      const s = b.id !== dekat ? 0 : b.got ? Math.max(0, b.pop) * 2 : 1;
      bintangMesh.taruh(i, b.x, 1.4 + Math.sin(S.t * 2.4 + i) * .2 + (b.got ? (.6 - b.pop) * 3 : 0), b.z, S.t * 2 + i, s);
    }
  }
  function langkahIsi(dt) {
    const q = langkahDekat();
    if (q && S.mode !== 'rocket') {
      if (q.d.langkah) q.d.langkah(dt, alat);
      const sapaan = q.d.sapaan || [];
      for (let i = 0; i < sapaan.length; i++) {
        const s = sapaan[i], d = Math.hypot(P.x - s.x, P.z - s.z);
        if (d < s.r && !q.saw[i] && S.sayT <= 0 && S.mode !== 'pesawat' && !S.dalamMisi) { q.saw[i] = true; chatter(s.say, s.text, s.siapa); if (s.saat) s.saat(alat); }
        else if (d > s.r + 3) q.saw[i] = false;
      }
    }
    langkahBintang(dt);
    langkahBantu(dt);
    if (pesawat && pesawat.langkah) pesawat.langkah(dt);
  }
  // mendekati palang saat jalan belum dibuka
  function langkahPalang() {
    const dekatPalang = Math.hypot(Math.abs(P.x) - 19.6, P.z + 32) < 3.5 || Math.hypot(P.x + 32, P.z + 10.4) < 3.5;
    if (!dekatPalang) dipalang = false;
    else if (!dipalang && S.sayT <= 0 && !S.dalamMisi) { dipalang = true; say('Jalan ini belum dibuka.', '🚧', 1); }
  }

  // bintang terdekat di kawasan tempat pemain berada (untuk panah penunjuk)
  api.bintangDekat = () => {
    let best = null, d = 1e9;
    for (const b of bintang || []) { const j = (b.x - P.x) ** 2 + (b.z - P.z) ** 2; if (!b.got && b.id === dekat && j < d) { d = j; best = b; } }
    return best;
  };
  // tes: anggap semua bintang kawasan sudah diambil
  api.habiskan = () => { for (const b of bintang || []) b.got = true; };
  api.langkah = dt => {
    if (mati) return;
    if (api.fase === 'siap') { langkahIsi(dt); if (waktuKabar && S.sayT <= 0 && !S.dalamMisi && S.mode !== 'rocket') { waktuKabar = 0; say('Jalan baru terbuka! Ada bandara, pantai, dan peternakan.', '🎉 Jalan baru!', 1); } return; }
    langkahPalang();
    if (api.fase === 'tunggu') {
      t += dt;
      if (t > 2) {
        api.fase = 'muat';
        muat(NAMA).then(() => { if (!mati && api.fase === 'muat') mulaiCicil(); }, () => { if (!mati && api.fase === 'muat') api.fase = 'gagal'; });
      }
    } else if (api.fase === 'cicil' && S.mode !== 'rocket') { if (maju() && api.fase === 'siap') waktuKabar = 1; }
  };
  // tes: rakit sekarang juga (skrip sudah dimuat)
  api.sekarang = () => {
    if (api.fase === 'siap') return true;
    if (api.fase !== 'cicil' && !mulaiCicil()) return false;
    while (!maju());
    return api.fase === 'siap';
  };
  // tiap permainan dimulai: bintang kawasan kembali, paket yang gagal dicoba lagi
  api.sesi = () => {
    rute.kosongkan();
    if (api.fase === 'gagal') { api.fase = 'tunggu'; t = 0; }
    for (const b of bintang || []) b.got = false;
    for (const q of list) q.saw.fill(false);
  };
  api.lepas = () => {
    mati = true; it = null;
    for (const q of list) if (q.d.lepas) q.d.lepas();
    if (pesawat) pesawat.lepas();
    R.modus = null; list = []; dekat = api.dekat = '';
  };
  return api;
}

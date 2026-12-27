import {antarLajur} from './lajur.js';
// Zona kota: dunia, mobil merah, 10 bintang, tempat cuci, dan urutan bintang -> mobil -> roket
import {Group,Object3D} from 'three';
import {buatPetak} from '../inti/petak.js';
import {bangun,bangunBertahap,STAR_SPOTS,PAD,WASH,ROAD,ROAD_R,LIMIT,FENCE,sights} from './bangun.js';
import {makeCar,makeStars} from '../actors.js';
import {R,S,P,C} from '../inti/keadaan.js';
import {PAR,buatSt} from '../inti/kendaraan.js';
import {MISI} from '../misi/daftar.js';
import {makeBus,makePemadam,makeEkskavator} from './kendaraan3d.js';
import {WORDS} from '../inti/util.js';
import {say,chatter,tone} from '../inti/suara.js';
import {keyboardOnly,bintang as tulisBintang,stiker} from '../inti/hud.js';
import {simpanan} from '../inti/simpan.js';

const WARNA = {bg: '#cdefff', senja: '#6a4fb8', malam: '#0b1035'};

export const kota = {
  id: 'kota',
  siapkan: bangunBertahap,
  buat(alat, bahan) {
    const dunia = bahan || bangun(alat.lembut, alat.lambert), car = makeCar(alat.lambert);
    const stars = makeStars(STAR_SPOTS.length), slot = STAR_SPOTS.map(() => alat.bayang.ambil()), dummy = new Object3D();
    const grup = new Group();
    const mobil = {id: 'mobil', mesh: car, st: C, rumah: {x: 4.2, z: 5.6, h: Math.PI}, bebas: true, par: PAR.mobil, slot: 1};
    const misiKendaraan = (id, mesh, x, z) => ({id, mesh, st: buatSt(), rumah: {x, z, h: Math.PI / 2}, bebas: false, par: PAR[id], kotak: dunia.parkir[id], slot: alat.bayang.ambil()});
    const armada = [mobil, misiKendaraan('bus', makeBus(alat.lambert), -13, -27.6), misiKendaraan('pemadam', makePemadam(alat.lambert), 13.2, -27.6), misiKendaraan('ekskavator', makeEkskavator(alat.lambert), -26.5, 26.5)];
    grup.add(dunia.sky, dunia.group, stars, ...armada.map(v => v.mesh.g));
    let sparkle = 0, inWash = false, savedStars = 0;
    const tujuan = {x: 0, y: 0, z: 0, tampil: false};
    const petak = buatPetak('kota', {grup, alat, gerbang: dunia.gerbang});
    // udara: kabut lebih jauh, awan naik, berubah halus 2 detik
    let diUdara = false, udara = 0;
    function langkahUdara(dt, langsung) {
      const tuju = diUdara ? 1 : 0;
      if (udara !== tuju) {
        udara = langsung ? tuju : tuju > udara ? Math.min(1, udara + dt / 2) : Math.max(0, udara - dt / 2);
        R.scene.fog.near = 60 + 30 * udara; R.scene.fog.far = 170 + 60 * udara; dunia.awan(16 * udara);
      }
      dunia.jauh(diUdara, P.x, P.z);
    }

    function goalHint() {
      const move = keyboardOnly() ? 'Tekan tombol panah' : 'Geser jarimu';
      switch (S.goal) {
        case 'stars': return S.got ? ['Cari bintang lagi! Ikuti panah.', '⭐ Cari bintang!'] : [`Ayo cari bintang! ${move}, ikuti panah kuning.`, '⭐ Cari bintang!'];
        case 'car': return ['Ayo naik mobil merah! Ikuti panah.', '🚗 Naik mobil!'];
        case 'rocket': return S.mode === 'car' ? ['Jalan ke roket, yuk! Ikuti panah.', '🚀 Ke roket!'] : ['Ayo ke roket besar! Ikuti panah.', '🚀 Ke roket!'];
        default: return ['Hebat! Sekarang bebas jalan-jalan.', '🎉 Bebas main!'];
      }
    }
    function updateGoal(speak) {
      const g = S.got < 5 ? 'stars' : !S.drove ? 'car' : !S.launched ? 'rocket' : S.got < 10 ? 'stars' : 'free';
      if (g === S.goal) return;
      S.goal = g;
      if (speak) { const [s, t] = goalHint(); say(s, t); }
    }
    function saveStars() {
      const n = S.got >= 5 ? (S.drove ? (S.launched ? 3 : 2) : 1) : 0;
      if (n > savedStars) { savedStars = n; R.hooks.bintang('kota_0', n); }
    }
    function hud() { tulisBintang(S.got < 5 ? '<b>' + '★'.repeat(S.got) + '</b>' + '★'.repeat(5 - S.got) : `<b>★</b> ${S.got}`, `${S.got} bintang`); }
    function langkahBintang(dt) {
      for (let i = 0; i < S.stars.length; i++) {
        const s = S.stars[i];
        if (!s.got && S.mode !== 'rocket' && S.mode !== 'pesawat' && !S.dalamMisi) {
          const r = S.mode === 'car' ? 2.3 : 1.35;
          if ((P.x - s.x) ** 2 + (P.z - s.z) ** 2 < r * r && Math.abs(P.y + 1 - s.y) < 2.2) {
            s.got = true; s.pop = .5; S.got++;
            R.hooks.sound('correct');
            for (let k = 0; k < 14; k++) R.parts.emit(k % 2 ? '#ffd21f' : '#fff', s.x, s.y, s.z, Math.cos(k * .9) * 3.5, 1 + Math.random() * 4, Math.sin(k * .9) * 3.5, .2, .7, 7);
            hud();
            const w = WORDS[S.got - 1] + '!';
            if (S.got === 5) { updateGoal(false); const [t, short] = goalHint(); say(`${w} Hebat! ${t}`, short); }
            else if (S.got === 10) { say(`${w} Semua bintang sudah terkumpul! Luar biasa!`, '🌟 Semua!'); R.hooks.sound('win'); updateGoal(false); }
            else { say(w, '⭐ ' + S.got, 1); S.hintSay = goalHint()[0]; }
            saveStars();
          }
        }
        if (s.pop > 0) s.pop -= dt;
        const scale = s.got ? (S.dalamMisi ? 0 : Math.max(0, s.pop) * 3) : 1;
        dummy.position.set(s.x, s.y + Math.sin(S.t * 2.4 + i) * .18 + (s.got ? (.5 - s.pop) * 3 : 0), s.z);
        dummy.rotation.set(0, S.t * 2 + i, 0); dummy.scale.setScalar(scale); dummy.updateMatrix(); stars.setMatrixAt(i, dummy.matrix);
        R.blobs.set(slot[i], s.x, s.y - 1.02, s.z, s.got || S.dalamMisi ? 0 : 1.2);
      }
      stars.instanceMatrix.needsUpdate = true;
    }
    function langkahCuci(dt) {
      const basah = !S.dalamMisi && Math.abs(P.x - WASH.x) < 3.1 && Math.abs(P.z - WASH.z) < WASH.half && S.mode !== 'rocket' && S.mode !== 'pesawat';
      if (basah) {
        if (!inWash) { say(S.mode === 'car' ? 'Byur byur! Mobilnya dicuci!' : 'Hihi, basah! Ini tempat cuci mobil.', '🫧 Cuci cuci!', 1); tone(900, .5, 'sine', .06, 1500); }
        for (let k = 0; k < 2; k++) {
          R.parts.emit(k ? '#fff' : '#bfeaff', P.x + (Math.random() - .5) * 4, 3.4, P.z + (Math.random() - .5) * 3, 0, -3, 0, .14 + Math.random() * .2, .8, 3);
        }
      } else if (inWash) sparkle = 2.5;
      inWash = basah;
      if (sparkle > 0) {
        sparkle -= dt;
        if (Math.random() < dt * 14) R.parts.emit(Math.random() < .5 ? '#fff' : '#fff29a', P.x + (Math.random() - .5) * 3, .6 + Math.random() * 1.8, P.z + (Math.random() - .5) * 3, 0, .8, 0, .15, .5);
      }
    }

    // di kawasan: bintang yang tersisa dulu, sesudah itu penunjuk pulang menyusuri jembatan
    function panahLuar(o) {
      const b = petak.bintangDekat();
      if (b) { o.x = b.x; o.z = b.z; o.y = 3.4; return o; }
      o.y = 3;
      const x = P.x, z = P.z, ke = (tx, tz) => { o.x = tx; o.z = tz; };
      if (x < -29 && z > -40) ke(Math.abs(z + 10.4) < 2.8 ? -26 : -48, -10.4);
      // memutari hanggar, menara, pesawat parkir, dan istana pasir
      else if (x > 38 && z < -46 && z > -60.5) ke(x > 50 ? Math.max(x, 60.2) : x, -63);
      else if (x > 25 && z < -46) ke(23, -63);
      else if (x < -23 && z < -50) ke(-23, -62);
      else { const t = x < 0 ? -19.2 : 19.6; ke(t, Math.abs(x - t) < 2.8 ? -26 : -48); }
      return o;
    }
    return {
      id: 'kota', grup,
      padat: dunia.solids, lis: dunia.eaves, pudar: dunia.faders,
      fisika: {gravitasi: 25, lompat: 9.2, laju: 6.4, batas: LIMIT, tepi: 35.5, pagar: FENCE, lowong: 31.6, amanBatas: 30, aman: {x: 0, z: 12}},
      tanah: (x, z) => (x - PAD.x) ** 2 + (z - PAD.z) ** 2 < 32 ? .22 : 0,
      langit: {...WARNA, dekat: 60, jauh: 170, kubah: dunia.sky},
      mulai: {x: 0, z: 11, yaw: Math.PI},
      landasan: {x: PAD.x, z: PAD.z, turun: 6.4, parkir: {x: 9.4, z: -21.8, h: -Math.PI / 2}},
      jalan: {pusat: ROAD, sudut: ROAD_R}, antar: antarLajur,
      kendaraan: armada, misi: MISI, sapaan: sights,
      tercebur: {say: 'Byur! Ayo kembali ke kota.', text: '💦 Byur!'},
      sesi() {
        // bintang yang sudah diambil diingat saat pulang dari zona lain
        const i = S.ingat.kota;
        petak.sesi(); diUdara = false; udara = 0; dunia.awan(0);
        S.stars = i ? i.stars : STAR_SPOTS.map(([x, z, h]) => ({x, y: h + 1.1, z, got: false, pop: 0}));
        S.goal = i ? i.goal : 'stars'; savedStars = i ? i.savedStars : 0; sparkle = 0; inWash = false; hud(); stiker(simpanan().stiker);
      },
      keluar() { S.ingat.kota = {stars: S.stars, goal: S.goal, savedStars}; },
      misiMulai(def) { stars.visible = false; if (def.id === 'pemadam') dunia.tiang(false); },
      misiUsai() { stars.visible = true; dunia.tiang(true); hud(); },
      // sapaan saat mulai; dipanggil sekali setelah jeda singkat
      halo() {
        const t = keyboardOnly() ? 'Halo! Ayo cari bintang! Tekan tombol panah. Spasi untuk lompat.' : 'Halo! Ayo cari bintang! Geser jarimu untuk jalan.';
        return {say: t, text: '⭐ Cari bintang!', boleh: () => !S.got};
      },
      langkah(dt) { langkahBintang(dt); langkahCuci(dt); petak.langkah(dt); langkahUdara(dt); },
      petak, terbang(b, langsung) { diUdara = !!b; langkahUdara(0, langsung); },
      gambar(dt) { dunia.tick(dt); },
      // saat roket di angkasa isi zona disembunyikan
      tampil(b) { grup.visible = b; },
      sudahNyetir() { updateGoal(true); saveStars(); },
      meluncur() { updateGoal(false); saveStars(); },
      pulang() { updateGoal(false); saveStars(); },
      petunjuk() { const [s, t] = goalHint(); return {say: s, text: t}; },
      // arah panah penunjuk
      tujuan() {
        const o = tujuan; o.tampil = S.mode !== 'rocket';
        if (Math.max(Math.abs(P.x), Math.abs(P.z)) > LIMIT + .5) return panahLuar(o);
        if (S.goal === 'stars') {
          let best = 1e9; o.x = o.y = o.z = 0;
          for (const s of S.stars) if (!s.got) { const d = (s.x - P.x) ** 2 + (s.z - P.z) ** 2; if (d < best) { best = d; o.x = s.x; o.z = s.z; o.y = s.y + 1.7; } }
        } else if (S.goal === 'car') { o.x = C.x; o.z = C.z; o.y = 4; o.tampil = o.tampil && S.mode !== 'car'; }
        else if (S.goal === 'rocket') { o.x = PAD.x; o.z = PAD.z; o.y = 11.6; }
        else o.tampil = false;
        return o;
      },
      lepas() { petak.lepas(); }
    };
  }
};

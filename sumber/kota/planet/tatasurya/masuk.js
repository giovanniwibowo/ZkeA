// Hub tata surya: kapal terbang bebas di bidang datar, delapan planet, mendarat di Merkurius, Bumi, Mars, Jupiter, dan Saturnus.
// Tidak bisa jatuh, tersesat, atau menabrak: benda langit membelokkan kapal dan batas luar memutarnya pulang.
import {R,S,P,input,pasangModus,tambahBerkas,bintang,say,tone,LABEL} from 'kota-inti';
import {PLANET,MATAHARI,TINGGI} from '../data.js';
import {dasarZona,pindahKe,stikerPlanet,progres,catatKunjung,cariPlanet,ucapan} from '../bersama.js';
import {baju} from '../baju.js';
import {rakitBenda} from './benda.js';
import {kapal} from './kapal.js';

/* global VERSI */
const MULAI = {x: 36, z: -50}, NAIK = 18, LAJU = 12, BATAS = 140, MUTLAK = 155;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const jepit = (v, a, b) => v < a ? a : v > b ? b : v;
// radius yang tidak pernah dimasuki (cincin ikut dihitung)
const KOL = {saturnus: 14.5, uranus: 10};
const BENDA = [{x: MATAHARI.x, z: MATAHARI.z, kol: MATAHARI.r + 4, belok: MATAHARI.r + 12}]
  .concat(PLANET.map(p => { const kol = KOL[p.id] || p.r + 2; return {id: p.id, x: p.x, z: p.z, kol, belok: kol + 6}; }));
// jarak "dekat": nama disebut, dan untuk planet yang bisa didarati tombol mendarat muncul
const DEKAT = p => p.r + (p.id === 'saturnus' ? 14 : p.id === 'uranus' ? 11 : 10);

// tombol Mendarat memperlihatkan planet tujuannya: panah turun ke planet itu
const RINCI = {
  saturnus: () => '<ellipse cx="32" cy="45" rx="29" ry="7" fill="none" stroke="#8a6a2a" stroke-width="4"/>',
  jupiter: () => '<path d="M18 36h28M15 45h34" stroke="#fff0d8" stroke-width="4" stroke-linecap="round" fill="none"/><ellipse cx="39" cy="52" rx="6" ry="3.5" fill="#c4462a"/>',
  bumi: p => '<path d="M19 38q8-9 14-2t-4 10q-9 2-10-8ZM38 46q9-4 9 3t-9 8q-5-5 0-11Z" fill="' + p.warna[1] + '"/>'
};
const ikonDarat = p => '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="44" r="17" fill="' + p.warna[0] + '" stroke="' + p.warna[1] + '" stroke-width="3"/>' +
  (RINCI[p.id] ? RINCI[p.id](p) : '<circle cx="26" cy="42" r="4" fill="' + p.warna[1] + '"/><circle cx="39" cy="50" r="5" fill="' + p.warna[1] + '"/>') +
  '<path d="M25 3h14v13h9L32 32 16 16h9Z" fill="#2457c5" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';
// urutan ajakan panah untuk tempat yang belum dimainkan
const TUJUAN = ['mars', 'saturnus', 'jupiter', 'bumi', 'merkurius'];
const SEBUTAN = {mars: 'Mars, planet merah', saturnus: 'Saturnus, planet bercincin', jupiter: 'Jupiter, planet raksasa', bumi: 'Bumi, rumah kita', merkurius: 'Merkurius, planet kecil'};

window.KOTA.daftar({
  id: 'tatasurya', versi: VERSI,
  siapkan: rakitBenda,
  buat(alat, bahan) {
    let b = bahan;
    if (!b) { const it = rakitBenda(); let r; do r = it.next(); while (!r.done); b = r.value; }
    for (const p of PLANET) if (p.darat) tambahBerkas(p.id);
    const {grup, sky, sun, planet} = b, k = kapal(alat.lambert), setel = baju(alat);
    grup.add(k.g);
    R.kid.body.add(setel.g); setel.pasang(true);
    progres();
    // planet yang sudah didarati selama halaman ini terbuka: panah tidak terus menyuruh kembali
    const pernah = R.planet.mendarat || (R.planet.mendarat = {});
    const darat = R.ui.darat, ikonAsli = darat.innerHTML;

    let angkat = 0, h = 0, rate = 0, laju = 4, kamH = 0, waktu = 0, diam = 0, antar = false, dekat = null, sentuh = false, ajakDarat = 0, miring = 0, percik = 0, ramai = 0;
    const tujuan = {x: 0, y: 0, z: 0, tampil: false};
    const jarak = p => Math.hypot(P.x - p.x, P.z - p.z);
    const jumlah = () => { const d = progres().kunjung; return PLANET.filter(p => d[p.id]).length; };
    // tujuan: tempat mendarat yang belum dimainkan (Mars dulu), lalu planet yang belum pernah dikunjungi (yang terdekat)
    function sasaran() {
      const d = progres();
      for (const id of TUJUAN) if (!d.main[id] && !pernah[id]) return cariPlanet(id);
      let best = null, bj = 1e9;
      for (const p of PLANET) if (!d.kunjung[p.id] && jarak(p) < bj) { best = p; bj = jarak(p); }
      return best;
    }
    const nama = p => SEBUTAN[p.id] || p.nama;
    function label() { const n = jumlah(); bintang(`<b>${n}</b>/8 🪐`, `${n} dari 8 planet dikunjungi`); }

    // arah menuju (tx, tz) yang memutari benda di tengah jalan
    function arahKe(tx, tz, lewati) {
      let x = tx, z = tz;
      const dx = tx - P.x, dz = tz - P.z, l = Math.hypot(dx, dz) || 1, ux = dx / l, uz = dz / l;
      let pertama = l;
      for (const q of BENDA) {
        if (q.id === lewati) continue;
        const sepanjang = (q.x - P.x) * ux + (q.z - P.z) * uz;
        if (sepanjang <= 0 || sepanjang >= pertama) continue;
        const sisi = (q.x - P.x) * -uz + (q.z - P.z) * ux, ruang = q.kol + 6;
        if (Math.abs(sisi) >= ruang) continue;
        const s = sisi > 0 ? -1 : 1;
        x = q.x - uz * s * (ruang + 3); z = q.z + ux * s * (ruang + 3); pertama = sepanjang;
      }
      return Math.atan2(x - P.x, z - P.z);
    }

    // salam awal harus selesai dulu; fakta planet yang terlewati selama itu menyusul
    const suara = ucapan();
    let salam = null, nanti = null;
    function kunjungi(p) {
      dekat = p; ajakDarat = 9;
      const baru = !progres().kunjung[p.id], n = catatKunjung(p.id);
      label(); stikerPlanet();
      const ekor = p.darat ? ' Tekan tombol Mendarat, yuk!' : baru ? ' Kita lihat dari sini, ya. Indah sekali!' : '';
      const fakta = {p, say: p.fakta.say + ekor + (baru && n === PLANET.length ? ' Hebat, delapan planet sudah kamu lihat!' : ''), text: p.fakta.text};
      if (salam) nanti = fakta; else say(fakta.say, fakta.text, 2);
      tone(660, .25, 'sine', .14, 990);
    }
    function periksa() {
      if (dekat && jarak(dekat) > DEKAT(dekat) + 4) dekat = null;
      if (!dekat) for (const p of PLANET) if (jarak(p) < DEKAT(p)) { kunjungi(p); break; }
      const tombol = !!(dekat && dekat.darat);
      if (darat.hidden === tombol) {
        darat.hidden = !tombol; darat.classList.toggle('sorot', tombol);
        if (tombol) { darat.setAttribute('aria-label', 'Mendarat di ' + dekat.nama); darat.innerHTML = ikonDarat(dekat); }
      }
    }

    const modus = {
      id: 'kapal',
      langkah(dt, mag, rel, tahan) {
        const stik = Math.abs(input.x) > .12 ? input.x : 0, pegang = !!(mag || tahan);
        if (pegang) { diam = 0; antar = false; sentuh = true; } else diam += dt;
        const t = sasaran(), disini = dekat && dekat.darat;
        // diam total tetap diantar ke tujuan; yang sedang singgah di planet lain diberi waktu lebih lama untuk mendarat
        if (!antar && diam >= (disini ? 30 : 20) && t && dekat !== t) {
          antar = true;
          say('Arci bantu terbangkan ke ' + nama(t) + ', ya.', '✨ Dibantu Arci', 2);
        }
        if (antar && (!t || dekat === t)) antar = false;
        const singgah = !pegang && !antar && disini ? dekat : null;

        // laju: santai di awal (sebelum disentuh), pelan di dekat tujuan
        let mau = sentuh || waktu > 9 ? LAJU : 4 + waktu * .6, putar = -stik * (R.reduced ? .6 : 1);
        if (antar) putar = jepit(wrap(arahKe(t.x, t.z, t.id) - h) * 1.6, -.8, .8);
        if (singgah) {
          // diam di dekat tempat mendarat: kapal menghadap planetnya dan berhenti agar tombolnya bisa ditekan
          const d = jarak(singgah), berhenti = (KOL[singgah.id] || singgah.r + 2) + 3.5;
          putar = jepit(wrap(Math.atan2(singgah.x - P.x, singgah.z - P.z) - h) * 1.8, -.9, .9);
          mau = jepit((d - berhenti) * 1.1, 0, 7);
        } else if (dekat && dekat.darat) mau = 8;

        // benda di depan membelokkan kapal dengan lembut
        for (const q of BENDA) {
          if (singgah && q.id === singgah.id) continue;
          const d = Math.hypot(P.x - q.x, P.z - q.z);
          if (d >= q.belok) continue;
          const luar = Math.atan2(P.x - q.x, P.z - q.z);
          if (Math.cos(wrap(h - luar)) > -.25) continue;
          const sisi = wrap(h - luar) >= 0 ? 1 : -1;
          putar += sisi * -1 * jepit((q.belok - d) / (q.belok - q.kol), 0, 1) * 1.1;
        }
        const r0 = Math.hypot(P.x, P.z);
        if (r0 > BATAS && Math.sin(h) * P.x + Math.cos(h) * P.z > -.6 * r0) {
          const pulang = wrap(Math.atan2(-P.x, -P.z) - h);
          putar = jepit(pulang * 2, -1, 1);
        }
        putar = jepit(putar, -1, 1);
        rate += (putar - rate) * Math.min(1, dt * 5);
        h = wrap(h + rate * dt);
        laju += (mau - laju) * Math.min(1, dt * 2.5);
        P.x += Math.sin(h) * laju * dt; P.z += Math.cos(h) * laju * dt;
        for (const q of BENDA) {
          const dx = P.x - q.x, dz = P.z - q.z, d = Math.hypot(dx, dz);
          if (d < q.kol && d > .001) { P.x = q.x + dx / d * q.kol; P.z = q.z + dz / d * q.kol; }
        }
        const r1 = Math.hypot(P.x, P.z);
        if (r1 > MUTLAK) { P.x *= MUTLAK / r1; P.z *= MUTLAK / r1; }
        P.y += ((tahan ? NAIK : TINGGI) - P.y) * Math.min(1, dt * 1.6);
        P.yaw = h; P.vx = Math.sin(h) * laju; P.vz = Math.cos(h) * laju;
        periksa();
        if (singgah) {
          ajakDarat -= dt;
          if (ajakDarat <= 0 && S.sayT <= 0) { ajakDarat = 25; say('Mau lihat ' + singgah.nama + ' dari dekat? Tekan tombol Mendarat.', '🛬 Mendarat?', 2); }
        }
      },
      kamera(dt, snap) {
        const c = R.camera, tegak = c.aspect < 1;
        // kamera tertinggal halus dan tidak pernah ikut miring
        if (snap) kamH = h; else kamH = wrap(kamH + wrap(h - kamH) * Math.min(1, dt * 3.5));
        // di dekat tempat mendarat kamera sedikit naik supaya planetnya tidak tertutup kapal
        angkat += ((dekat && dekat.darat && laju < 3 ? (tegak ? 2.6 : 2) : 0) - angkat) * Math.min(1, dt * 1.5);
        const fx = Math.sin(kamH), fz = Math.cos(kamH), mundur = tegak ? 13.5 : 14.5, tinggi = (tegak ? 8 : 6.5) + angkat;
        c.position.set(P.x - fx * mundur, P.y + tinggi, P.z - fz * mundur);
        c.lookAt(P.x + fx * 9, P.y + (tegak ? 1.8 : 1.1), P.z + fz * 9);
      },
      pose(dt) {
        const goyang = R.reduced ? 0 : Math.sin(waktu * 2.2) * .12;
        miring += (-rate * (R.reduced ? .08 : .28) - miring) * Math.min(1, dt * 5);
        k.g.position.set(P.x, P.y + goyang, P.z); k.g.rotation.y = h;
        k.badan.rotation.z = miring;
        k.api.scale.set(1, 1, .55 + laju / LAJU * .5 + (R.reduced ? 0 : Math.sin(waktu * 31) * .13));
        const kid = R.kid;
        kid.g.visible = true; kid.g.position.set(P.x - Math.sin(h) * .15, P.y + goyang + .42, P.z - Math.cos(h) * .15);
        kid.g.rotation.set(0, h, miring); kid.g.scale.setScalar(1.12);
        kid.body.position.y = 0; kid.body.scale.set(1, 1, 1);
        kid.lL.visible = kid.lR.visible = false;
        kid.aL.rotation.set(-1, 0, -.2); kid.aR.rotation.set(-1, 0, .2);
        percik -= dt;
        if (percik <= 0 && !R.reduced && laju > 5) {
          percik = .07;
          const fx = Math.sin(h), fz = Math.cos(h);
          R.parts.emit(Math.random() < .5 ? '#ffd21f' : '#8fe0ff', P.x - fx * 3 + (Math.random() - .5), P.y + goyang - .2 + (Math.random() - .5) * .6, P.z - fz * 3 + (Math.random() - .5), -fx * 3, 0, -fz * 3, .15, .55);
        }
      },
      // panah dibuat besar dan jauh di depan kapal, supaya tidak tersembunyi di bawahnya
      panah() {
        const a = Math.atan2(tujuan.x - P.x, tujuan.z - P.z), {ground, down} = R.arrows;
        ground.position.set(P.x + Math.sin(a) * 8.5, P.y + .2, P.z + Math.cos(a) * 8.5);
        ground.scale.setScalar(2.1); down.scale.setScalar(2.2);
      },
      aksi: () => 'naik',
      act() { tone(440, .2, 'sine', .1, 660); },
      batal() {},
      darat() {
        if (!dekat || !dekat.darat) return false;
        const id = dekat.id;
        pindahKe(id).then(ok => { if (ok) pernah[id] = true; });
        return true;
      },
      manual: () => true,
      status: () => ({mode: 'terbang', x: P.x, y: P.y, z: P.z, h, laju, rate, dekat: dekat ? dekat.id : '', antar, diam, kamYaw: kamH, tujuan: (sasaran() || {}).id || ''}),
      mulaiMisi() {}, antar() {}
    };

    // benda langit bergerak pelan dan papan/sisi malam menghadap kamera
    function hidup(dt) {
      ramai += dt;
      const tenang = R.reduced, c = R.camera, w = tenang ? ramai * .35 : ramai, t = sasaran();
      sun.badan.rotation.y += dt * (tenang ? .02 : .07);
      sun.muka.lookAt(c.position);
      sun.rays.rotation.z = w * .12;
      sun.rays.scale.setScalar(tenang ? 1 : 1 + Math.sin(ramai * 2) * .025);
      sky.kelip.material.size = tenang ? 12 : 12 + Math.sin(ramai * 2.6) * 2;
      for (const p of PLANET) {
        const o = planet[p.id], dx = c.position.x - p.x, dy = c.position.y - TINGGI, dz = c.position.z - p.z, l = Math.hypot(dx, dy, dz) || 1;
        // bintik Jupiter, ngarai Mars, dan bintik Neptunus tetap terlihat: hanya berayun
        if (p.id === 'jupiter' || p.id === 'mars' || p.id === 'neptunus') o.badan.rotation.y = Math.atan2(dx, dz) + Math.sin(w * .25) * .55;
        else o.badan.rotation.y += dt * (tenang ? .05 : .16);
        o.sisi.position.set(dx / l * (p.r + .25), dy / l * (p.r + .25), dz / l * (p.r + .25));
        o.sisi.scale.setScalar((l - p.r - .25) / l);
        o.sisi.lookAt(c.position);
        o.aura.position.set(-dx / l * p.r * .7, -dy / l * p.r * .7, -dz / l * p.r * .7);
        o.aura.lookAt(c.position);
        o.aura.scale.setScalar((p === t && !tenang ? 1.08 + Math.sin(ramai * 3.2) * .14 : p === t ? 1.15 : .95));
        for (const bl of o.bulan) { const a = bl.a + w * bl.laju; bl.m.position.set(Math.cos(a) * bl.jarak, Math.sin(a * .7) * 1.4, Math.sin(a) * bl.jarak); }
        const tampil = dekat === p;
        if (o.label.visible !== tampil) o.label.visible = tampil;
        if (tampil) {
          const s = jepit(l / 26, .55, 1.1), y = Math.min(TINGGI + p.r + 1.4 * s, P.y + 5.5), maju = p.r + .6;
          o.label.position.set(p.x + dx / l * maju, y, p.z + dz / l * maju);
          o.label.scale.setScalar(s); o.label.lookAt(c.position);
        }
      }
    }

    const awal = sasaran() || cariPlanet('mars');
    return dasarZona({
      id: 'tatasurya', pemandu: 'arci', grup,
      langit: {kubah: sky.g},
      mulai: {x: MULAI.x, z: MULAI.z, yaw: Math.atan2(awal.x - MULAI.x, awal.z - MULAI.z)},
      sesi() {
        S.mode = 'pesawat'; S.cut = true; h = kamH = P.yaw; rate = 0; laju = 4; waktu = diam = 0; antar = sentuh = false; angkat = 0; dekat = null; P.y = TINGGI;
        LABEL.naik = 'Tahan untuk naik';
        pasangModus(modus); label(); stikerPlanet();
      },
      // diucapkan sendiri (boleh: false) supaya tahu kapan selesai
      halo: () => {
        // yang disebut = yang ditunjuk panah
        const t = sasaran(), ke = !t ? 'Terbanglah sesukamu.' : 'Ikuti panah ke ' + (t.id === 'mars' ? 'planet merah' : nama(t)) + '.';
        return (salam = {say: 'Ayo jelajahi tata surya! Aslinya jauh sekali. ' + ke, text: t ? '🚀 Ke ' + t.nama + '!' : '🚀 Jelajahi!', boleh: () => false});
      },
      // pulang dari sebuah planet: muncul di sampingnya, di sisi tujuan berikutnya, menghadap menjauh
      masuk(dari) {
        const p = cariPlanet(dari);
        salam = nanti = null; suara.henti();
        if (p) {
          pernah[p.id] = true;
          P.x = p.x; P.z = p.z;
          let t = sasaran();
          if (!t || t === p) t = {x: 0, z: 0};
          let a = Math.atan2(t.x - p.x, t.z - p.z);
          // jangan menghadap Matahari lurus-lurus
          const keMatahari = Math.atan2(-p.x, -p.z);
          if (Math.abs(wrap(a - keMatahari)) < .5) a = keMatahari + (wrap(a - keMatahari) >= 0 ? .5 : -.5);
          P.x = p.x + Math.sin(a) * (DEKAT(p) + 6); P.z = p.z + Math.cos(a) * (DEKAT(p) + 6);
          h = kamH = P.yaw = a; sentuh = true; laju = 6;
        }
        const t = sasaran();
        say('Kita di angkasa lagi.' + (t ? ' Ikuti panah ke ' + nama(t) + '.' : ' Terbanglah sesukamu.'), '🪐 Angkasa', 3);
      },
      langkah(dt) {
        waktu += dt;
        if (!salam) return;
        if (!salam.diucap) { if (waktu > 1.2) { salam.diucap = true; suara.ucap(salam.say, salam.text, 1); } }
        else if (!suara.sibuk(dt)) {
          salam = null;
          if (nanti && dekat === nanti.p) say(nanti.say, nanti.text, 2);
          nanti = null;
        }
      },
      gambar: hidup,
      tujuan() {
        const t = sasaran(), o = tujuan;
        o.tampil = !!t && dekat !== t;
        if (t) { o.x = t.x; o.z = t.z; o.y = TINGGI + t.r + 4.5; }
        return o;
      },
      petunjuk() {
        if (dekat && dekat.darat) return {say: 'Tekan tombol Mendarat, atau geser untuk terbang lagi.', text: '🛬 Mendarat?'};
        const t = sasaran();
        if (antar) return {say: 'Geser layar kalau mau menyetir sendiri.', text: '👆 Geser'};
        return t ? {say: 'Geser ke kiri atau kanan untuk belok. Ikuti panah ke ' + nama(t) + '.', text: '👆 Ikuti panah'} : {say: 'Geser untuk belok, tahan tombol besar untuk naik.', text: '👆 Geser'};
      },
      lepas() {
        R.kid.body.remove(setel.g); setel.pasang(false);
        R.arrows.ground.scale.setScalar(1); R.arrows.down.scale.setScalar(1);
        darat.innerHTML = ikonAsli; darat.setAttribute('aria-label', 'Mendarat');
      }
    });
  }
});

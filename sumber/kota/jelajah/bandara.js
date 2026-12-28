// Bandara: landasan pacu, apron, hanggar, menara, helikopter, kereta koper
import {PI,S} from 'kota-inti';
import {DARAT,APRON} from './tata.js';
import {tanah,pita,jalan,jembatan,gapura,pagar,benda} from './perkakas.js';
import {teman} from './teman.js';

let arci, heli, koper, angin, lampu, roda = 0, heliT = 0, koperT = 0;
function pesawatKecil(b, x, y, z, s) {
  b.box('#fff', x, y, z, .7 * s, .6 * s, 2.6 * s, .2 * s); b.box('#35b4ff', x, y, z, 3 * s, .18 * s, .7 * s, 0);
  b.box('#35b4ff', x, y + .1 * s, z - 1.1 * s, 1.3 * s, .14 * s, .4 * s, 0); b.box('#ff5a4f', x, y + .55 * s, z - 1.1 * s, .14 * s, .8 * s, .5 * s, 0);
}

export const bandara = {
  id: 'bandara', gerbang: 'UT', darat: DARAT.bandara,
  // halangan hanya untuk pencari jalur: badan dan sayap pesawat parkir (TAPAK di pesawat/index.js, menghadap -x, dilebihkan .2)
  halang: [{x0: APRON.x - 3.1, x1: APRON.x + 3.5, z0: APRON.z - 1.2, z1: APRON.z + 1.2}, {x0: APRON.x - 1.55, x1: APRON.x + .65, z0: APRON.z - 4.5, z1: APRON.z + 4.5}],
  bintang: [{x: 11, z: -60}, {x: 24, z: -70}, {x: 52, z: -62}],
  sapaan: [
    {x: 26, z: -49, r: 6.5, siapa: 'arci', say: 'Halo, aku Arci! Selamat datang di bandara!', text: '👋 Halo, aku Arci!', saat: a => { arci.sapa(); a.nada(660, .15, 'triangle', .1); a.nada(880, .2, 'triangle', .1, 0, .16); }},
    {x: 13, z: -52, r: 5.5, say: 'Helikopter! Baling-balingnya berputar, wuk wuk wuk!', text: '🚁 Helikopter!', saat: a => { heliT = 6; a.nada(90, 1.6, 'sawtooth', .05, 140); }},
    {x: 54, z: -57, r: 7, say: 'Itu menara bandara. Halo, pilot!', text: '🗼 Menara!', saat: a => { a.nada(880, .15, 'sine', .08); a.nada(1175, .2, 'sine', .08, 0, .2); }},
    {x: 41, z: -61, r: 4.5, say: 'Kereta koper! Tut tut!', text: '🧳 Koper!', saat: a => { koperT = 9; a.nada(520, .18, 'square', .05); a.nada(520, .2, 'square', .05, 0, .28); }}
  ],
  *siapkan(k) {
    const {pokok: b, rinci: r, padat, bayang} = k, A = this.darat[0];
    tanah(b, A, '#a8dc74', '#c9b98f');
    // landasan pacu dengan garis besar supaya jelas dari udara
    pita(b, '#4f5970', 7, -70, 61, -70, 8, .02);
    for (let x = 12; x < 56; x += 6) pita(b, '#fff', x, -70, x + 3, -70, .5, .05);
    for (const x of [8, 58]) for (let i = -3; i <= 3; i += 1.5) pita(b, '#fff', x, -70 + i, x + 2, -70 + i, .6, .05);
    // apron dan jalan penghubung
    pita(b, '#c9d0de', 21, -57, 39, -57, 13, .022);
    pita(b, '#ffd23f', 24, APRON.z, 38, APRON.z, .3, .05); pita(b, '#ffd23f', 24, APRON.z, 24, -66, .3, .05);
    jembatan(b, false, 19.6, -32.8, -46);
    jalan(b, [[15.4, -15.6], [19.6, -29], [19.6, -50], [22.5, -55]]);
    gapura(b, 19.6, -35, false, '#35b4ff', (x, y, z) => pesawatKecil(b, x, y, z, .7));
    yield;
    // hanggar beratap lengkung, pintu menghadap apron
    b.box('#8c7ae6', 45.5, 1.8, -51, 8, 3.6, 7.6, 0); b.box('#2b3346', 41.45, 1.5, -51, .1, 3, 5.6, 0);
    b.cyl('#c9d3e6', 45.5, 3.6, -51, 3.8, 3.8, 8, 10, 0, 0, PI / 2);
    padat(45.5, -51, 8, 7.6, 6.4, 0, true); bayang(46, -50.5, 11, 10.5);
    // menara pengawas (puncak benda padat 8,4: kamera pada tunduk maksimum selalu di atasnya)
    b.cyl('#fff', 57, 2.75, -52, .9, 1.3, 5.5, 8); b.cyl('#ff5a4f', 57, 1.9, -52, 1.15, 1.22, .9, 8); b.cyl('#ff5a4f', 57, 3.9, -52, 1, 1.06, .9, 8);
    b.cyl('#5ecbf5', 57, 6.2, -52, 1.55, 1.25, 1.6, 8); b.cyl('#ff5a4f', 57, 7.35, -52, .35, 1.7, .7, 8); b.cyl('#8b96ad', 57, 8.2, -52, .07, .07, 1.1, 5);
    padat(57, -52, 2.8, 2.8, 8.4, 0, true); bayang(57.6, -51.4, 7, 7);
    // taman bundar di kaki menara: menahan anak cukup jauh supaya kamera tidak masuk ke badan menara
    b.cyl('#c9b9a6', 57, .25, -52, 2.8, 2.9, .5, 12); b.cyl('#57cf74', 57, .53, -52, 2.5, 2.5, .08, 12); padat(57, -52, 5.4, 5.4, 3);
    // pesawat yang parkir di apron dibuat pesawat.js; di sini hanya badannya yang padat
    padat(APRON.x, APRON.z, 2.6, 2.2, 3, 0, true);
    yield;
    // rinci: pagar tepi, rambu, koper, kerucut
    pagar(r, A.x0 + .2, A.z0 + .2, A.x1 - .2, A.z0 + .2); pagar(r, A.x1 - .2, A.z0 + .2, A.x1 - .2, A.z1 - .2);
    pagar(r, 22.4, -46.2, A.x1 - .2, -46.2); pagar(r, A.x0 + .2, -46.2, 16.8, -46.2); pagar(r, A.x0 + .2, A.z0 + .2, A.x0 + .2, -46.2);
    for (let x = 23; x <= 37; x += 3.5) { r.cone('#ff8c1f', x, .45, -63.3, .32, .9, 6); r.box('#fff', x, .06, -63.3, .7, .1, .7, 0); }
    for (let i = 0; i < 5; i++) r.box(['#e8364f', '#2f80ed', '#ffd21f', '#7ed957', '#c99cf5'][i], 40 + (i % 3) * .9, .3 + Math.floor(i / 3) * .5, -48.5 - (i % 2) * .2, .8, .5, .55, .1);
    for (let z = -50; z >= -54; z -= 2) r.box('#ffd21f', 41.35, 2.2, z, .1, .3, .9, 0);
    r.cyl('#8a5a32', 10, 1.8, -63, .1, .12, 3.6, 6); padat(10, -63, .4, .4, 3.6);
    // tidak ada pohon di sekitar titik keluar pesawat (30, -52)
    for (const x of [6, 11, 49, 62]) k.pohon(x, -48.5, x % 3, .8);
    // helipad dan badan helikopter
    r.cyl('#8b96ad', 13, .05, -55, 3, 3, .06, 14); r.cyl('#fff', 13, .09, -55, 2.2, 2.2, .02, 14); r.cyl('#8b96ad', 13, .1, -55, 1.8, 1.8, .02, 14);
    r.box('#ff5a4f', 13, 1.2, -55, 1.7, 1.4, 2.2, .5); r.box('#bfe9ff', 13, 1.35, -53.95, 1.3, .8, .2, .1); r.box('#ff5a4f', 13, 1.35, -56.8, .35, .35, 1.8, 0);
    r.box('#fff', 13, 1.7, -57.7, .12, .9, .5, 0); for (const s of [-.7, .7]) { r.box('#2b3346', 13 + s, .28, -55, .16, .16, 2.4, 0); r.box('#2b3346', 13 + s, .5, -55, .1, .45, .1, 0); }
    r.cyl('#2b3346', 13, 2.1, -55, .12, .12, .45, 6);
    padat(13, -55.4, 2, 3, 2.4); bayang(13.3, -54.8, 4, 4.6);
    yield;
    arci = teman(k, 'arci', 26, -49, -.64);
    // kereta koper yang parkir padat supaya anak tidak berdiri di dalamnya
    padat(41, -62.7, 1.2, 4.8, 1.4);
    heli = benda(k, q => { q.box('#2b3346', 0, 0, 0, 5, .08, .34, 0); q.box('#2b3346', 0, 0, 0, .34, .08, 5, 0); q.ball('#ffd21f', 0, .1, 0, .22, 0); }, 13, 2.36, -55);
    koper = benda(k, q => {
      for (let i = 0; i < 3; i++) {
        const z = -i * 1.7;
        q.box(i ? '#c9d3e6' : '#ffd21f', 0, .6, z, 1.1, .5, 1.4, .12);
        if (i) q.box(['#e8364f', '#2f80ed'][i - 1], 0, 1.1, z, .8, .5, .9, .1); else { q.box('#ffd21f', 0, 1.05, -.3, .9, .5, .6, .15); q.ball('#ff5a4f', 0, 1.45, -.3, .16, 0); }
        for (const s of [-.55, .55]) for (const d of [-.45, .45]) q.box('#2b3346', s, .26, z + d, .18, .42, .42, 0);
      }
    }, 41, 0, -60);
    angin = benda(k, q => { for (let i = 0; i < 4; i++) q.cyl(i % 2 ? '#fff' : '#ff8c1f', .35 + i * .6, 0, 0, .42 - i * .07, .49 - i * .07, .6, 7, 0, 0, -PI / 2); }, 10, 3.7, -63);
    lampu = benda(k, q => { q.ball('#fff29a', 0, 0, 0, .3, 0); }, 57, 8.8, -52);
  },
  langkah(dt) {
    arci.langkah(dt);
    heliT = Math.max(0, heliT - dt); roda += dt * (heliT > 0 ? 16 : 2.5); heli.rotation.y = roda;
    // kereta koper berkeliling di apron setelah disapa
    if (koperT > 0) koperT -= dt;
    const a = koperT > 0 ? (9 - koperT) / 9 * PI * 2 : 0;
    koper.position.set(41 - (1 - Math.cos(a)) * 2.5, 0, -61 + Math.sin(a) * 2.2);
    koper.rotation.y = Math.atan2(-Math.sin(a) * 2.5, Math.cos(a) * 2.2);
    angin.rotation.y = Math.sin(S.t * .8) * .5; angin.rotation.z = Math.sin(S.t * 3) * .08 - .1;
    lampu.visible = Math.sin(S.t * 4) > 0;
  }
};

// Pantai: pasir, air dangkal, mercusuar, istana pasir, dermaga dan kapal, kepiting, penyu, bola pantai
import {PI,P,S} from 'kota-inti';
import {DARAT,HEWAN} from './tata.js';
import {tanah,pita,jalan,jembatan,gapura,benda,kawanan} from './perkakas.js';
import {teman} from './teman.js';

let moko, kepiting, penyu, kapal, sinar, bola, bolaT = 0, kapalT = 0;
function payung(b, x, z, w1, w2) {
  b.cyl('#fff', x, 1.3, z, .08, .08, 2.6, 5);
  for (let i = 0; i < 8; i++) {
    const a = i * PI / 4, c = (i + 1) * PI / 4;
    b.tri(i % 2 ? w1 : w2, [x, 3.1, z], [x + Math.cos(c) * 1.8, 2.3, z + Math.sin(c) * 1.8], [x + Math.cos(a) * 1.8, 2.3, z + Math.sin(a) * 1.8]);
    b.tri(i % 2 ? w1 : w2, [x, 2.9, z], [x + Math.cos(a) * 1.8, 2.3, z + Math.sin(a) * 1.8], [x + Math.cos(c) * 1.8, 2.3, z + Math.sin(c) * 1.8]);
  }
}
function kelapa(b, x, z) {
  for (let i = 0; i < 4; i++) b.cyl(i % 2 ? '#a8703c' : '#946032', x + i * i * .08, .6 + i * 1.15, z, .24 - i * .025, .3 - i * .025, 1.2, 5);
  const tx = x + .75, ty = 4.9;
  for (let i = 0; i < 6; i++) {
    const a = i * PI / 3, c = Math.cos(a), s = Math.sin(a);
    b.tri(i % 2 ? '#2e9e57' : '#46b64f', [tx, ty, z], [tx + c * 1.4 + s * .6, ty + .35, z + s * 1.4 - c * .6], [tx + c * 2.8, ty - .7, z + s * 2.8]);
    b.tri(i % 2 ? '#3fbb66' : '#62c95a', [tx, ty, z], [tx + c * 2.8, ty - .7, z + s * 2.8], [tx + c * 1.4 - s * .6, ty + .35, z + s * 1.4 + c * .6]);
  }
  b.ball('#8a5a32', tx - .2, ty - .25, z + .2, .26, 0); b.ball('#8a5a32', tx + .25, ty - .3, z - .15, .26, 0);
}

export const pantai = {
  id: 'pantai', gerbang: 'UB', darat: DARAT.pantai,
  bintang: [{x: -40, z: -52}, {x: -12, z: -68}, {x: -43, z: -68}],
  sapaan: [
    {x: -13, z: -50.5, r: 6, siapa: 'moko', say: 'Halo, aku Moko! Di pantai banyak yang bisa kita amati.', text: '👋 Halo, aku Moko!', saat: a => { moko.sapa(); a.nada(520, .15, 'sine', .12); a.nada(700, .22, 'sine', .12, 0, .17); }},
    {x: HEWAN.kepiting[0], z: HEWAN.kepiting[1], r: 5, say: 'Itu kepiting! Jalannya miring, klik klik.', text: '🦀 Kepiting!', saat: a => { kepiting.sapa(); a.nada(1200, .08, 'square', .05); a.nada(1200, .08, 'square', .05, 0, .16); }},
    {x: HEWAN.penyu[0], z: HEWAN.penyu[1], r: 5, say: 'Itu penyu! Rumahnya dibawa ke mana-mana.', text: '🐢 Penyu!', saat: a => { penyu.sapa(); a.nada(300, .4, 'sine', .1, 420); }},
    {x: -47, z: -72, r: 7, say: 'Mercusuar! Lampunya berputar, memberi tanda untuk kapal.', text: '🗼 Mercusuar!'},
    {x: -28, z: -54, r: 5.5, say: 'Wah, istana pasir besar!', text: '🏰 Istana pasir!'},
    {x: -12, z: -74, r: 6, say: 'Itu kapal! Tuuut tuuut!', text: '⛵ Kapal!', saat: a => { kapalT = 4; a.nada(160, .7, 'sawtooth', .07); a.nada(160, .9, 'sawtooth', .07, 0, .85); }},
    {x: -24, z: -64, r: 3.5, say: 'Bola pantai! Boing boing!', text: '🏐 Bola!', saat: a => { bolaT = 4; a.nada(260, .25, 'sine', .14, 700); }}
  ],
  *siapkan(k) {
    const {pokok: b, rinci: r, padat, bayang} = k, A = this.darat[0];
    tanah(b, A, '#ffe3a1', '#e9b869');
    // air dangkal dan buih di tepi utara dan barat
    pita(b, '#7fdcf2', A.x0, -75.6, A.x1, -75.6, 5, .02); pita(b, '#fff', A.x0, -73, A.x1, -73, .35, .03);
    jembatan(b, false, -19.2, -32.8, -46);
    jalan(b, [[-15.4, -15.6], [-19.2, -29], [-19.2, -50]]);
    pita(b, '#d9a066', -19.2, -50, -23, -62, 3, .025); pita(b, '#d9a066', -23, -62, -40, -64, 3, .026);
    gapura(b, -19.2, -35, false, '#ff8c2b', (x, y, z) => { b.ball('#fff', x, y, z, .75, 1); for (const [dx, c] of [[-.45, '#ff5a4f'], [.45, '#35b4ff']]) b.ball(c, x + dx, y, z + .25, .48, 0); });
    yield;
    // mercusuar merah-putih
    for (let i = 0; i < 5; i++) b.cyl(i % 2 ? '#fff' : '#ff5a4f', -47, .7 + i * 1.25, -73, 1.5 - (i + 1) * .14, 1.5 - i * .14, 1.25, 9);
    b.cyl('#2b3346', -47, 6.45, -73, 1.25, 1.25, .25, 9); b.cyl('#fff6a8', -47, 7.1, -73, .75, .75, 1.1, 8); b.cone('#ff5a4f', -47, 8.15, -73, 1.15, 1.1, 9);
    padat(-47, -73, 2.8, 2.8, 8.7, 0, true); bayang(-46.4, -72.4, 7, 7);
    // batu karang di kaki mercusuar (juga menjaga jarak kamera)
    for (let i = 0; i < 10; i++) b.ball(i % 2 ? '#a9aec0' : '#8b96ad', -47 + Math.cos(i * PI / 5) * 2.2, .3, -73 + Math.sin(i * PI / 5) * 2.2, .75, 0);
    // karang sampai ke tepi barat dan utara: tidak ada celah di belakang tempat mobil tersangkut
    for (let i = 0; i < 6; i++) { const t = i * 1.35; b.ball(i % 2 ? '#a9aec0' : '#8b96ad', -51, .3, -77.2 + t, 1.1 - i % 2 * .15, 0); if (i) b.ball(i % 2 ? '#8b96ad' : '#a9aec0', -51 + t, .3, -77.2, 1.1 - i % 2 * .15, 0); }
    b.ball('#a9aec0', -49.6, .2, -75.6, 1.3, 0);
    padat(-48.15, -74.15, 7.7, 7.7, 3);
    // istana pasir
    b.box('#f2c46d', -28, .65, -54, 3.6, 1.3, 3, 0); b.box('#e9b24f', -28, 1.55, -54, 1.8, .7, 1.6, 0); b.cone('#f2c46d', -28, 2.5, -54, 1, 1.2, 7);
    for (const [dx, dz] of [[-1.9, -1.6], [1.9, -1.6], [-1.9, 1.6], [1.9, 1.6]]) {
      b.cyl('#f2c46d', -28 + dx, .95, -54 + dz, .65, .75, 1.9, 7); b.cone('#e9b24f', -28 + dx, 2.35, -54 + dz, .8, .9, 7);
    }
    b.box('#8a5a32', -28, .5, -52.45, .8, 1, .12, 0);
    for (const [dx, y, dz, c] of [[0, 3.1, 0, '#ff5a4f'], [-1.9, 2.8, 1.6, '#35b4ff'], [1.9, 2.8, 1.6, '#7ed957']]) {
      b.box('#8a5a32', -28 + dx, y + .3, -54 + dz, .08, .9, .08, 0);
      b.tri(c, [-28 + dx, y + .75, -54 + dz], [-28 + dx, y + .25, -54 + dz], [-27.2 + dx, y + .5, -54 + dz]);
      b.tri(c, [-28 + dx, y + .25, -54 + dz], [-28 + dx, y + .75, -54 + dz], [-27.2 + dx, y + .5, -54 + dz]);
    }
    padat(-28, -54, 4.8, 4.2, 3.4, 0, true); bayang(-27.5, -53.5, 7, 6.4);
    // dermaga kayu
    for (let z = -70; z >= -79; z -= 1) b.box(z % 2 ? '#c98d52' : '#b57a42', -12, .06, z, 3, .1, .85, 0);
    yield;
    kelapa(b, -50, -50); padat(-50, -50, .7, .7, 6.4, 0, true); padat(-50, -50, 1.6, 1.6, 6.4, 2, true); kelapa(b, -38, -48.5); padat(-38, -48.5, .7, .7, 6.4, 0, true); padat(-38, -48.5, 1.6, 1.6, 6.4, 2, true);
    kelapa(b, -8, -50); padat(-8, -50, .7, .7, 6.4, 0, true); padat(-8, -50, 1.6, 1.6, 6.4, 2, true); kelapa(b, -49, -62); padat(-49, -62, .7, .7, 6.4, 0, true); padat(-49, -62, 1.6, 1.6, 6.4, 2, true); kelapa(b, -8.5, -63); padat(-8.5, -63, .7, .7, 6.4, 0, true); padat(-8.5, -63, 1.6, 1.6, 6.4, 2, true);
    for (const [x, z, a, c] of [[-44, -55, '#ff5a4f', '#fff'], [-27, -71, '#35b4ff', '#fff'], [-9, -55, '#ffd21f', '#ff8fb6']]) {
      payung(b, x, z, a, c); padat(x, z, .4, .4, 2.6); padat(x, z, 3.4, 3.4, 3.3, 2.2, true); bayang(x + .3, z + .3, 4, 4);
      for (let i = 0; i < 4; i++) r.box(i % 2 ? '#fff' : a, x + 1.4, .05, z - .9 + i * .6, 1.3, .06, .6, 0);
    }
    for (let i = 0; i < 18; i++) r.ball(['#ff8fb6', '#fff', '#ff8c4b', '#c99cf5'][i % 4], -49 + (i * 17.3) % 40, .08, -71 + (i * 7.7) % 19, .2, 0, .5);
    for (let x = -51; x < -23; x += 4) { r.box('#b57a42', x, .35, -46.3, .25, .7, .25, 0); r.ball('#ff5a4f', x, .8, -46.3, .2, 0); }
    for (const z of [-71, -79]) for (const x of [-13.6, -10.4]) r.cyl('#8a5a32', x, .3, z, .18, .2, 1.4, 5);
    yield;
    moko = teman(k, 'moko', -13, -50.5, -.55);
    kepiting = kawanan(k, q => {
      q.box('#ff5a4f', 0, .5, 0, 1.3, .55, .9, .22);
      for (const s of [-1, 1]) {
        q.ball('#fff', s * .28, 1, .35, .16, 0); q.ball('#1b2236', s * .28, 1.02, .48, .08, 0); q.ball('#ff7a6b', s * .85, .7, .55, .3, 0);
        for (let i = -1; i <= 1; i++) q.box('#e8364f', s * .8, .24, i * .3 - .1, .5, .12, .12, 0);
      }
    }, [[...HEWAN.kepiting, 0], [-37, -71, .7], [-31, -70.5, -.6]], {jalan: 1.1, laju: 1.6, angguk: .08});
    penyu = kawanan(k, q => {
      q.ball('#3f9e5a', 0, .65, 0, 1, 1, .6); q.ball('#7ed957', 0, 1.1, 0, .42, 0, .5); q.ball('#9ee06a', 0, .55, 1.15, .42, 1);
      for (const s of [-1, 1]) { q.ball('#1b2236', s * .18, .68, 1.5, .07, 0); q.box('#9ee06a', s * .95, .28, .55, .55, .16, .4, .06); q.box('#9ee06a', s * .85, .28, -.6, .45, .16, .35, .06); }
    }, [[...HEWAN.penyu, -1.2], [-10, -57, 2.4]], {jalan: .5, laju: .4, angguk: .03});
    // badan penyu padat supaya anak tidak berdiri di dalamnya
    padat(HEWAN.penyu[0], HEWAN.penyu[1], 1.6, 1.6, 1.4); padat(-10, -57, 1.6, 1.6, 1.4);
    padat(-24, -65.5, 1.2, 1.2, 1.4);
    kapal = benda(k, q => {
      q.box('#e8364f', 0, 0, 0, 5.4, 1.1, 2.4, .5); q.box('#fff', 0, .65, 0, 5, .25, 2.1, 0); q.box('#fff', -1.2, 1.35, 0, 1.6, 1.2, 1.5, .2); q.box('#35b4ff', -1.2, 1.55, .77, 1, .5, .06, 0);
      q.cyl('#8a5a32', .8, 2.9, 0, .1, .1, 4.4, 5);
      for (const s of [[1, 2], [2, 1]]) { const p = [[.95, 5, 0], [.95, 1.4, 0], [3.2, 1.6, 0]]; q.tri('#ffd21f', p[0], p[s[0]], p[s[1]]); }
    }, -12, -.2, -82);
    sinar = benda(k, q => { for (const s of [-1, 1]) q.box('#fff29a', s * 1.6, 0, 0, 2.2, .35, .35, 0); }, -47, 7.1, -73);
    for (let i = 0; i < 9; i++) r.box('#fff', -49 + i * 5 + (i % 3), .05, -76.5 + (i % 2) * 1.2, 2.4, .06, .28, 0);
    bola = benda(k, q => { q.ball('#fff', 0, 0, 0, .7, 1); for (let i = 0; i < 3; i++) q.ball(['#ff5a4f', '#35b4ff', '#ffd21f'][i], Math.cos(i * 2.1) * .4, .15, Math.sin(i * 2.1) * .4, .42, 0); }, -24, .7, -65.5);
  },
  langkah(dt, alat) {
    moko.langkah(dt);
    // air dangkal: percikan di sekitar kaki atau roda (kecuali di atas dermaga)
    if (P.z < -73.2 && P.y < .3 && Math.abs(P.x + 12) > 1.6 && Math.hypot(P.vx, P.vz) > 1 && Math.random() < dt * 30)
      alat.partikel(Math.random() < .5 ? '#fff' : '#8fdcff', P.x + (Math.random() - .5), .15, P.z + (Math.random() - .5), (Math.random() - .5) * 2, 2 + Math.random() * 2, (Math.random() - .5) * 2, .18, .5, 9);
    kepiting.langkah(dt); penyu.langkah(dt);
    if (bolaT > 0) bolaT -= dt;
    if (kapalT > 0) kapalT -= dt;
    bola.position.y = .7 + (bolaT > 0 ? Math.abs(Math.sin(bolaT * 4)) * 2.2 : 0); bola.rotation.y = S.t * (bolaT > 0 ? 3 : .3);
    kapal.position.y = -.2 + Math.sin(S.t * 1.3) * .18; kapal.rotation.z = Math.sin(S.t * .9) * .05;
    kapal.position.x = -12 + (kapalT > 0 ? Math.sin(kapalT * PI / 4) * 3 : 0);
    sinar.rotation.y = S.t * 1.4;
  }
};

// Peternakan: kandang merah, kincir, ladang, traktor, sapi, ayam, domba, kuda
import {PI,S} from 'kota-inti';
import {DARAT,HEWAN} from './tata.js';
import {tanah,pita,jalan,jembatan,gapura,pagar,benda,kawanan} from './perkakas.js';
import {teman} from './teman.js';

let badu, sapi, ayam, domba, kuda, kincir, putar = 0, putarT = 0;
const kaki = (q, warna, w, d, h, t = .24) => { for (const s of [-w, w]) for (const z of [-d, d]) q.box(warna, s, h / 2, z, t, h, t, 0); };
const mata = (q, x, y, z, r = .08) => { for (const s of [-x, x]) q.ball('#1b2236', s, y, z, r, 0); };

export const peternakan = {
  id: 'peternakan', gerbang: 'B', darat: DARAT.peternakan,
  bintang: [{x: -53, z: -27}, {x: -80, z: -12}, {x: -64, z: 5}],
  sapaan: [
    {x: -51.5, z: -15.5, r: 6.5, siapa: 'badu', say: 'Halo, aku Badu! Ayo lihat hewan di peternakan!', text: '👋 Halo, aku Badu!', saat: a => { badu.sapa(); a.nada(330, .18, 'triangle', .12); a.nada(440, .25, 'triangle', .12, 0, .2); }},
    {x: HEWAN.sapi[0], z: HEWAN.sapi[1], r: 5, say: 'Itu sapi! Moooo!', text: '🐄 Sapi!', saat: a => { sapi.sapa(); a.nada(200, .9, 'sawtooth', .07, 130, .9); }},
    {x: HEWAN.ayam[0], z: HEWAN.ayam[1], r: 5, say: 'Itu ayam! Petok petok!', text: '🐔 Ayam!', saat: a => { ayam.sapa(); for (let i = 0; i < 4; i++) a.nada(700 + i % 2 * 200, .09, 'square', .05, 0, 1 + i * .14); }},
    {x: HEWAN.domba[0], z: HEWAN.domba[1], r: 5, say: 'Itu domba! Mbeeek!', text: '🐑 Domba!', saat: a => { domba.sapa(); for (let i = 0; i < 5; i++) a.nada(420, .1, 'sawtooth', .05, 380, .9 + i * .09); }},
    {x: HEWAN.kuda[0], z: HEWAN.kuda[1], r: 5, say: 'Itu kuda! Hiiieee!', text: '🐴 Kuda!', saat: a => { kuda.sapa(); a.nada(900, .5, 'triangle', .1, 400, .9); }},
    {x: -52, z: 2, r: 6.5, say: 'Itu kincir angin! Berputar, wusss!', text: '🌀 Kincir!', saat: a => { putarT = 7; a.nada(300, 1.2, 'sine', .08, 700); }},
    {x: -79, z: -21, r: 6, say: 'Itu kandang, rumahnya hewan.', text: '🏠 Kandang!'}
  ],
  *siapkan(k) {
    const {pokok: b, rinci: r, padat, bayang} = k, A = this.darat[0];
    tanah(b, A, '#9bd65f', '#c9a36a');
    jembatan(b, true, -10.4, -32.8, -46);
    jalan(b, [[-19.5, -10.4], [-52, -10.4]]);
    pita(b, '#d9a066', -52, -10.4, -70, -12, 3.4, .028); pita(b, '#d9a066', -70, -12, -78, -19, 3, .029);
    gapura(b, -35, -10.4, true, '#e8364f', (x, y, z) => {
      b.box('#fff', x, y, z, .9, .8, 1.3, 0); b.box('#2b3346', x, y + .15, z - .25, .94, .4, .4, 0); b.box('#fff', x, y + .45, z + .8, .7, .6, .5, 0); b.box('#ff8fb6', x, y + .35, z + 1.1, .5, .3, .12, 0);
    });
    yield;
    // kandang merah beratap pelana
    // dirapatkan ke pojok barat laut: tidak ada celah tempat mobil terjepit
    const x = -79.7, z = -26.6;
    b.box('#d8433a', x, 2.2, z, 8, 4.4, 6.4, 0);
    const P = (lx, y, lz) => [x + lx, y, z + lz];
    b.quad('#8a2f2a', P(-4.5, 4.3, 3.8), P(4.5, 4.3, 3.8), P(4.5, 6.8, 0), P(-4.5, 6.8, 0));
    b.quad('#8a2f2a', P(4.5, 4.3, -3.8), P(-4.5, 4.3, -3.8), P(-4.5, 6.8, 0), P(4.5, 6.8, 0));
    b.tri('#d8433a', P(4, 4.4, 3.2), P(4, 4.4, -3.2), P(4, 6.6, 0)); b.tri('#d8433a', P(-4, 4.4, -3.2), P(-4, 4.4, 3.2), P(-4, 6.6, 0));
    b.box('#fff', x, 1.6, z + 3.22, 3, 3.2, .08, 0); b.box('#8a2f2a', x, 1.5, z + 3.28, 2.6, 2.9, .06, 0);
    for (const s of [-.62, .62]) b.rbox('#fff', x, 1.5, z + 3.34, .14, 3.7, .04, 0, 0, 0, s);
    b.box('#fff', x, 4.9, z + 3.4, 1.1, 1, .08, 0);
    padat(x, z, 8, 6.4, 6.8, 0, true); bayang(x + .7, z + .7, 12, 10);
    // menara kincir
    b.cyl('#e9eef7', -52, 3.6, 2, .5, 1.3, 7.2, 8); b.cone('#e8364f', -52, 7.9, 2, .9, 1.2, 8);
    padat(-52, 2, 2.2, 2.2, 8.4, 0, true); bayang(-51.4, 2.6, 6, 6);
    // pagar bundar di kaki kincir
    for (let i = 0; i < 12; i++) { const a = i * PI / 6; b.box('#fff', -52 + Math.cos(a) * 2.3, .4, 2 + Math.sin(a) * 2.3, .22, .8, .22, 0); }
    padat(-52, 2, 4.8, 4.8, 3);
    // ladang bergaris: tanah cokelat dan tanaman
    for (let i = 0; i < 5; i++) pita(b, '#a8703c', -82, -1 + i * 1.8, -68, -1 + i * 1.8, 1.1, .02);
    yield;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) {
      const px = -81.2 + j * 1.55, pz = -1 + i * 1.8;
      if (i % 2) { r.cone('#46b64f', px, .4, pz, .3, .7, 4); r.box('#ff8c1f', px, .12, pz, .3, .2, .3, 0); }
      else { r.cyl('#57cf74', px, .55, pz, .06, .1, 1.1, 4); r.ball('#ffd21f', px, 1.05, pz, .2, 0, 1.5); }
    }
    pagar(r, A.x0 + .2, A.z0 + .2, A.x1 - .2, A.z0 + .2); pagar(r, A.x0 + .2, A.z0 + .2, A.x0 + .2, A.z1 - .2); pagar(r, A.x0 + .2, A.z1 - .2, A.x1 - .2, A.z1 - .2);
    pagar(r, A.x1 - .2, A.z0 + .2, A.x1 - .2, -13.2); pagar(r, A.x1 - .2, -7.6, A.x1 - .2, A.z1 - .2);
    // jerami dan traktor
    for (const [hx, hz, y] of [[-74.8, -29, .8], [-74.8, -26.9, .8], [-74.8, -28, 2.1]]) r.cyl('#f0c94f', hx, y, hz, .85, .85, 1.5, 9, 0, 0, PI / 2);
    padat(-74.8, -28, 1.8, 4, 2.6); bayang(-74.4, -27.6, 3.4, 5.6);
    r.box('#2f9b4a', -63, 1.1, -27, 2.6, .9, 1.4, .2); r.box('#2f9b4a', -63.7, 2, -27, 1.1, 1.1, 1.3, .15); r.box('#bfe9ff', -63.7, 2.1, -26.3, .8, .7, .06, 0); r.cyl('#2b3346', -62.1, 2, -27, .1, .1, 1, 6);
    for (const s of [-.85, .85]) { r.torus('#2b3346', -63.8, .9, -27 + s, .65, .25, 0, 0, PI * 2, 9); r.torus('#2b3346', -62, .55, -27 + s, .36, .18, 0, 0, PI * 2, 8); r.ball('#ffd21f', -63.8, .9, -27 + s, .26, 0); }
    padat(-63, -27, 3.4, 2.3, 2.8); bayang(-62.6, -26.6, 4.6, 3.6);
    for (const [tx, tz, j] of [[-82, -15, 1], [-60, 5.5, 0], [-48, -20, 2], [-82, -5, 0]]) k.pohon(tx, tz, j, .9);
    yield;
    badu = teman(k, 'badu', -51.5, -15.5, .7, k.pokok);
    sapi = kawanan(k, q => {
      q.box('#fff', 0, 1.25, 0, 1.2, 1.1, 2, .3); q.box('#2b3346', .2, 1.5, -.35, .9, .75, .75, .25); q.box('#2b3346', -.35, 1.1, .45, .56, .6, .55, .15);
      q.box('#fff', 0, 2, 1.2, .85, .8, .7, .2); q.box('#ff8fb6', 0, 1.8, 1.6, .65, .4, .2, .08); mata(q, .25, 2.2, 1.55);
      for (const s of [-.55, .55]) { q.box('#2b3346', s, 2.3, 1.1, .32, .18, .2, 0); q.cone('#ffd9a0', s * .5, 2.55, 1.1, .1, .35, 4); }
      kaki(q, '#fff', .4, .7, .75);
    }, [[...HEWAN.sapi, .9], [-64, -20, -.5]], {jalan: 0, laju: 1, angguk: .04});
    domba = kawanan(k, q => {
      for (const [dx, y, dz, s] of [[0, 1.1, 0, .75], [0, 1.2, .55, .55], [0, 1.2, -.55, .55], [0, 1.55, 0, .55]]) q.ball('#fff', dx, y, dz, s, 0);
      q.box('#4a4f63', 0, 1.35, 1.15, .55, .6, .55, .18); mata(q, .17, 1.45, 1.45, .07); q.ball('#fff', 0, 1.72, 1.05, .26, 0); kaki(q, '#4a4f63', .3, .4, .6, .18);
    }, [[...HEWAN.domba, 1.2], [-60, -16, 2.2], [-69.5, -16, .2]], {jalan: 0, laju: 1, angguk: .07});
    kuda = kawanan(k, q => {
      q.box('#b5713d', 0, 1.6, 0, .9, .9, 1.9, .28); q.rbox('#b5713d', 0, 2.3, .95, .55, 1.3, .6, .15, .5, 0, 0); q.box('#b5713d', 0, 2.95, 1.45, .6, .6, .95, .18);
      q.box('#f2c99a', 0, 2.85, 1.95, .5, .4, .2, .06); mata(q, .31, 3.08, 1.6); q.rbox('#5a3418', 0, 2.55, .68, .2, 1.4, .3, 0, .5, 0, 0); q.rbox('#5a3418', 0, 1.5, -1.15, .26, 1.1, .26, 0, .45, 0, 0);
      for (const s of [-.2, .2]) q.cone('#5a3418', s, 3.4, 1.2, .11, .35, 4);
      kaki(q, '#8a5228', .3, .7, 1.2, .22);
    }, [[...HEWAN.kuda, -.9], [-60.5, -1.5, .6]], {jalan: 0, laju: 1, angguk: .09});
    ayam = kawanan(k, q => {
      q.ball('#fff', 0, .6, 0, .45, 1); q.ball('#fff', 0, 1.1, .3, .28, 0); q.cone('#ff8c1f', 0, 1.07, .62, .12, .28, 4); q.box('#e8364f', 0, 1.42, .28, .1, .22, .3, 0);
      mata(q, .17, 1.18, .48, .06); q.rbox('#fff', 0, .85, -.45, .14, .5, .3, 0, -.6, 0, 0); for (const s of [-.14, .14]) q.box('#ffb400', s, .14, 0, .09, .28, .09, 0);
    }, [[...HEWAN.ayam, .4], [-68, -4, 2], [-72, -5, -1.4], [-67.5, -8, 1]], {jalan: .6, laju: 1.1, angguk: .16});
    for (const [hx, hz] of [HEWAN.sapi, [-64, -20], HEWAN.kuda, [-60.5, -1.5], HEWAN.domba, [-60, -16], [-69.5, -16]]) { padat(hx, hz, 2.3, 2.3, 3.4, 0, true); bayang(hx + .2, hz + .2, 3, 3); }
    kincir = benda(k, q => {
      q.ball('#ffd21f', 0, 0, .1, .4, 0);
      for (let i = 0; i < 4; i++) { const a = i * PI / 2, c = Math.cos(a), s = Math.sin(a); q.rbox('#8a5a32', c * 1.6, s * 1.6, 0, 3.2, .14, .12, 0, 0, 0, a); q.rbox(i % 2 ? '#35b4ff' : '#ff5a4f', c * 1.9 - s * .4, s * 1.9 + c * .4, 0, 2.4, .75, .08, 0, 0, 0, a); }
    }, -52, 7.4, 2);
    // menghadap jalan masuk (timur laut)
    kincir.rotation.y = 2.4; kincir.position.x += Math.sin(2.4) * 1; kincir.position.z += Math.cos(2.4) * 1;
  },
  langkah(dt) {
    badu.langkah(dt);
    sapi.langkah(dt); domba.langkah(dt); kuda.langkah(dt); ayam.langkah(dt);
    if (putarT > 0) putarT -= dt;
    putar += dt * (putarT > 0 ? 4 : 1); kincir.rotation.order = 'YXZ'; kincir.rotation.z = putar;
  }
};

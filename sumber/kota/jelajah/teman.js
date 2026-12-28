// Arci, Badu, Moko: teman yang menunggu di kawasan. Depan = +z.
import {Bld,R,S,PI} from 'kota-inti';

const HITAM = '#241e24', KULIT = '#e4b48b', MATA = '#22304a';
// mata bulat dengan kilau, pipi merah
const wajah = (b, x, y, z, r, pipi = '#f08b7b') => {
  for (const s of [-1, 1]) { b.ball(MATA, s * x, y, z, r, 1, 1.2); b.ball('#fff', s * x + r * .35, y + r * .45, z + r * .9, r * .34, 0); b.ball(pipi, s * x * 1.75, y - r * 2, z - r * .7, r * 1.05, 0, .65); }
};

const TEMAN = {
  // adik berkostum cendrawasih: tudung kuning, kacamata pilot, bulu ekor panjang
  arci: {lengan: [-.42, .98, .05], tangan(q) { q.box('#a2432f', 0, .2, 0, .2, .42, .22, .09); q.ball(KULIT, 0, .46, 0, .13, 1); }, isi(b) {
    for (const s of [-1, 1]) { b.box('#ffa62b', s * .2, .3, 0, .2, .4, .22, .07); b.box('#a2432f', s * .2, .09, .06, .3, .18, .42, .08); }
    b.box('#a2432f', 0, .78, 0, .68, .62, .52, .22); b.ball('#d3704f', 0, .74, .2, .22, 1); b.box('#1f9d6b', 0, 1.08, .03, .66, .12, .56, .05);
    b.box('#a2432f', .42, .82, .02, .19, .48, .2, .09); b.ball(KULIT, .44, .55, .02, .12, 0);
    // tudung, wajah, poni
    b.box('#ffcf3f', 0, 1.57, -.04, 1.04, .94, .86, .38); b.box(KULIT, 0, 1.49, .27, .72, .6, .32, .17);
    b.box(HITAM, 0, 1.77, .38, .7, .15, .14, .06); for (const s of [-1, 1]) b.rbox(HITAM, s * .3, 1.66, .41, .13, .24, .08, .04, 0, 0, s * .5);
    wajah(b, .15, 1.52, .43, .062); b.box('#9c2f3a', 0, 1.33, .435, .14, .09, .03, .03);
    // kacamata pilot di dahi
    b.box('#5b3a8e', 0, 1.93, .36, .94, .09, .08, 0);
    for (const s of [-1, 1]) { b.torus('#5b3a8e', s * .2, 1.94, .42, .13, .045); b.cyl('#bdeeff', s * .2, 1.94, .4, .12, .12, .04, 10, PI / 2); }
    b.cone('#ffa62b', -.08, 2.16, -.08, .09, .32, 5); b.cone('#ffa62b', .1, 2.12, -.14, .08, .26, 5);
    // bulu ekor cendrawasih: empat pita panjang melengkung ke belakang dan samping
    for (const [s, c, t] of [[-1, '#ffa62b', 0], [1, '#ffa62b', 0], [-1, '#ffe27a', 1], [1, '#ffe27a', 1]]) {
      const p = [[s * .2, .72, -.26], [s * (.75 + t * .1), .5 - t * .1, -.5 - t * .12], [s * (1.08 + t * .06), .9 + t * .1, -.52 - t * .14], [s * (.98 - t * .1), 1.38 + t * .24, -.48 - t * .14]];
      for (let i = 0; i < 3; i++) {
        const [x0, y0, z0] = p[i], [x1, y1, z1] = p[i + 1], w = .17 - i * .035, v = w - .035;
        const A = [x0, y0 - w / 2, z0], B = [x1, y1 - v / 2, z1], C = [x1 - s * v, y1 + v / 2, z1], D = [x0 - s * w * (i ? 1 : 0), y0 + w / 2, z0];
        b.quad(c, A, B, C, D); b.quad(c, A, D, C, B);
      }
    }
  }},
  // badak jawa tukang bangun: helm kuning, rompi oranye, satu cula
  badu: {lengan: [-.62, 1.2, .05], tangan(q) { q.box('#8fa2ba', 0, .24, 0, .27, .52, .3, .12); q.ball('#9fb1c7', 0, .55, 0, .18, 1); }, isi(b) {
    for (const s of [-1, 1]) b.box('#6d7f97', s * .3, .19, .04, .38, .38, .48, .13);
    b.box('#8fa2ba', 0, .84, 0, 1.06, .96, .74, .36);
    b.box('#ff8a3d', 0, .86, .03, 1.1, .6, .76, .2); b.box('#ffe27a', 0, .86, .42, .2, .6, .03, 0); b.box('#ffe27a', 0, .7, .03, 1.12, .12, .78, .05);
    b.box('#8fa2ba', .63, .92, 0, .26, .62, .29, .12); b.ball('#9fb1c7', .65, .57, 0, .17, 0);
    // kepala, moncong, cula, telinga
    b.box('#9fb1c7', 0, 1.72, .04, 1.08, .82, .84, .34); b.box('#c3d0df', 0, 1.52, .42, .82, .46, .38, .18);
    b.cone('#fff4dc', 0, 1.82, .66, .14, .46, 7); wajah(b, .26, 1.88, .465, .082, '#f3a7a0');
    for (const s of [-1, 1]) { b.ball('#6d7f97', s * .16, 1.54, .62, .05, 0); b.rbox('#8fa2ba', s * .6, 2.02, -.05, .22, .38, .14, .09, 0, 0, -s * .7); b.rbox('#f3b6b0', s * .61, 2.02, .03, .1, .22, .03, 0, 0, 0, -s * .7); }
    b.box('#4d5d74', 0, 1.39, .61, .34, .05, .03, .02);
    // helm
    b.box('#ffc928', 0, 2.2, -.02, .94, .38, .86, .18); b.box('#ffe27a', 0, 2.23, -.02, .2, .38, .88, .08); b.box('#e8a90c', 0, 2.06, .02, 1.14, .09, 1.02, .03);
    b.cyl('#6d7f97', 0, .6, -.45, .07, .09, .4, 6, -.8); b.ball('#5b6b82', 0, .44, -.6, .11, 0);
  }},
  // komodo ilmuwan: kacamata, jas lab, ekor, kaca pembesar
  moko: {lengan: [-.52, 1.1, .1], tangan(q) {
    q.box('#dce8fa', 0, .2, 0, .22, .44, .24, .09); q.ball('#8fbb5a', 0, .46, 0, .13, 1); q.cyl('#7a3fc0', 0, .65, 0, .05, .05, .3, 6);
    q.torus('#7a3fc0', 0, 1.02, 0, .23, .06, 0, 0, PI * 2, 14); q.cyl('#c9f0ff', 0, 1.02, 0, .22, .22, .03, 14, PI / 2);
  }, isi(b) {
    for (const s of [-1, 1]) b.box('#5c8234', s * .24, .12, .08, .34, .24, .52, .1);
    b.box('#dce8fa', 0, .76, 0, .82, 1.02, .6, .22); b.box('#e6efb8', 0, .82, .29, .18, .86, .04, 0);
    for (const s of [-1, 1]) b.rbox('#a9bfe0', s * .15, 1.06, .31, .09, .4, .03, 0, 0, 0, s * .35);
    b.box('#dce8fa', .52, .86, 0, .2, .56, .22, .09); b.ball('#8fbb5a', .53, .54, .02, .13, 0);
    b.box('#8fbb5a', 0, 1.66, .04, 1.02, .78, .8, .34); b.box('#b5d67f', 0, 1.47, .32, .86, .4, .44, .18);
    for (const s of [-1, 1]) {
      b.cyl('#fff', s * .24, 1.79, .44, .18, .18, .04, 14, PI / 2); b.torus('#2f4a8a', s * .24, 1.79, .47, .19, .045, 0, 0, PI * 2, 14);
      b.ball(MATA, s * .22, 1.78, .46, .08, 1); b.ball('#fff', s * .22 + .03, 1.82, .53, .027, 0); b.ball('#4e6f2b', s * .1, 1.55, .545, .033, 0);
    }
    b.box('#2f4a8a', 0, 1.8, .47, .1, .045, .03, 0); b.box('#4e6f2b', 0, 1.38, .55, .48, .04, .02, 0);
    b.box('#f0567a', 0, 1.29, .57, .07, .18, .02, 0); for (const s of [-1, 1]) b.rbox('#f0567a', s * .045, 1.19, .57, .035, .1, .02, 0, 0, 0, s * .6);
    for (const [x, y, z, t] of [[0, 2.17, .18, .2], [0, 2.19, -.1, .24], [0, 2.1, -.36, .2]]) b.cone('#5c8234', x, y, z, t * .65, t, 4);
    // ekor menyapu tanah lalu melengkung ke samping
    for (const [x, y, z, r] of [[0, .46, -.4, .29], [.12, .32, -.62, .28], [.36, .23, -.77, .25], [.63, .2, -.77, .21], [.84, .27, -.64, .17], [.93, .43, -.5, .13]]) b.ball('#5c8234', x, y, z, r, 1);
  }}
};

// pindahkan bentuk dari titik asal ke (x, z), menghadap ry
function tempel(tujuan, b, x, z, ry) {
  const s = Math.sin(ry), c = Math.cos(ry);
  for (const [dari, ke, gx, gz] of [[b.p, tujuan.p, x, z], [b.n, tujuan.n, 0, 0]])
    for (let i = 0; i < dari.length; i += 3) ke.push(gx + c * dari[i] + s * dari[i + 2], dari[i + 1], gz - s * dari[i] + c * dari[i + 2]);
  for (const v of b.c) tujuan.c.push(v);
}

// lengan ikut menyatu dalam geometri kawasan; melambai = hanya titik-titiknya yang ditulis ulang (0 draw call tambahan).
// tujuan = k.rinci, atau k.pokok bila jatah segitiga rinci kawasan itu sudah penuh
export function teman(k, nama, x, z, ry, tujuan = k.rinci) {
  const t = TEMAN[nama], badan = new Bld(), tangan = new Bld(), s = Math.sin(ry), c = Math.cos(ry), [ax, ay, az] = t.lengan;
  t.isi(badan); tempel(tujuan, badan, x, z, ry);
  t.tangan(tangan);
  const px = x + c * ax + s * az, pz = z - s * ax + c * az, asal = tangan.p, awal = tujuan.p.length;
  const putar = (a, ke, di) => {
    const u = Math.cos(a), v = Math.sin(a);
    for (let i = 0; i < asal.length; i += 3) {
      const lx = u * asal[i] - v * asal[i + 1], lz = asal[i + 2];
      ke[di + i] = px + c * lx + s * lz; ke[di + i + 1] = ay + v * asal[i] + u * asal[i + 1]; ke[di + i + 2] = pz - s * lx + c * lz;
    }
  };
  // hanya acuan mesh yang disimpan; larik pembangun tidak boleh ikut tertahan di memori
  const acuan = tujuan.acuan || (tujuan.acuan = {});
  tempel(tujuan, tangan, x, z, ry);
  putar(.5, tujuan.p, awal);
  k.padat(x, z, 1.5, 1.5, 3); k.bayang(x + .2, z + .2, 2.6, 2.6);
  let riang = 0;
  return {
    sapa() { riang = 3.5; },
    // melambai lembut; lebih bersemangat sesaat setelah menyapa
    langkah(dt) {
      if (riang > 0) riang -= dt;
      const titik = acuan.mesh && acuan.mesh.geometry.attributes.position;
      if (!titik) return;
      putar(.5 + Math.sin(S.t * (riang > 0 ? 9 : 2.4)) * (R.reduced ? .08 : riang > 0 ? .45 : .22), titik.array, awal);
      titik.clearUpdateRanges(); titik.addUpdateRange(awal, asal.length); titik.needsUpdate = true;
    }
  };
}

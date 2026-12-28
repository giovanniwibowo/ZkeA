// Baju astronaut untuk planet: salinan dari bulan/masuk.js (Bulan tidak disentuh).
// Pakai di buat(alat): const setel = baju(alat); R.kid.body.add(setel.g); setel.pasang(true)
// dan di lepas(): R.kid.body.remove(setel.g); setel.pasang(false)
import {Group,Mesh,MeshBasicMaterial,SphereGeometry} from 'three';
import {Bld,R,PI,TAU} from 'kota-inti';

export function baju(alat) {
  const g = new Group(), b = new Bld();
  b.torus('#ffd21f', 0, 1.16, 0, .46, .09, PI / 2, 0, TAU, 18); b.box('#eef2fb', 0, .95, -.55, .7, .8, .34, .14);
  for (const s of [-1, 1]) b.cyl('#35b4ff', s * .2, .95, -.76, .14, .14, .7, 10);
  // baju putih menutup kaus, celana, dan ransel
  b.box('#f4f7ff', 0, .83, 0, .78, .66, .56, .2); b.box('#ff8c1f', 0, .58, 0, .81, .14, .59, .05); b.box('#35b4ff', 0, .9, .28, .34, .24, .08, .03);
  b.box('#f4f7ff', 0, .9, -.4, .66, .66, .3, .1);
  const ransel = new Mesh(alat.sumber.pakai(b.geometry()), alat.lambert);
  const kaca = new Mesh(alat.sumber.pakai(new SphereGeometry(.74, 18, 12)), alat.sumber.pakai(new MeshBasicMaterial({color: '#cfeeff', transparent: true, opacity: .2, depthWrite: false})));
  kaca.position.set(0, 1.6, .02);
  g.add(ransel, kaca);
  const bentuk = isi => { const q = new Bld(); isi(q); return alat.sumber.pakai(q.geometry()); };
  const lengan = bentuk(q => { q.box('#f4f7ff', 0, -.22, 0, .27, .5, .29, .1); q.box('#ff8c1f', 0, -.52, 0, .27, .25, .29, .1); });
  const kaki = bentuk(q => { q.box('#f4f7ff', 0, -.18, 0, .33, .42, .35, .09); q.box('#4a63c8', 0, -.42, .05, .34, .23, .47, .09); });
  // pasang(true) = berbaju, pasang(false) = pakaian sehari-hari lagi
  const k = R.kid, bagian = [[k.aL, lengan], [k.aR, lengan], [k.lL, kaki], [k.lR, kaki]].map(([m, baru]) => ({m, baru, asli: m.geometry}));
  return {g, pasang(b) { for (const q of bagian) q.m.geometry = b ? q.baru : q.asli; }};
}

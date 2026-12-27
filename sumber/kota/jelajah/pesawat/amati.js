// Pandangan dekat ke hewan yang sedang ditanyakan. Kamera diam (tidak bikin mual), masuk dan keluar di balik kilat,
// dan hewannya diletakkan di ruang kosong di bawah balon jawaban.
import {Mesh,MeshBasicMaterial} from 'three';
import {R,Bld,PI,TAU,clamp} from 'kota-inti';
import {HEWAN} from '../tata.js';

// RENTANG = tinggi pandangan di sekitar hewan; layar pendek diperbesar lagi
const JARAK = 17, TUNDUK = .7, RENTANG = 10, RENTANG_LEBAR = 8.5;
// hewan yang tinggi atau panjang dilihat sedikit lebih jauh supaya tidak menyentuh balon
const BESAR = {kuda: 1.35, sapi: 1.2};
export function buatAmati() {
  const b = new Bld();
  b.torus('#ffd21f', 0, 0, 0, 2.5, .16, PI / 2, 0, TAU, 28);
  const sorot = new Mesh(b.geometry(), new MeshBasicMaterial({vertexColors: true, fog: false}));
  sorot.visible = false;
  let id = null, letak = .65;
  return {
    sorot,
    get id() { return id; },
    get titik() { const [x, z] = HEWAN[id]; return {x, z}; },
    pakai(baru) {
      id = baru; letak = .65; sorot.visible = !!id;
      if (id) sorot.position.set(HEWAN[id][0], .15, HEWAN[id][1]);
      else {
        const c = R.camera;
        c.fov = c.aspect < .8 ? 66 : c.aspect < 1.25 ? 58 : 50; c.clearViewOffset(); c.updateProjectionMatrix();
      }
    },
    // dipanggil sesudah geseran pandang mesin (bingkai) supaya tidak tertimpa olehnya
    geser() {
      const w = R.ui.view.clientWidth, h = R.ui.view.clientHeight;
      R.camera.setViewOffset(w, h, 0, -(letak - .5) * h, w, h);
    },
    kamera(t) {
      const c = R.camera, [x, z] = HEWAN[id], h = R.ui.view.clientHeight, kotak = R.ui.pilih;
      // tengah ruang di bawah balon; sesudah dijawab balon hilang dan letaknya dipertahankan
      if (!kotak.hidden && kotak.firstChild) { const q = kotak.firstChild; letak = clamp(((kotak.offsetTop + q.offsetTop + q.offsetHeight) / h + 1) / 2, .55, .8); }
      c.position.set(x, 1 + JARAK * Math.sin(TUNDUK), z + JARAK * Math.cos(TUNDUK));
      c.lookAt(x, 1, z);
      c.fov = 2 * Math.atan((c.aspect > 1.4 ? RENTANG_LEBAR : RENTANG) * (BESAR[id] || 1) / 2 / JARAK) * 180 / PI;
      c.updateProjectionMatrix();
      const s = 1 + Math.sin(t * 4) * .05;
      sorot.scale.set(s, 1, s);
    }
  };
}

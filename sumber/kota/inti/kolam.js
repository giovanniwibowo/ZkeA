// Kolam objek: satu InstancedMesh, semua slot dibuat di awal
import {InstancedMesh,Object3D,DynamicDrawUsage,Color} from 'three';

export function makeKolam(geometri, material, n) {
  const mesh = new InstancedMesh(geometri, material, n), o = new Object3D(), isi = new Array(n).fill(false), c = new Color();
  mesh.instanceMatrix.setUsage(DynamicDrawUsage); mesh.frustumCulled = false; o.rotation.order = 'YXZ';
  let terpakai = 0;
  const tulis = (i, x, y, z, ry, s, rx, rz) => {
    o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.setScalar(s); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
    mesh.instanceMatrix.needsUpdate = true;
  };
  for (let i = 0; i < n; i++) tulis(i, 0, -9, 0, 0, 0, 0, 0);
  mesh.visible = false;
  return {
    mesh,
    ambil() { const i = isi.indexOf(false); if (i >= 0) { isi[i] = true; terpakai++; mesh.visible = true; } return i; },
    taruh(i, x, y, z, ry = 0, s = 1, rx = 0, rz = 0) { tulis(i, x, y, z, ry, s, rx, rz); },
    warna(i, hex) { mesh.setColorAt(i, c.set(hex)); mesh.instanceColor.needsUpdate = true; },
    lepas(i) { if (!isi[i]) return; isi[i] = false; tulis(i, 0, -9, 0, 0, 0, 0, 0); if (!--terpakai) mesh.visible = false; },
    kosong() { for (let i = 0; i < n; i++) this.lepas(i); }
  };
}

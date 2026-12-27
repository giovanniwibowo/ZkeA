// Lima cincin awan: satu InstancedMesh. Menghadap pemain supaya selalu tampak sebagai cincin.
import {MeshBasicMaterial,InstancedMesh,Object3D,DynamicDrawUsage} from 'three';
import {Bld,TAU} from 'kota-inti';

// urutan memutar ke kiri dari jalur lepas landas: pantai, peternakan, kota, bandara
export const TITIK = [[-28, 17, -70], [-66, 19, -30], [-26, 21, 14], [30, 18, 10], [22, 16, -38]];
export const TANGKAP = 5;

export function buatCincin() {
  const b = new Bld();
  b.torus('#ffc928', 0, 0, 0, 3.4, .34, 0, 0, TAU, 24);
  for (let i = 0; i < 9; i++) { const a = i * TAU / 9; b.ball(i % 2 ? '#ffffff' : '#eaf7ff', Math.cos(a) * 3.5, Math.sin(a) * 3.5, 0, .72, 0); }
  const mesh = new InstancedMesh(b.geometry(), new MeshBasicMaterial({vertexColors: true, fog: false}), TITIK.length), o = new Object3D();
  mesh.instanceMatrix.setUsage(DynamicDrawUsage); mesh.frustumCulled = false; mesh.visible = false;
  const dapat = TITIK.map(() => false), pop = TITIK.map(() => 0), sasaran = {x: 0, y: 0, z: 0};
  return {
    mesh,
    get jumlah() { return dapat.filter(Boolean).length; },
    ulang() { dapat.fill(false); pop.fill(0); },
    // cincin berikutnya yang belum dilewati (null = semua sudah)
    berikut() { const i = dapat.indexOf(false); if (i < 0) return null; [sasaran.x, sasaran.y, sasaran.z] = TITIK[i]; return sasaran; },
    // p = posisi pesawat; mengembalikan true bila sebuah cincin baru saja dilewati
    langkah(p, t, dt, tampil) {
      mesh.visible = tampil;
      if (!tampil) return false;
      let kena = false;
      for (let i = 0; i < TITIK.length; i++) {
        const [x, y, z] = TITIK[i];
        if (!dapat[i] && Math.hypot(p.x - x, p.y + 1.5 - y, p.z - z) < TANGKAP) { dapat[i] = true; pop[i] = .5; kena = true; }
        pop[i] = Math.max(0, pop[i] - dt);
        const s = dapat[i] ? pop[i] * 2.6 : 1 + Math.sin(t * 3 + i) * .05;
        o.position.set(x, y, z); o.rotation.y = Math.atan2(p.x - x, p.z - z); o.scale.setScalar(s); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      return kena;
    }
  };
}

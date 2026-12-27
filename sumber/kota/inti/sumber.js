// Pencatat sumber daya GPU milik zona: semua yang dicatat dilepas sekaligus saat pindah zona
export function buatSumber() {
  const set = new Set();
  const catat = m => {
    if (m.userData.inti) return;
    set.add(m);
    for (const k of ['map', 'alphaMap', 'emissiveMap']) if (m[k] && !m[k].userData.inti) set.add(m[k]);
  };
  return {
    // geometri, material, tekstur, atau InstancedMesh
    pakai(x) { set.add(x); return x; },
    // semua isi sebuah Object3D; aset bertanda userData.inti dilewati
    pohon(obj) {
      obj.traverse(n => {
        if (n.userData.inti) return;
        if (n.geometry) set.add(n.geometry);
        if (n.material) for (const m of [].concat(n.material)) catat(m);
        if (n.isInstancedMesh) set.add(n);
      });
      return obj;
    },
    lepas() { for (const x of set) x.dispose(); set.clear(); },
    get jumlah() { return set.size; }
  };
}

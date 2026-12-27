// Material benda kawasan: bagian yang berada di antara kamera dan anak dibuat tembus (titik-titik, 3 dari 4 piksel dibuang),
// sehingga benda apa pun di kawasan, termasuk yang ditambahkan kelak, tidak pernah menutupi anak. Tanah tidak ikut.
import {Vector3} from 'three';
import {R,S,P} from './keadaan.js';

export const TEMBUS = {jalan: 1.5, mobil: 2.2, depan: .4, tanah: .45};
const U = {uAnak: {value: new Vector3()}, uLubang: {value: 0}};
const salinan = new Map();
// satu salinan tembus per material asal (lambert inti, penanda misi)
function buat(asal) {
  let bahan = salinan.get(asal);
  if (bahan) return bahan;
  salinan.set(asal, bahan = asal.clone()); bahan.userData = {inti: true};
  bahan.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = 'varying float vTinggi;\nvarying vec3 vLihat;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vec4 dunia = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
      dunia = instanceMatrix * dunia;
      #endif
      vTinggi = (modelMatrix * dunia).y; vLihat = mvPosition.xyz;`);
    s.fragmentShader = 'uniform vec3 uAnak;\nuniform float uLubang;\nvarying float vTinggi;\nvarying vec3 vLihat;\n' + s.fragmentShader.replace('void main() {', `void main() {
      if (uLubang > 0.0 && vTinggi > ${TEMBUS.tanah} && -vLihat.z < -uAnak.z - ${TEMBUS.depan}) {
        vec2 q = vLihat.xy * (uAnak.z / vLihat.z) - uAnak.xy;
        if (length(q * vec2(1.0, .8)) < uLubang && mod(floor(gl_FragCoord.x) + 2.0 * floor(gl_FragCoord.y), 4.0) > .5) discard;
      }`);
  };
  bahan.customProgramCacheKey = () => 'tembus';
  return bahan;
}
function sebelum(renderer, scene, camera) {
  U.uAnak.value.set(P.x, P.y + 1, P.z).applyMatrix4(camera.matrixWorldInverse);
  U.uLubang.value = S.mode === 'walk' ? TEMBUS.jalan : S.mode === 'car' ? TEMBUS.mobil : 0;
}
// ganti material semua mesh pejal di bawah obj (bukan bayangan, papan bergambar, atau benda transparan)
export function tembus(obj) {
  obj.traverse(n => {
    const m = n.material;
    if (n.isMesh && m && !m.transparent && !m.map && m.customProgramCacheKey() !== 'tembus') { n.material = buat(m); n.onBeforeRender = sebelum; }
  });
}

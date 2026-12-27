// Kamera udara: di belakang atas, tidak ikut miring, laju putarnya dibatasi supaya tidak bikin mual
import {R,clamp,wrap,ease} from 'kota-inti';

export const LAJU_PUTAR = 1, LAJU_PUTAR_TENANG = .6;
export const k = {yaw: 0, laju: 0, y: 0};

export function kamera(o, dt, snap) {
  const c = R.camera, potret = c.aspect < .8, max = R.reduced ? LAJU_PUTAR_TENANG : LAJU_PUTAR;
  if (snap) { k.yaw = o.h; k.laju = 0; k.y = o.y; }
  else {
    const mau = clamp(wrap(o.h - k.yaw) * 2.5, -max, max);
    // laju putar berubah halus, tidak pernah melompat
    k.laju += clamp(mau - k.laju, -3 * dt, 3 * dt);
    k.yaw = wrap(k.yaw + k.laju * dt);
    k.y += (o.y - k.y) * ease(4, dt);
  }
  const D = potret ? 18 : 15, tunduk = potret ? .56 : .5;
  const fx = Math.sin(k.yaw), fz = Math.cos(k.yaw), datar = D * Math.cos(tunduk), tinggi = k.y + 1.5 + D * Math.sin(tunduk);
  c.position.set(o.x - fx * datar, tinggi, o.z - fz * datar);
  // titik pandang 8 unit di depan; pesawat tampak sedikit di bawah tengah layar, kota terlihat di sekelilingnya
  c.lookAt(o.x + fx * 8, tinggi - (datar + 8) * Math.tan(tunduk - .05), o.z + fz * 8);
}

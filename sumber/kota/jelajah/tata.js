// Antarmuka beku: titik-titik penting peta (x ke timur, z ke selatan)
export const APRON = {x: 30, z: -56, h: -Math.PI / 2};
export const LANDASAN = {x0: 8, x1: 60, z: -70};
// penanda misi hewan: jauh dari pesawat supaya dua ajakan tidak saling memotong
export const PENANDA_HEWAN = {x: 46, z: -59};
export const HEWAN = {sapi: [-58, -22], ayam: [-70, -6], domba: [-76, -16], kuda: [-56, -4], kepiting: [-34, -68], penyu: [-16, -60]};
export const DARAT = {
  bandara: [{x0: 4, x1: 64, z0: -78, z1: -46}, {x0: 16.1, x1: 23.1, z0: -50, z1: -29}],
  pantai: [{x0: -52, x1: -6, z0: -78, z1: -46}, {x0: -22.7, x1: -15.7, z0: -50, z1: -29}],
  peternakan: [{x0: -84, x1: -46, z0: -30, z1: 8}, {x0: -50, x1: -29, z0: -13.9, z1: -6.9}]
};

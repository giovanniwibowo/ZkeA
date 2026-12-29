// Data Penjelajah Planet (tanpa three). Jarak dan ukuran tidak skala. Matahari di pusat, semua planet setinggi TINGGI.
// Planet yang bisa didarati: darat true dan bintang 'pln_N'; bundelnya = <id>.js dari src/planet/<id>/masuk.js.
export const TINGGI = 10;
export const MATAHARI = {x: 0, z: 0, r: 12};
export const PLANET = [
  {id: 'merkurius', nama: 'Merkurius', x: 0, z: 30, r: 2.6, warna: ['#a9a6a0', '#827f7a'], darat: true, bintang: 'pln_4',
    fakta: {say: 'Itu Merkurius. Planet paling kecil dan paling dekat Matahari.', text: '🪐 Merkurius'}},
  {id: 'venus', nama: 'Venus', x: 36, z: 21, r: 3.6, warna: ['#f0c778', '#d99a4e'], darat: false, bintang: null,
    fakta: {say: 'Itu Venus. Planet paling panas.', text: '🪐 Venus'}},
  {id: 'bumi', nama: 'Bumi', x: 48, z: -28, r: 4, warna: ['#2b8fe8', '#4fc45c'], darat: true, bintang: 'pln_5',
    fakta: {say: 'Itu Bumi. Rumah kita, banyak airnya.', text: '🌍 Bumi'}},
  {id: 'mars', nama: 'Mars', x: 0, z: -68, r: 3.4, warna: ['#e0633a', '#a8401f'], darat: true, bintang: 'pln_1',
    fakta: {say: 'Itu Mars. Merah karena karat besi.', text: '🔴 Mars'}},
  {id: 'jupiter', nama: 'Jupiter', x: -76, z: -44, r: 9, warna: ['#e0b078', '#b9713f'], darat: true, bintang: 'pln_3',
    fakta: {say: 'Itu Jupiter. Planet paling besar.', text: '🪐 Jupiter'}},
  {id: 'saturnus', nama: 'Saturnus', x: -92, z: 53, r: 7, warna: ['#ecd58a', '#c9a86a'], darat: true, bintang: 'pln_2',
    fakta: {say: 'Itu Saturnus. Cincinnya terdiri dari es dan batu.', text: '🪐 Saturnus'}},
  {id: 'uranus', nama: 'Uranus', x: 0, z: 118, r: 5.2, warna: ['#9fe8ee', '#6cc6d6'], darat: false, bintang: null,
    fakta: {say: 'Itu Uranus. Berputar sambil miring.', text: '🪐 Uranus'}},
  {id: 'neptunus', nama: 'Neptunus', x: 109, z: 63, r: 5, warna: ['#4a76e8', '#2f4fb8'], darat: false, bintang: null,
    fakta: {say: 'Itu Neptunus. Paling jauh, anginnya sangat kencang.', text: '🪐 Neptunus'}}
];

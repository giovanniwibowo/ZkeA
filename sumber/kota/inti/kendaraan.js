// Angka rasa berkendara. Baris mobil = rasa mobil merah v14, jangan diubah.
// belok [kuat, batas]; gas/rem = kecepatan mengejar laju; r + poros = lingkaran tabrak sepanjang badan
// jalur = geser ke KIRI dari garis tengah jalan; duduk = posisi anak; keluar = jarak turun
export const PAR = {
  mobil: {laju: 11, belok: [5, 3], gas: 2, rem: 3, r: 1.3, poros: [0], roda: .46, miring: .0045, angguk: .006, kamJarak: 11.5, kamTunduk: .44, jalur: 0, duduk: [-.25, .5, 0], keluar: 2.3, bayang: [2.8, 4.2]},
  bus: {laju: 9, belok: [4, 2.2], gas: 1.6, rem: 3, r: 1.4, poros: [-2, 0, 2], roda: .62, miring: .002, angguk: .003, kamJarak: 14, kamTunduk: .5, jalur: 1.45, duduk: [2.1, .98, .5], keluar: 2.6, bayang: [3.6, 8]},
  pemadam: {laju: 10, belok: [4, 2.4], gas: 1.8, rem: 3, r: 1.4, poros: [-2, 0, 2], roda: .62, miring: .0025, angguk: .004, kamJarak: 14, kamTunduk: .5, jalur: 1.45, duduk: [2.3, 1.7, 0], keluar: 2.6, bayang: [3.6, 8]},
  ekskavator: {laju: 6, belok: [4, 2], gas: 2, rem: 4, r: 1.5, poros: [-.6, .6], roda: .5, miring: 0, angguk: .002, kamJarak: 13, kamTunduk: .5, jalur: 1.45, duduk: [-.9, 1.5, .45], keluar: 2.8, bayang: [4, 5.4]},
  // mobil Bulan: senyap (tanpa bunyi mesin, klakson, dan debu jalan)
  rover: {laju: 8, belok: [4.5, 2.8], gas: 1.4, rem: 2.2, r: 1.3, poros: [0], roda: .46, miring: .004, angguk: .008, kamJarak: 11, kamTunduk: .34, jalur: 0, duduk: [-.25, .5, 0], keluar: 2.3, bayang: [2.8, 3.8], senyap: true, kata: ['Ayo jalan pakai mobil Bulan! Tunjuk arahnya.', '🛞 Mobil Bulan!']}
};
export const buatSt = () => ({x: 0, z: 0, heading: 0, speed: 0, spin: 0, roll: 0, pitch: 0, steer: 0});

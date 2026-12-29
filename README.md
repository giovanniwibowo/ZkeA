# Dari Z ke A (ZkeA)

Game edukasi anak berbasis web: kuis per usia, Jejak Huruf (telusur huruf Z sampai A dan susun kata), Kota Roket (3D, dengan Misi Kota, Bulan, dan pesawat), Penjelajah Planet (3D tata surya: terbang ke delapan planet, mendarat di Merkurius, Bumi, Mars, Jupiter, dan Saturnus), Warung Cilik, Lab Cilik, Misi Roket (Terbang Bebas, Susun Panah, dan bonus Susun Tata Surya), Ular Tangga Pintar, Tukang Bangun, Memori Nusantara, Siapa Aku?, dan Dongeng Sebelum Tidur.

Coba di: https://giovanniwibowo.github.io/ZkeA/

## Isi

| File | Fungsi |
|---|---|
| `index.html` | Seluruh game |
| `contoh-paket.pdf` | Contoh paket cetak "Keliling Indonesia" (5 halaman A4) |
| `sumber/contoh-paket.html` | Sumber PDF: buka di Chrome, lalu Cetak > Simpan sebagai PDF |
| `nunito.woff2` | Huruf Nunito, lisensi SIL Open Font License 1.1 |
| `fredoka.woff2` | Huruf judul Fredoka, lisensi SIL Open Font License 1.1 |

## Privasi

Tidak ada login, iklan, atau pelacak. Bintang dan pilihan suara disimpan di perangkat pemakai saja.

`kota.js` adalah hasil bundel `sumber/kota/` dengan three.js (lisensi MIT), hanya dimuat saat Kota Roket dibuka. `bulan.js` (Bulan) dan `jelajah.js` (kawasan luar kota dan pesawat) dimuat terpisah dan harus dirilis dari build yang sama.

`huruf.js` (Jejak Huruf) dibuat oleh `sumber/huruf/v19.py` dan hanya dimuat saat permainan itu dibuka. Versinya harus sama dengan `index.html`.

`bumi.js`, `jupiter.js`, `mars.js`, `merkurius.js`, `saturnus.js`, `tatasurya.js` (Penjelajah Planet) memakai mesin `kota.js`, dimuat hanya saat perlu, dan harus dirilis dari build yang sama. Sumbernya di `sumber/kota/planet/`; `sumber/planet/` berisi skrip rilisnya.

# Kota Roket: peta kode

Aturan arah: zona dan misi boleh memakai inti; inti tidak mengimpor zona. Hanya `main.js` yang mendaftarkan kota.

## Peta modul
| Berkas | Isi |
|---|---|
| `main.js` | titik masuk kota.js, `window.KOTA` (start/stop/pause/tick/state, daftar/muat/pindah, T, inti, dev) |
| `inti/putaran.js` | mulai/berhenti/jeda, langkah 1/60, gambar, renderer, aset inti, konteks hilang |
| `inti/keadaan.js` | `R` (acuan), `S, P, C, cam, input` (objek tetap) |
| `inti/gerak.js` | jalan kaki, `stepKendaraan` (semua kendaraan), bantuan jalan/lajur, tombol besar |
| `inti/kendaraan.js` | angka rasa berkendara per kendaraan (baris `mobil` jangan diubah) |
| `inti/tabrak.js`, `inti/kamera.js` | grid sel 4 unit, dorong keluar; kamera otomatis dan pemudaran |
| `inti/dunia.js` | pose, sapaan, panah, penanda misi |
| `inti/zona.js`, `inti/sumber.js` | daftar/muat/pasang/lepas/pindah zona; pencatat sumber daya GPU |
| `inti/misi.js` | mesin misi + `alat` |
| `inti/roket.js` | hitung mundur, terbang, angkasa (dibuat saat meluncur, dilepas saat mendarat) |
| `inti/hud.js`, `masukan.js`, `suara.js` | DOM; sentuh/papan ketik; nada dan antrean ucapan |
| `inti/mutu.js`, `simpan.js`, `kolam.js` | kualitas adaptif; `zkea_kota` v1; kolam InstancedMesh |
| `inti/api.js`, `bersama.js` | yang boleh diimpor bundel zona lain (`'kota-inti'`, `'three'`) |
| `kota/zona.js`, `bangun.js`, `kendaraan3d.js` | zona kota: bintang, cuci, mobil; dunia; bus, pemadam, ekskavator |
| `misi/*.js` | satu berkas per misi; `daftar.js` |
| `geo.js, actors.js, space.js, icons.js` | pembuat geometri, aktor (pemain = Zavi), angkasa, ikon |
| `jelajah/teman.js` | Arci, Badu, Moko di kawasan |

## Menambah misi
1. Isi `misi/<id>.js` (antarmuka di `/home/claude/work/kota16/MISI_SIAP.txt`, contoh `misi/bus.js`).
2. Misi baru di luar empat yang ada: tambah satu baris di `misi/daftar.js`. Ikon tombol/stiker ada di `icons.js`.
3. Jenis langkah: pergi, hitung, pilih, tahan, antar, patuh, tunggu. Jenis baru hanya bila dipakai >= 2 misi.
4. Selalu bisa selesai: `pandu()` di `inti/misi.js`. 20 dtk tanpa kemajuan atau 2 salah: panah dan kalimat petunjuk. 40 dtk
   tanpa kemajuan, 3 salah, atau langkah berpindah lewat 26 dtk: pemandu mengantar tanpa tabrakan (zona boleh memberi `antar(x,z,t,o)`,
   kota: `kota/lajur.js`). Langkah pilih/tahan menunggu 45 dtk (30 bila sudah mencoba) lalu pemandu memberi contoh.
   Pemandu = karakter di balon (`pemandu()` di `inti/suara.js`): Zavi biasa, Badu saat misi kota, Arci di Bulan dan pesawat.
   Gambarnya `#kw-NAMA` dari halaman induk. `say(..., done, siapa)` dan `sapaan.siapa` memilih pembicara lain.
   Langkah dan pujian menunggu ucapan selesai (`alat.bicara()`). Pandangan sementara: `alat.lihat(yaw, geserX, geserZ)`.
5. Benda yang hanya milik satu misi dibuat di mesh sendiri lewat `alat.tambah`, `visible=false` di luar misi (contoh `misi/lampu.js`).

## Menambah zona
1. `src/<id>/masuk.js`: `window.KOTA.daftar({id, versi: VERSI, buat(alat) {...}})`, impor hanya dari `'three'` dan `'kota-inti'`.
   Nama yang belum diekspor ditambah di `bersama.js` / `inti/api.js`.
2. Daftarkan nama berkas di `BERKAS` (`inti/zona.js`) dan di `dev/build.sh`.
3. `buat(alat)` mengembalikan: `id, grup, padat, lis, pudar, fisika{gravitasi,lompat,laju,batas,tepi,pagar,lowong,amanBatas,aman}, tanah(x,z),
   langit{bg,senja,malam,dekat,jauh,kubah}, mulai, landasan{x,z,turun,parkir}, jalan|null, kendaraan[], misi[], sapaan[], tercebur,
   halo(), langkah(dt), gambar(dt), tampil(b), sudahNyetir(), meluncur(), pulang(), petunjuk(), tujuan(), lepas()`;
   opsional `sesi(), masuk(dari), keluar(), misiMulai(def), misiUsai(def)`. Contoh terkecil: `dev/zona-uji.src.js`.
4. Kepemilikan: semua yang ada di `grup` dilepas otomatis. Tekstur/material yang tidak menempel di `grup` catat lewat `alat.sumber.pakai(x)`.
   Aset inti (`alat.lambert`, `alat.lembut`) bertanda `userData.inti`, jangan dilepas.
5. Pindah: `KOTA.pindah(id)` (muat skrip, lepas zona lama, pasang yang baru). Skrip versi lain ditolak.

## Kawasan (petak) dan paket jelajah (v17)
`inti/petak.js` memuat `jelajah.js` 2 dtk sesudah kota tampil, merakit bertahap, lalu membuka gerbang. Gagal atau versi beda: palang tetap
tertutup, kota lama main seperti biasa. Menambah kawasan: `jelajah/<id>.js` (`id, gerbang, darat, bintang, sapaan, *siapkan(k), langkah?, lepas?`)
+ titik di `jelajah/tata.js` + satu baris di `jelajah/masuk.js` + satu gerbang di `kota/bangun.js` dan teks palang di `inti/petak.js`.
Kotak pertama `darat` = daratan utama (ukuran jarak), berikutnya koridor (harus menumpang >= 3 unit di kedua ujung).
`k.pokok` selalu tampak (<= 2.500 segitiga), `k.rinci`/`k.kolam`/`k.tambah` hanya saat dekat (<= 6.000 segitiga, <= 7 draw call).
Benda padat tinggi: puncak <= 8,7 dan beri alas lebar, supaya kamera tidak masuk. Uji: `hitung.py`, `uji_kawasan.py`, `udara.py`, `foto17.py`.

## Bulan (Tahap 2)
`bulan/masuk.js` (dunia, rover, jejak, kejutan) dan `bulan/misi.js` (Batu Bulan, Panel Surya). Perjalanan diatur `inti/roket.js`:
- fase `pilih` (hanya bila `hooks.jelajah`; menunggu ucapan, lalu diam 12 dtk = pulang), `menuju` (zona Bulan dirakit bertahap), lalu mendarat; `bulan.js` gagal dimuat = pulang ke kota.
- pulang: Bulan dilepas, zona kosong `angkasa`, kota dirakit bertahap (`def.siapkan`, ~6 ms per langkah), lalu `pemanas()` mengunggah ke GPU.
- shader terkompilasi ditahan (`tahanProgram`), geometri/tekstur tetap dilepas.
- zona boleh punya `stiker(def)`, `mendarat`, `sambutan`, `langit.tetap`, `fisika.kamTunduk`; kendaraan `par.senyap`.
- rekor `kota_5`: mendarat pertama + tiap misi (maks 3), disimpan di `zkea_kota` (`bulan.darat`, `misi.batu`, `misi.panel`).

## Menambah planet (v20, Penjelajah Planet)
Berkas bersama: `planet/data.js` (tanpa three), `planet/bersama.js` (data `zkea_planet`, bintang, stiker, pindah bertirai, tombol pulang,
`dasarZona`), `planet/baju.js`. Zona: `planet/tatasurya/` (hub), `planet/merkurius/`, `planet/bumi/`, `planet/mars/`, `planet/jupiter/`,
`planet/saturnus/` (lima tempat mendarat; Venus, Uranus, Neptunus hanya dilihat dari hub).

Delapan planet sudah ada di hub; yang biasanya ditambah adalah planet yang bisa didarati.
1. `src/planet/<id>/masuk.js` (+ `misi.js`): `window.KOTA.daftar({id, versi: VERSI, siapkan, buat})`, impor hanya `'three'`, `'kota-inti'`,
   dan `../` (data, bersama, baju). `build.sh` dan `v21.py` menemukan `masuk.js` sendiri.
   - `siapkan` generator yang `yield` antarbagian; tanpa DOM, tanpa `R.kid`/`R.zona`.
   - pakai `dasarZona`, `tombolPulang`, `stikerPlanet`; `sesi()` tidak boleh `say()`. `lepas()` melepas semua DOM dan bagian di tubuh anak.
   - misi wajib `rekor(bintang)` yang memanggil `catatMain` (tanpa itu inti menulis ke bintang dan stiker Kota).
   - **jangan memberi nama `langkah` pada fungsi misi buatan zona.** Mesin misi memanggil `def.langkah(dt, alat, bag)` tiap langkah;
     bila zona juga memanggilnya, waktu terhitung dua kali (kejadian di Saturnus, sekarang `pantau()`).
2. `data.js`: `darat: true` dan `bintang: 'pln_N'` (N satu angka, belum dipakai; `pln_0` = bintang kunjungan).
3. `v21.py`: tambah `'pln_N'` ke daftar `totalStarsAll`.
4. Yang menyebut tempat satu per satu dan harus ikut diubah: `STIKER` dan `ICONS.pln_<id>` di `bersama.js`,
   `TUJUAN`, `SEBUTAN`, `RINCI` di `tatasurya/masuk.js` (juga `KOL`/`DEKAT` bila bercincin), teks `v21/src/ortu.html`, README di `v21.py`.
5. Tekstur planet di hub: fungsi warna di `tatasurya/benda.js`. Pakai `tepi`/`lapis`/`garis` (bukan batas keras, supaya tidak kotak-kotak)
   dan `rupa()` untuk warna (mengurai teks di tiap titik terlalu lambat). Ukuran 512x256 untuk r >= 6, lainnya 256x128.
   - ucapan yang harus selesai (perintah ronde, salam, ajakan) lewat `ucapan()` di `bersama.js`; selama `sibuk()` celetukan ditahan.
     Perintah yang diulang tombol balon = `S.hintSay`, ditulis zona selama ronde. Uji waktu nyata: `dev/uji_suara_planet.py`.
   - diselesaikan dengan bantuan: `rekor` memberi paling banyak 2 bintang.
   - bantuan untuk zona (v21, `bersama.js`): `catatMain(id, bintang, dibantu)`, `ucapan()`, `ulangBalon(suara, aktif)`, `penjaga(detik)`.
   - sejak v21 skrip rilis = `/home/claude/work/v21.py` (basis rilis v20). Keluaran uji: `OUT=/folder/index.html`.
     Menulis ke repo hanya dengan `RILIS=1`; tanpa keduanya skrip menolak.
6. Anggaran per zona: bundel <= 40 KB gzip, <= 60 draw call, <= 60.000 segitiga; satu zona hidup pada satu waktu.
7. Uji: tambah `dev/uji_<id>.py`; jalankan `uji_fondasi.py`, `uji_tatasurya.py`, `layar_planet.py`.

## Anggaran (`dev/anggaran.py`)
kota <= 60 draw call / 60.000 segitiga; bulan <= 50 / 50.000; kota.js <= 200.000 B gzip; bulan.js dan jelajah.js <= 40.000 B;
heap naik < 3 MB per 10 menit; langkah simulasi <= 0,3 ms; memori GPU sama setelah 10x pindah zona.

## Uji (dari `dev/`)
`build.sh` (juga menulis `KOTA_V` ke `kotaui.js`; kota.js, bulan.js, kotaui.js dirilis bersama) · `jejak.py` (gerak bit demi bit terhadap v14) ·
`lama.sh` (alur lama) · `empat_uji.py` (empat misi lewat sentuhan, berurutan, acak, keluar tiap langkah) · `misi_uji.py <id>` · `uji_bulan.py [l t awalan]` · `tahan_bulan.py` · `ukur.py` · `hud_bulan.py` (5 ukuran) · `mesin_uji.py` · `tahan_uji.py` · `anggaran.py` · `fondasi.sh <uji>` (tanpa misi yang belum jadi) · `uji_fondasi.py` · `uji_tatasurya.py` · `uji_mars.py` · `uji_saturnus.py` · `uji_jupiter.py` · `uji_merkurius.py` · `uji_bumi.py` · `uji_suara_planet.py` · `uji_keliling.py` (10x semua dunia) · `layar_planet.py` (7 ukuran).

### Tahap 2 (v21), aturan untuk zona planet
- `tungguSuara(dt)` dipanggil tiap langkah selama misi, supaya suara HP lambat tidak memotong hitung ulang, pujian, atau perintah.
- Salah dihitung paling banyak sekali per ronde (Jupiter dan Saturnus juga paling banyak dua per misi); bintang yang direkam 3 hanya bila mandiri tanpa salah, selebihnya 2 (sama dengan anak diam).
- Pesta misi planet tidak menampilkan atau mengucapkan jumlah bintang; satu-satunya yang terlihat adalah simpanan (`catatMain`).
- Hub: panah mengikuti Mars, Saturnus, Jupiter, Bumi, Merkurius yang belum dimainkan. Stiker: semua di angkasa, satu di dalam planet.
- Diantar pemandu (`S.diantar`): kendaraan tidak dijepit tepi daratan maupun tabrakan, karena jalurnya lurus melintasi air. Uji: `dev/uji_antar.py`.

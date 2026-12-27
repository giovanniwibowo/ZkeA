// Titik masuk jelajah.js: kawasan baru dan pesawat untuk kota. Hanya boleh impor 'three' dan 'kota-inti'.
// Menambah kawasan: satu berkas jelajah/<id>.js + satu baris di sini + satu gerbang di kota.
import {bandara} from './bandara.js';
import {pantai} from './pantai.js';
import {peternakan} from './peternakan.js';
import {pesawat} from './pesawat/index.js';

/* global VERSI */
window.KOTA.daftarPaket({id: 'jelajah', untuk: 'kota', versi: VERSI, petak: [bandara, pantai, peternakan], pesawat});

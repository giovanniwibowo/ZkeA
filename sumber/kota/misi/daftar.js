// Daftar misi kota. Berkas misi lain cukup mengisi dirinya sendiri; daftar ini tidak perlu diubah.
import {bus} from './bus.js';
import {pemadam} from './pemadam.js';
import {ekskavator} from './ekskavator.js';
import {lampu} from './lampu.js';
export const MISI = [bus, pemadam, ekskavator, lampu].filter(Boolean);

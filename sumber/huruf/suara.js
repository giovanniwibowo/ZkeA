// ── SUARA INDONESIA (dipakai semua permainan) ──
// Kode bahasa: id, id-ID, id_ID, ind, serta kode lama Android in, in-ID, in_ID. Suara Inggris tidak pernah dipilih.
const suaraKode = v => String((v && v.lang) || '').toLowerCase().split(/[-_]/)[0];
function suaraCari() {
  let semua = [];
  try { semua = [...((window.speechSynthesis && speechSynthesis.getVoices()) || [])]; } catch (e) {}
  const pilih = kode => { const c = semua.filter(v => kode.includes(suaraKode(v))); return c.find(v => v.localService) || c[0] || null; };
  const id = pilih(['id', 'in', 'ind']), ms = id ? null : pilih(['ms', 'msa', 'zsm', 'may']);
  return {voice: id || ms, status: id ? 'siap' : ms ? 'melayu' : semua.length ? 'tanpa' : 'kosong'};
}
function suaraPasang(utt) {
  utt.lang = 'id-ID';
  const v = suaraCari().voice;
  if (v) utt.voice = v;
}
// Ucapkan dengan jaminan: selesai() dipanggil tepat sekali, juga bila speak() melempar galat
// atau browser tidak pernah mengirim onend (batas waktu menurut panjang teks).
var suaraKini = null, suaraBatas = 0;
function suaraUcap(utt, selesai, gagal = selesai) {
  let sudah = false, lagi = 0;
  const akhiri = fn => { if (sudah) return; sudah = true; if (suaraKini === utt) { suaraKini = null; clearTimeout(suaraBatas); } if (fn) fn(); };
  const habis = () => {
    if (suaraKini === utt && window.speechSynthesis.speaking && lagi++ < 3) suaraBatas = setTimeout(habis, 3000);
    else akhiri(selesai);
  };
  utt.onend = () => akhiri(selesai);
  utt.onerror = () => akhiri(gagal);
  clearTimeout(suaraBatas);
  suaraKini = utt;
  suaraBatas = setTimeout(habis, 2500 + String(utt.text).length * 140);
  try { speechSynthesis.speak(utt); } catch (e) { setTimeout(() => akhiri(gagal), 0); }
}
function suaraHenti() {
  clearTimeout(suaraBatas);
  suaraKini = null;
  try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
}
// Nama huruf dalam ejaan Indonesia: satu-satunya tabel, ubah di sini bila perlu
const EJA = 'a be ce de e ef ge ha i je ka el em en o pe ki er es te u ve we eks ye zet'.split(' ');
const eja = L => EJA[L.charCodeAt(0) - 65];
// Kuis Belajar: huruf kapital yang berdiri sendiri diucapkan dengan ejaan (teks di layar tidak berubah)
const ejaTeks = t => String(t).replace(/(?<![\p{L}\p{N}'-])[A-Z](?![\p{L}\p{N}'-])/gu, eja);
const HURUF_SAJA = /^[A-Z](, [A-Z])*$/;
const ejaPilihan = v => HURUF_SAJA.test(v) ? ejaTeks(v) : v;
function ejaSoal(q, teks) {
  return /huruf|alfabet/i.test(q.q + ' ' + (q.desc || '')) || q.choices.some(c => HURUF_SAJA.test(c)) ? ejaTeks(teks) : teks;
}

// ── CEK SUARA (halaman Orang tua) ──
let cekRun = 0, cekTimer = null;
function cekTulis() {
  const el = document.getElementById('cekStatus');
  const {voice, status} = suaraCari();
  el.textContent = !window.speechSynthesis ? 'Suara Indonesia: tidak terdeteksi (browser ini tidak mendukung suara)'
    : status === 'siap' ? `Suara Indonesia: siap (${voice.name})`
    : status === 'melayu' ? `Suara Indonesia: belum ada. Sementara memakai suara Melayu (${voice.name})`
    : status === 'tanpa' ? 'Suara Indonesia: belum ada'
    : 'Suara Indonesia: tidak terdeteksi. Coba dengarkan; bila logatnya asing, pasang dengan langkah di bawah.';
  el.dataset.status = status;
}
function cekStop() {
  cekRun++; clearTimeout(cekTimer);
  document.querySelectorAll('#cekHuruf .on').forEach(b => b.classList.remove('on'));
}
const cekSorot = i => [...document.getElementById('cekHuruf').children].forEach((b, k) => b.classList.toggle('on', k === i));
function cekSatu(i) {
  cekStop(); cekTulis();
  if (suaraCari().status === 'tanpa') { showToast('Suara Indonesia belum ada di perangkat ini', 2600); return; }
  cekSorot(i);
  speakFact(EJA[i], true);
  cekTimer = setTimeout(cekStop, 1500);
}
function cekSemua() {
  cekStop(); cekTulis();
  if (muted) { showToast('🔇 Suara sedang dimatikan'); return; }
  if (!window.speechSynthesis) return;
  const run = cekRun;
  // huruf hanya diucapkan bila ada suara Indonesia/Melayu, atau daftar suara tidak diketahui
  const n = suaraCari().status === 'tanpa' ? 0 : 26;
  const step = i => {
    if (run !== cekRun || muted) return;
    clearTimeout(cekTimer);
    if (i >= n) { cekStop(); return; }
    cekSorot(i);
    let lewat = false;
    const next = () => { if (lewat || run !== cekRun) return; lewat = true; clearTimeout(cekTimer); cekTimer = setTimeout(() => step(i + 1), 250); };
    speakFact(i < 0 ? 'Halo! Ini uji suara bahasa Indonesia.' : EJA[i], false, next);
    cekTimer = setTimeout(next, i < 0 ? 5000 : 2200);
  };
  step(-1);
}
function cekBuka() {
  const g = document.getElementById('cekHuruf');
  if (!g.children.length) g.innerHTML = EJA.map((t, i) => `<button onclick="cekSatu(${i})" aria-label="Ucapkan ${String.fromCharCode(65 + i)}">${String.fromCharCode(65 + i)}</button>`).join('');
  cekTulis();
  setTimeout(cekTulis, 1200);
}
try { speechSynthesis.addEventListener('voiceschanged', () => cekBuka()); } catch (e) {}

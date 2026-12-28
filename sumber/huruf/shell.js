// ── JEJAK HURUF: isi permainan ada di huruf.js, dimuat saat dibuka ──
let hrfLoad = null, hrfRun = 0;
// diisi skrip rilis dari isi huruf.js
const HRF_V = '__HRF_V__';
function hrfFetch() {
  if (window.HURUF && HURUF.V === HRF_V) return Promise.resolve();
  return hrfLoad || (hrfLoad = new Promise((ok, no) => {
    const s = document.createElement('script');
    const fail = () => { s.remove(); hrfLoad = null; delete window.HURUF; no(new Error('huruf.js')); };
    s.src = 'huruf.js?v=' + HRF_V;
    s.onload = () => window.HURUF && HURUF.V === HRF_V ? ok() : fail();
    s.onerror = fail;
    document.head.appendChild(s);
  }));
}
function showHrf(mode) {
  showScreen('hrfGame');
  hrfBoot(mode);
}
function hrfBoot(mode) {
  const run = ++hrfRun, body = document.getElementById('hrfBody');
  document.getElementById('hrfTitle').textContent = 'Jejak Huruf';
  body.innerHTML = '<div class="hrf-muat"><p>Menyiapkan huruf…</p></div>';
  hrfFetch().then(() => {
    if (run === hrfRun && activeScreen() === 'hrfGame') HURUF.start(mode);
  }).catch(e => {
    if (run !== hrfRun) return;
    console.warn(e);
    body.innerHTML = '<div class="hrf-muat"><p>Hurufnya belum terbuka. Periksa internetmu, lalu coba lagi.</p><button class="big-btn">🔁 Coba lagi</button></div>';
    body.querySelector('button').onclick = () => hrfBoot(mode);
    speakFact('Hurufnya belum terbuka. Tekan tombol coba lagi, ya.');
  });
}
function hrfStop() {
  hrfRun++;
  if (window.HURUF) HURUF.stop();
}
function hrfBack() {
  if (window.HURUF && document.querySelector('#hrfBody .hrf')) HURUF.back(); else showHome();
}

// ── KOTA ROKET dan PENJELAJAH PLANET: satu layar, memuat mesin 3D hanya saat dibuka ──
let kotaLoad = null, kotaRun = 0, kotaTalk = 0, kotaMode = 'kota', kotaUlang = false, kotaArtAsli = '';
// diisi dev/build.sh; bulan.js memakai versi yang tertanam di kota.js, bukan yang ini
const KOTA_V = '7826493fe0';
const kotaEl = id => document.getElementById(id);
// teks, zona awal, dan bintang yang sah tiap permainan di layar kotaGame
const KOTA_MAIN = {
  kota: {zona: 'kota', judul: '🏙️ Kota Roket', bintang: /^kota_[0-6]$/, art: '',
    muat: 'Membangun kota…', gagal: 'Kotanya belum terbuka', gagalUcap: 'Kotanya belum terbuka. Tekan tombol coba lagi, ya.', henti: 'Tidak apa-apa. Ayo buka lagi kotanya.'},
  planet: {zona: 'tatasurya', judul: '🪐 Penjelajah Planet', bintang: /^pln_[0-9]$/,
    art: '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#241a52"/><g fill="#fff"><circle cx="28" cy="32" r="2"/><circle cx="92" cy="28" r="2.5"/><circle cx="96" cy="86" r="2"/><circle cx="32" cy="92" r="1.5"/></g><circle cx="60" cy="62" r="24" fill="#e8c060"/><ellipse cx="60" cy="63" rx="42" ry="12" fill="none" stroke="#fff" stroke-width="6" transform="rotate(-16 60 63)"/></svg>',
    muat: 'Menyiapkan kapal…', gagal: 'Angkasanya belum terbuka', gagalUcap: 'Angkasanya belum terbuka. Tekan tombol coba lagi, ya.', henti: 'Tidak apa-apa. Ayo buka lagi.'}
};
// Panel diucapkan setelah jeda singkat agar nama permainan dari ubin tidak terpotong
function kotaTell(text) {
  clearTimeout(kotaTalk);
  kotaTalk = setTimeout(() => { if (!document.hidden && activeScreen() === 'kotaGame') speakFact(text); }, 1200);
}
function kotaPanel(title, text, go, fn, wait) {
  kotaEl('kotaTitle').textContent = title;
  kotaEl('kotaText').textContent = text;
  const b = kotaEl('kotaGo'), p = kotaEl('kotaPanel');
  b.hidden = !go; b.textContent = go || ''; b.onclick = fn || null;
  p.classList.toggle('wait', !!wait); p.hidden = false;
  kotaEl('kotaStage').classList.add('blocked');
  clearTimeout(kotaTalk);
  kotaEl('kotaPauseBtn').disabled = true;
  if (go) b.focus({preventScroll: true});
}
function kotaHide() { clearTimeout(kotaTalk); kotaEl('kotaStage').classList.remove('blocked'); kotaEl('kotaPanel').hidden = true; kotaEl('kotaPauseBtn').disabled = false; }
function kotaWebgl() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return false;
    const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
    return true;
  } catch (e) { return false; }
}
// tanda "halaman sudah dimuat ulang untuk versi ini", supaya tidak berulang tanpa henti
function kotaSimpan(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); return v; } catch (e) { return null; } }
function kotaMuatUlang() {
  if (kotaSimpan('zkea_muat', KOTA_V) !== KOTA_V) return false;
  kotaSimpan('zkea_buka', '1');
  location.reload();
  return true;
}
window.addEventListener('load', () => { if (kotaSimpan('zkea_buka') === '1') { kotaSimpan('zkea_buka', null); showPlanet(); } });
function kotaFetch() {
  if (window.KOTA) return Promise.resolve();
  if (kotaSimpan('zkea_muat') === KOTA_V) kotaUlang = true;
  return kotaLoad || (kotaLoad = new Promise((ok, no) => {
    const s = document.createElement('script');
    const fail = () => { s.remove(); kotaLoad = null; no(new Error('kota.js')); };
    s.src = 'kota.js?v=' + KOTA_V + (kotaUlang ? '&u=' + Date.now() : '');
    s.onload = () => window.KOTA ? ok() : fail();
    s.onerror = fail;
    document.head.appendChild(s);
  }));
}
function showKota() { kotaBuka('kota'); }
function showPlanet() { kotaBuka('planet'); }
function kotaBuka(mode) {
  showScreen('kotaGame');
  kotaMode = mode;
  const m = KOTA_MAIN[mode], art = kotaEl('kotaArt');
  if (!kotaArtAsli) kotaArtAsli = art.innerHTML;
  art.innerHTML = m.art || kotaArtAsli;
  kotaEl('kotaGame').querySelector('.hdr-title').textContent = m.judul;
  kotaEl('kotaGame').classList.toggle('planet', mode === 'planet');
  kotaBoot();
}
// planet butuh kota.js dari rilis yang sama; salinan lama dari cache dibuang lalu diminta ulang
function kotaPlanetSiap() {
  if (window.KOTA.versi !== KOTA_V) {
    window.KOTA.stop();
    const sudah = kotaSimpan('zkea_muat') === KOTA_V;
    delete window.KOTA; kotaLoad = null; kotaUlang = true;
    kotaEl('kotaView').textContent = '';
    const salah = new Error('versi kota.js');
    // mesin lama masih ada di memori: lebih bersih memuat ulang halaman (sekali saja)
    salah.muatUlang = !sudah;
    throw salah;
  }
  return window.KOTA.muat(KOTA_MAIN.planet.zona);
}
function kotaBoot() {
  const run = ++kotaRun, m = KOTA_MAIN[kotaMode];
  if (!window.KOTA_GL && !(window.KOTA_GL = kotaWebgl())) {
    kotaPanel('Maaf, belum bisa di sini', 'HP atau browser ini belum bisa menampilkan game 3D. Coba di perangkat lain, ya. Permainan lain tetap bisa dimainkan.');
    kotaTell('Maaf, game tiga dimensi belum bisa di perangkat ini. Permainan lain tetap bisa dimainkan.');
    return;
  }
  kotaPanel(m.muat, 'Tunggu sebentar, ya.', '', null, true);
  kotaFetch().then(() => kotaMode === 'planet' && run === kotaRun ? kotaPlanetSiap() : 0).then(() => new Promise(r => setTimeout(r, 60))).then(() => {
    if (run !== kotaRun || activeScreen() !== 'kotaGame') return;
    kotaHide();
    KOTA.start(kotaEl('kotaStage'), kotaHooks);
  }).catch(e => {
    if (run !== kotaRun) return;
    console.warn(e);
    kotaPanel(m.gagal, 'Periksa internetmu, lalu coba lagi.', '🔁 Coba lagi', e.muatUlang ? () => {
      // tanpa internet, memuat ulang hanya menghasilkan halaman galat HP: panel ramah dibiarkan
      if (navigator.onLine === false) return kotaTell('Internetnya belum nyala. Coba lagi sebentar lagi, ya.');
      if (!kotaMuatUlang()) kotaBoot();
    } : kotaBoot);
    kotaTell(m.gagalUcap);
  });
}
const kotaHooks = {
  // zona pertama yang dipasang: planet tidak membangun kota dulu
  get zona() { return KOTA_MAIN[kotaMode].zona; },
  // tawarkan perjalanan ke Bulan setelah peluncuran (bulan.js)
  get jelajah() { return kotaMode === 'kota'; },
  say: (text, tapped, done) => speakFact(text, tapped, done),
  muted: () => muted,
  sound: type => playSound(type),
  audio: () => muted ? null : getAudioCtx(),
  bintang: (id, n) => { if (KOTA_MAIN[kotaMode].bintang.test(id)) setStars(id, n); },
  get reduced() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); },
  togglePause: () => kotaPause(kotaEl('kotaPanel').hidden),
  hidden: () => kotaPause(true),
  rest: () => kotaPause(true, 'Istirahat dulu, yuk!', 'Sudah 10 menit. Lihat yang jauh dan minum dulu.'),
  lost: () => { kotaPanel('Gambarnya terhenti', KOTA_MAIN[kotaMode].henti, '🔁 Coba lagi', kotaBoot); kotaTell('Gambarnya terhenti. Tekan tombol coba lagi, ya.'); }
};
function kotaPause(b, title, text) {
  if (!window.KOTA || !KOTA.state.ready) return;
  if (b) {
    if (KOTA.state.paused) return;
    KOTA.pause(true); stopTTS();
    kotaPanel(title || 'Jeda dulu', text || '', '▶ Lanjut', () => kotaPause(false));
    kotaTell(title ? title + ' ' + text : 'Jeda dulu. Tekan tombol lanjut kalau sudah siap.');
  } else if (KOTA.state.paused) { kotaHide(); KOTA.pause(false); }
}
function kotaStop() {
  kotaRun++; clearTimeout(kotaTalk);
  if (window.KOTA) KOTA.stop();
}

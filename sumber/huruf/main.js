const URUT = 'ZYXWVUTSRQPONMLKJIHGFEDCBA';
const KUNCI = 'zkea_huruf';
const $ = id => document.getElementById(id);
const pelan = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

// ── simpanan: huruf selesai per tingkat ──
function muat() {
  const set = [new Set(), new Set()];
  try {
    const d = JSON.parse(localStorage.getItem(KUNCI));
    ['a', 'b'].forEach((k, i) => { if (d && typeof d[k] === 'string') for (const L of d[k]) if (/^[A-Z]$/.test(L)) set[i].add(L); });
  } catch (e) {}
  return set;
}
let selesai = muat();
function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify({a: [...selesai[0]].join(''), b: [...selesai[1]].join('')})); } catch (e) {} }
const bintangDari = n => n >= 26 ? 3 : n >= 13 ? 2 : n >= 5 ? 1 : 0;

// ── keadaan layar ──
let view = '', tingkat = 1, huruf = 'Z', sesi = 0, dirayakan = 0;
let timers = [], raf = 0, tl = null, sk = null, tumpukan = [];
const nanti = (fn, ms) => timers.push(setTimeout(fn, ms));
function bersih() {
  timers.forEach(clearTimeout); timers = [];
  cancelAnimationFrame(raf); raf = 0;
  tl = null; sk = null;
}
// huruf tidak dibacakan: tidak ada suara Indonesia/Melayu, atau browser tanpa suara
const bisu = () => !window.speechSynthesis || suaraCari().status === 'tanpa';
// mengembalikan false bila tidak ada yang diucapkan (selesai() tidak akan dipanggil)
function ucap(teks, tapped, selesaiUcap) {
  if (bisu() || (muted && !tapped)) return false;
  speakFact(teks, tapped, selesaiUcap);
  return !muted;
}
function tandaBisu() {
  const b = bisu();
  $('hrfBody').classList.toggle('bisu', b);
  const n = document.querySelector('#hrfBody .hrf-catatan');
  if (n) n.hidden = !b;
}
function tampil(nama, judul, html, kelas = '', biarBicara) {
  bersih(); if (!biarBicara) stopTTS();
  view = nama;
  $('hrfTitle').textContent = judul;
  $('hrfBody').innerHTML = `<div class="hrf ${kelas}">${html}</div>`;
  $('hrfBody').scrollTop = 0;
  tandaBisu();
  // tap dobel tidak boleh menekan tombol di tampilan berikutnya
  const s = $('hrfGame'); s.classList.add('hold');
  setTimeout(() => s.classList.remove('hold'), 350);
  return $('hrfBody').firstElementChild;
}
const klik = (el, fn) => el.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => fn(b.dataset.a, b)));
const bintangTeks = k => '⭐'.repeat(getStars(k)) + '☆'.repeat(3 - getStars(k));
// huruf digambar dari data goresan yang sama dengan yang ditelusuri
const jalur = P => 'M' + P.map(v => v[0].toFixed(1) + ' ' + v[1].toFixed(1)).join('L');
const bentukSvg = (L, warna = '#1d3557', tebal = 16) => `<svg viewBox="-12 -12 124 164" aria-hidden="true">${BENTUK[L].map(s => `<path class="hrf-garis" d="${jalur(titik(s))}" stroke="${warna}" stroke-width="${tebal}"/>`).join('')}</svg>`;

// ── MENU ──
function menu(dariUbin) {
  const kartu = (a, nama, ket, t, d, ikon, key) => `<button class="hrf-kartu" data-a="${a}" style="--t:${t};--d:${d}">${ikon}<span><b>${nama}</b><small>${ket}</small><small>${bintangTeks(key)}</small></span></button>`;
  const el = tampil('menu', 'Jejak Huruf', `
    <div class="hrf-sapa"><svg viewBox="0 0 372 310" aria-hidden="true"><use href="#k-zavi" x="0" y="0" width="180" height="304"/><use href="#k-arci" x="145" y="48" width="224" height="262"/></svg><p>Mau main yang mana?</p></div>
    <div class="hrf-pilih">
      ${kartu(1, 'Ikuti Jalan', 'sekitar 3 tahun', '#7fd8f5', '#2f9cc2', '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="hrf-garis" d="M22 20H78L22 80H78" stroke="#33415c" stroke-width="20"/><path class="hrf-garis" d="M22 20H78L48 52" stroke="#ffc928" stroke-width="12"/><circle cx="48" cy="52" r="17" fill="#fff"/><use href="#kw-arci" x="33" y="36" width="30" height="31"/></svg>', 'hrf_0')}
      ${kartu(2, 'Tulis Huruf', '4–6 tahun', '#ffb3d3', '#dd6a9e', '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="hrf-garis" d="M50 14L20 86M50 14L80 86M32 60H68" stroke="#fff" stroke-width="13"/><circle cx="50" cy="14" r="12" fill="#1d3557"/><text x="50" y="20" font-size="17" text-anchor="middle" fill="#fff">1</text></svg>', 'hrf_1')}
      ${kartu(3, 'Susun Kata', '6–7 tahun', '#ffe26a', '#d6ac0c', '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#fff"><rect x="4" y="30" width="28" height="36" rx="6"/><rect x="36" y="30" width="28" height="36" rx="6"/><rect x="68" y="30" width="28" height="36" rx="6"/></g><g font-size="26" font-weight="700" text-anchor="middle" fill="#1d3557"><text x="18" y="57">T</text><text x="50" y="57">A</text><text x="82" y="57">S</text></g></svg>', 'hrf_2')}
    </div>
    <p class="hrf-catatan" hidden>Untuk orang tua: suara Indonesia belum ada. Cara memasang: halaman Orang tua → Cek suara.</p>`, '', dariUbin);
  klik(el, a => {
    if (a === '3') { kataMulai(); return; }
    tingkat = +a; peta();
  });
  let n = 0;
  const tunggu = () => { if (suaraKini && n++ < 40) nanti(tunggu, 150); else ucap('Mau main yang mana?'); };
  nanti(tunggu, 700);
}

// ── PETA Z → A ──
const berikut = () => [...URUT].find(L => !selesai[tingkat - 1].has(L)) || '';
function peta() {
  const el = tampil('peta', tingkat === 1 ? 'Peta Z → A' : 'Tulis: Z → A', '<div class="hrf-peta"></div>');
  petaIsi(el.firstElementChild);
  nanti(() => ucap('Pilih hurufnya.'), 500);
}
function petaIsi(box) {
  const w = box.clientWidth, h = box.clientHeight;
  let cols = 5, sel = 0;
  for (let c = 4; c <= 13; c++) { const s = Math.min(w / c, h / Math.ceil(26 / c)); if (s > sel) { sel = s; cols = c; } }
  const rows = Math.ceil(26 / cols), cw = w / cols, ch = Math.min(h / rows, sel * 1.5), d = Math.min(sel - 12, 104), atas = Math.max(0, (h - ch * rows) / 2);
  const pos = [...URUT].map((L, i) => [cw * (i % cols + .5), atas + ch * (Math.floor(i / cols) + .5)]);
  const set = selesai[tingkat - 1], next = berikut();
  box.innerHTML = `<svg width="${w}" height="${h}" aria-hidden="true"><path d="${pos.map((p, i) => (i % cols ? 'L' : 'M') + p.join(' ')).join('')}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 13"/></svg>` +
    [...URUT].map((L, i) => `<button class="hrf-pos${set.has(L) ? ' selesai' : ''}${L === next ? ' lanjut' : ''}" data-a="${L}" style="width:${d}px;height:${d}px;left:${pos[i][0] - d / 2}px;top:${pos[i][1] - d / 2}px" aria-label="Huruf ${L}${set.has(L) ? ', selesai' : ''}">${bentukSvg(L)}${set.has(L) ? `<i class="hrf-bintang">⭐</i>${gambar(BENDA[L], ' hrf-kecil')}` : ''}</button>`).join('');
  klik(box, telusur);
}

// ── TELUSUR ──
// Letak nomor tiap goresan: dekat titik awalnya, tidak menutupi titik awal mana pun atau nomor lain,
// dan sebisanya di luar garis huruf. Dihitung sekali per huruf supaya nomor tidak pindah.
function letakNomor(garis) {
  const jadi = [];
  const semua = garis.flat();
  garis.forEach(Q => {
    const [x0, y0] = Q[0], b = Q[Math.min(6, Q.length - 1)], belakang = Math.atan2(y0 - b[1], x0 - b[0]);
    let terbaik = null, nilai = Infinity;
    for (const r of [13.5, 16, 19]) for (let k = 0; k < 24; k++) {
      const s = belakang + k * Math.PI / 12, x = x0 + r * Math.cos(s), y = y0 + r * Math.sin(s);
      let v = (r - 13.5) * 1.5 + Math.min(k, 24 - k);
      for (const [u, w] of jadi) v += Math.max(0, 15 - Math.hypot(x - u, y - w)) * 100;
      for (const R of garis) v += Math.max(0, 14 - Math.hypot(x - R[0][0], y - R[0][1])) * 100;
      let dekat = Infinity;
      for (const [u, w] of semua) dekat = Math.min(dekat, Math.hypot(x - u, y - w));
      v += Math.max(0, 11 - dekat) * 6;
      if (x < -13 || x > 113 || y < -15 || y > 155) v += 1000;
      if (v < nilai) { nilai = v; terbaik = [x, y]; }
    }
    jadi.push(terbaik);
  });
  return jadi;
}
function telusur(L) {
  huruf = L;
  const el = tampil('telusur', 'Huruf ' + L, `
    <div class="hrf-stage"><svg class="hrf-svg" tabindex="0" role="application" aria-label="Telusuri huruf ${L} dengan jari, atau tekan tombol panah" viewBox="${tingkat === 1 ? '-16 -16 132 172' : '-20 -22 140 184'}"></svg><div class="hrf-hasil" hidden></div><div class="hrf-tengah" hidden></div></div>
    <div class="hrf-bar"></div>`, 'hrf-telusur');
  const svg = el.querySelector('svg');
  const garis = BENTUK[L].map(titik);
  tl = {svg, garis, k: 0, id: null, jj: null, meleset: 0, nada: 0, stage: el.firstElementChild, bar: el.lastElementChild, diam: 0, selesai: false};
  const road = (d, w, c, extra = '') => `<path class="hrf-garis" d="${d}" stroke="${c}" stroke-width="${w}"${extra}/>`;
  const semua = garis.map(jalur);
  svg.innerHTML = (tingkat === 1
    ? semua.map(d => road(d, 22, '#8fa3bf')).join('') + semua.map(d => road(d, 17, '#d5deea')).join('') + semua.map(d => road(d, 1.6, '#fff', ' stroke-dasharray="4 6"')).join('')
    : semua.map(d => road(d, 9, '#e3ebf5') + road(d, 1.2, '#7f93b0', ' stroke-dasharray="2.5 5"')).join('')) +
    '<g class="hrf-jadi"></g>' + road('', tingkat === 1 ? 15 : 8, '#ff9f1c', ' id="hrfIsi"') +
    '<g id="hrfPanah"></g><g id="hrfNomor"></g>' +
    `<g id="hrfKend"><circle id="hrfCincin" r="12" fill="none" stroke="#1d63c4" stroke-width="2" stroke-dasharray="3 3"/><path id="hrfTali" d="M0 -4V-20" stroke="#1d63c4" stroke-width="2"/><circle id="hrfTitik" r="3.5" fill="#1d63c4"/><g id="hrfBadan">${tingkat === 1
      ? '<circle cx="-7" cy="9" r="4.5" fill="#33344a"/><circle cx="7" cy="9" r="4.5" fill="#33344a"/><circle r="12" fill="#fff" stroke="#e8364f" stroke-width="3"/><use href="#kw-arci" x="-10.5" y="-11" width="21" height="21.3"/>'
      : '<circle r="7" fill="#ff7a2b" stroke="#fff" stroke-width="2.5"/>'}</g></g>` +
    '<g id="hrfArah" style="pointer-events:none"></g>' +
    '<g id="hrfTangan" style="display:none;pointer-events:none"><path d="M-3.5 0a3.5 3.5 0 0 1 7 0V14Q14 13 15 18L13 31Q12 36 7 36H-1Q-5 36-8 31L-13 22Q-13 16-7 19L-3.5 23Z" fill="#ffd9b3" stroke="#8a5a36" stroke-width="1.8" stroke-linejoin="round"/></g>';
  svg.addEventListener('pointerdown', turun);
  svg.addEventListener('pointermove', gerak);
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => svg.addEventListener(t, naik));
  svg.addEventListener('keydown', tombol);
  barMain();
  goresanBaru();
  nanti(() => ucap(tingkat === 1 ? `Huruf ${eja(L)}. Ikuti jalannya.` : `Huruf ${eja(L)}. Mulai dari nomor satu.`), 450);
  nanti(contoh, 700);
}
function barMain() {
  tl.bar.innerHTML = '<button class="hrf-btn" data-a="dengar" aria-label="Dengarkan lagi">🔊</button><button class="hrf-btn" data-a="contoh">👆 Contohkan</button>';
  klik(tl.bar, a => { if (a === 'contoh') contoh(); else ucap(`Huruf ${eja(huruf)}. ${tingkat === 1 ? 'Ikuti jalannya.' : 'Mulai dari nomor satu.'}`, true); });
}
function goresanBaru() {
  const P = tl.garis[tl.k], m = tl.svg.getScreenCTM(), skala = m ? Math.abs(m.a) || 2 : 2;
  const tol = tingkat === 1 ? Math.min(17, Math.max(14, 30 / skala)) : Math.min(13, Math.max(10.5, 22 / skala));
  tl.j = jejakBaru(P, tol);
  $('hrfCincin').setAttribute('r', Math.min(tol, 14));
  // panah kecil penunjuk arah di sepanjang goresan
  let panah = '';
  for (let i = 12; i < P.length - 3; i += 18) {
    const a = Math.atan2(P[i + 1][1] - P[i - 1][1], P[i + 1][0] - P[i - 1][0]) * 180 / Math.PI;
    panah += `<path transform="translate(${P[i][0]} ${P[i][1]}) rotate(${a})" d="M-2.5 -4L2.5 0L-2.5 4" class="hrf-garis" stroke="${tingkat === 1 ? '#1d63c4' : '#c0392b'}" stroke-width="2.2"/>`;
  }
  $('hrfPanah').innerHTML = panah;
  if (tingkat === 2) {
    const letak = letakNomor(tl.garis);
    $('hrfNomor').innerHTML = letak.map(([x, y], n) => n < tl.k ? '' :
      `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${n === tl.k ? 1 : .6}"><circle r="6.5" fill="${n === tl.k ? '#1d3557' : '#7f93b0'}" stroke="#fff" stroke-width="1.5"/><text y="3.4" font-size="9.5" font-weight="700" text-anchor="middle" fill="#fff">${n + 1}</text></g>`).join('');
  }
  if (tl.id !== null && tl.pos) { tl.j.turun(...tl.pos); tl.j.sambung(); }
  gambarJejak();
}
function gambarJejak() {
  const P = tl.garis[tl.k], i = tl.j.i, [x, y] = P[i], turunJari = tl.id !== null;
  $('hrfIsi').setAttribute('d', i ? jalur(P.slice(0, i + 1)) : '');
  $('hrfKend').setAttribute('transform', `translate(${x} ${y})`);
  $('hrfBadan').setAttribute('transform', turunJari ? 'translate(0 -30)' : '');
  ['hrfCincin', 'hrfTali', 'hrfTitik'].forEach(n => $(n).style.display = turunJari ? '' : 'none');
}
function nada() {
  if (muted) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const f = [523, 587, 659, 784, 880][tl.nada++ % 5], o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
  g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.07, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + .22);
  o.start(t); o.stop(t + .24);
}
function unit(e) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(tl.svg.getScreenCTM().inverse());
  return [p.x, p.y];
}
function hentiContoh() {
  cancelAnimationFrame(raf); raf = 0;
  const h = $('hrfTangan'); if (h) h.style.display = 'none';
  const a = $('hrfArah'); if (a) a.innerHTML = '';
  if (tl) { clearTimeout(tl.diam); }
}
function tungguDiam() {
  clearTimeout(tl.diam);
  tl.diam = setTimeout(contoh, 7000);
  timers.push(tl.diam);
}
// Peragaan: tangan berjalan sepanjang goresan yang sedang dikerjakan
function contoh() {
  if (!tl || tl.selesai || tl.id !== null) return;
  hentiContoh();
  const P = tl.garis[tl.k], awal = tl.j.i, h = $('hrfTangan');
  const lama = Math.max(900, (P.length - awal) * JARAK * 14);
  let mulai = 0;
  h.style.display = '';
  const taruh = i => h.setAttribute('transform', `translate(${P[i][0]} ${P[i][1]})`);
  taruh(awal);
  if (pelan()) { // gerak dikurangi: tangan diam, arah ditunjukkan dengan garis berpanah
    const sisa = P.slice(awal), z = P[P.length - 1], y = P[Math.max(0, P.length - 5)];
    const s = Math.atan2(z[1] - y[1], z[0] - y[0]) * 180 / Math.PI;
    $('hrfArah').innerHTML = `<path class="hrf-garis" d="${jalur(sisa)}" stroke="#1d3557" stroke-width="2.5"/><path transform="translate(${z[0]} ${z[1]}) rotate(${s})" d="M-7 -6L2 0L-7 6Z" fill="#1d3557" stroke="#fff" stroke-width="1"/>`;
    return;
  }
  const frame = t => {
    if (!tl) return;
    mulai = mulai || t;
    const u = Math.min(1, (t - mulai) / lama);
    taruh(awal + Math.round((P.length - 1 - awal) * u));
    if (t - mulai < lama + 500) raf = requestAnimationFrame(frame);
    else { h.style.display = 'none'; raf = 0; tungguDiam(); }
  };
  raf = requestAnimationFrame(frame);
}
function turun(e) {
  if (!tl || tl.selesai || tl.id !== null || (e.pointerType === 'mouse' && e.button)) return;
  e.preventDefault();
  hentiContoh();
  tl.id = e.pointerId; tl.layar = innerWidth + 'x' + innerHeight;
  try { tl.svg.setPointerCapture(e.pointerId); } catch (x) {}
  tl.pos = unit(e);
  tl.j.turun(...tl.pos);
  gambarJejak();
}
function maju(p) {
  const i = tl.j.i, lepas = tl.j.lepas;
  tl.pos = p;
  const beres = tl.j.gerak(...p);
  if (Math.floor(tl.j.i / 7) > Math.floor(i / 7)) nada();
  if (!lepas && tl.j.lepas && ++tl.meleset % 2 === 0) tl.perluContoh = true;
  if (beres) goresanSelesai();
}
function gerak(e) {
  if (!tl || e.pointerId !== tl.id) return;
  e.preventDefault();
  // layar baru saja diputar: titik lama tidak cocok dengan letak baru
  if (tl.layar !== innerWidth + 'x' + innerHeight) { lepas(); return; }
  const semua = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
  for (const q of semua.length ? semua : [e]) { if (!tl || tl.selesai) return; maju(unit(q)); }
  if (tl && !tl.selesai) gambarJejak();
}
function naik(e) {
  if (!tl || e.pointerId !== tl.id) return;
  if (e.type === 'pointerup' && tl.layar === innerWidth + 'x' + innerHeight) maju(unit(e));
  if (!tl || tl.selesai) return;
  lepas();
  if (tl.perluContoh) { tl.perluContoh = false; contoh(); } else tungguDiam();
}
function lepas() {
  const id = tl.id;
  tl.id = null; tl.pos = null; tl.j.angkat();
  try { if (id !== null) tl.svg.releasePointerCapture(id); } catch (x) {}
  gambarJejak();
}
function tombol(e) {
  if (!tl || tl.selesai || !/^(Arrow(Right|Down)|Enter| )$/.test(e.key)) return;
  e.preventDefault();
  hentiContoh();
  const beres = tl.j.dorong(5);
  nada();
  if (beres) goresanSelesai(); else gambarJejak();
}
function goresanSelesai() {
  const P = tl.garis[tl.k];
  tl.svg.querySelector('.hrf-jadi').insertAdjacentHTML('beforeend', `<path class="hrf-garis" d="${jalur(P)}" stroke="${tingkat === 1 ? '#ff9f1c' : '#2e9e4f'}" stroke-width="${tingkat === 1 ? 15 : 8}"/>`);
  tl.k++;
  if (tl.k < tl.garis.length) { playSound('step'); goresanBaru(); return; }
  hurufSelesai();
}
function hurufSelesai() {
  const L = huruf, nama = BENDA[L], t = tingkat;
  tl.selesai = true; tl.id = null;
  hentiContoh(); stopTTS();
  ['hrfIsi', 'hrfKend', 'hrfPanah', 'hrfNomor'].forEach(n => $(n).style.display = 'none');
  if (!selesai[t - 1].has(L)) { selesai[t - 1].add(L); simpan(); }
  const key = 'hrf_' + (t - 1), lama = getStars(key), baru = bintangDari(selesai[t - 1].size);
  if (baru > lama) { setStars(key, baru); updateAllStarBadges(); }
  sesi++;
  playSound('correct');
  tl.svg.classList.add('jadi');
  const h = tl.stage.children[1];
  h.innerHTML = `${gambar(nama)}<div class="hrf-kata"><b>${nama[0]}</b>${nama.slice(1)}</div>${baru > lama ? `<div class="hrf-baru">${'⭐'.repeat(baru)} Bintang baru!</div>` : ''}`;
  h.hidden = false;
  const bar = tl.bar;
  bar.innerHTML = '';
  const ini = tl, mulai = Date.now();
  let terjadwal = false;
  const keKuis = () => { if (terjadwal || tl !== ini) return; terjadwal = true; nanti(kuis, Math.max(500, 2600 - (Date.now() - mulai))); };
  nanti(() => {
    const bicara = ucap(`${eja(L)}. ${UCAP[nama] || nama}.`, false, t === 2 ? keKuis : undefined);
    if (t === 2) { if (bicara) nanti(keKuis, 9000); else keKuis(); }
  }, 650);
  if (t === 1) nanti(barSelesai, 500);
}
function barSelesai() {
  tl.bar.innerHTML = '<button class="hrf-btn" data-a="ulang" aria-label="Ulangi huruf ini">🔄</button><button class="hrf-btn" data-a="peta" aria-label="Kembali ke peta">🗺️</button><button class="hrf-btn utama" data-a="lanjut">Lanjut ➜</button>';
  klik(tl.bar, a => {
    if (a === 'ulang') telusur(huruf);
    else if (a === 'peta') peta();
    else if (sesi % 5 === 0 && dirayakan !== sesi) pesta();
    else lanjut();
  });
  tl.bar.lastElementChild.focus({preventScroll: true});
}
function lanjut() {
  const i = URUT.indexOf(huruf) + 1;
  if (i < URUT.length) telusur(URUT[i]); else peta();
}
// Pertanyaan dengar-pilih ringan
function kuis() {
  const L = huruf, nama = BENDA[L];
  const opsi = shuffle([L, ...shuffle([...URUT].filter(x => x !== L)).slice(0, 2)]);
  const tuli = bisu();
  tl.stage.children[1].hidden = true;
  const box = tl.stage.children[2];
  box.hidden = false;
  box.innerHTML = (tuli || muted ? gambar(nama) : '') +
    `<p class="hrf-tanya">${tuli || muted ? 'Huruf awalnya?' : 'Mana hurufnya?'}<button class="hrf-btn" data-a="dengar" aria-label="Dengarkan lagi">🔊</button></p>
    <div class="hrf-opsi">${opsi.map((x, i) => `<button class="hrf-huruf" data-a="${x}" aria-label="Pilihan ${i + 1}: huruf ${x}">${bentukSvg(x)}</button>`).join('')}</div>`;
  const tanya = `Mana huruf ${eja(L)}?`;
  let salah = 0, beres = false;
  klik(box, (a, b) => {
    if (a === 'dengar') { ucap(tanya, true); return; }
    if (beres) return;
    if (a === L) {
      beres = true; b.classList.add('betul'); b.classList.remove('tunjuk'); playSound('correct');
      ucap(`Betul! ${eja(L)}.`);
      barSelesai();
    } else {
      b.classList.remove('goyang'); void b.offsetWidth; b.classList.add('goyang'); playSound('wrong');
      ucap(`Itu huruf ${eja(a)}. Cari huruf ${eja(L)}.`);
      if (++salah >= 2) box.querySelector(`[data-a="${L}"]`).classList.add('tunjuk');
    }
  });
  tl.bar.innerHTML = '<button class="hrf-btn" data-a="peta">🗺️ Peta</button>';
  klik(tl.bar, peta);
  ucap(tanya);
}
function pesta() {
  dirayakan = sesi;
  const el = tampil('pesta', 'Hebat!', `<div class="hrf-stage"><div class="hrf-tengah hrf-pesta"><svg class="kar" viewBox="0 0 180 304" aria-hidden="true"><use href="#k-zavi"/></svg><h2>Sudah ${sesi} huruf!</h2></div></div>
    <div class="hrf-bar"><button class="hrf-btn" data-a="stop">Sudah dulu</button><button class="hrf-btn utama" data-a="lanjut">Lanjut ➜</button></div>`);
  klik(el, a => a === 'lanjut' ? lanjut() : menu());
  confetti(); playSound('win');
  ucap(`Hebat! Sudah ${sesi} huruf. Mau lanjut, atau istirahat dulu?`);
}

// ── SUSUN KATA ──
function kataMulai() {
  sk = null;
  // kartu dikocok sekali lalu dibagikan berurutan: kata tidak berulang sebelum ke-20 keluar
  if (tumpukan.length < 5) tumpukan = shuffle(KATA);
  kata({daftar: tumpukan.splice(0, 5), k: 0, salah: 0});
}
function kata(ronde) {
  const nama = ronde.daftar[ronde.k], target = nama.toUpperCase();
  const lain = shuffle([...URUT].filter(x => !target.includes(x) && !'QX'.includes(x))).slice(0, target.length < 4 ? 2 : target.length < 5 ? 2 : 1);
  const el = tampil('kata', 'Susun Kata', `<div class="hrf-susun">
    <div class="hrf-soal"><span class="hrf-nomor">${ronde.k + 1} / 5</span>${gambar(nama)}<button class="hrf-btn" data-a="dengar" aria-label="Dengarkan kata">🔊</button></div>
    <div class="hrf-kerja">
      <div class="hrf-slot" aria-label="Kotak huruf">${[...target].map(() => '<span></span>').join('')}</div>
      <div class="hrf-baki">${shuffle([...target, ...lain]).map(x => `<button class="hrf-ubin" data-h="${x}" aria-label="Huruf ${x}">${x}</button>`).join('')}</div>
      <div class="hrf-bar"></div>
    </div></div>`);
  const ask = `Susun kata. ${UCAP[nama] || nama}.`;
  sk = {ronde, nama, target, n: 0, salah: 0, drag: null, diam: 0, ingat: 0, ask, slot: [...el.querySelectorAll('.hrf-slot span')], bar: el.querySelector('.hrf-bar'), el};
  klik(el, () => ucap(ask, true));
  el.querySelectorAll('.hrf-ubin').forEach(b => {
    b.addEventListener('pointerdown', seretMulai);
    b.addEventListener('pointermove', seretGerak);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => b.addEventListener(t, seretAkhir));
    b.addEventListener('click', e => { if (e.detail === 0) taruh(b); }); // keyboard
  });
  nanti(() => ucap(ask), 500);
  tungguKata();
}
// Anak diam: kata diulang dan huruf berikutnya disorot lembut (tidak mengurangi bintang); paling banyak 3 kali
function tungguKata(ulang = 0) {
  if (!sk) return;
  clearTimeout(sk.diam);
  sk.ingat = ulang;
  if (ulang >= 3) return;
  sk.diam = setTimeout(() => {
    if (!sk || sk.n >= sk.target.length) return;
    if (document.hidden || sk.drag) { tungguKata(ulang); return; }
    padamIngat();
    const x = sk.target[sk.n], b = sk.el.querySelector(`.hrf-ubin[data-h="${x}"]:not(.pakai)`);
    if (b) b.classList.add('ingat');
    ucap(sk.ask);
    tungguKata(ulang + 1);
  }, [9000, 14000, 20000][ulang]);
  timers.push(sk.diam);
}
const padamIngat = () => sk.el.querySelectorAll('.ingat').forEach(q => q.classList.remove('ingat'));
function seretMulai(e) {
  if (!sk || sk.drag || (e.pointerType === 'mouse' && e.button)) return;
  e.preventDefault();
  const b = e.currentTarget;
  sk.drag = {b, id: e.pointerId, x: e.clientX, y: e.clientY, jauh: false, maks: 0, asal: b.getBoundingClientRect()};
  tungguKata();
  try { b.setPointerCapture(e.pointerId); } catch (x) {}
}
function seretGerak(e) {
  const d = sk && sk.drag;
  if (!d || e.pointerId !== d.id) return;
  const dx = e.clientX - d.x, dy = e.clientY - d.y;
  d.maks = Math.max(d.maks, Math.hypot(dx, dy));
  if (d.maks > 12) d.jauh = true;
  if (d.jauh) { d.b.classList.add('seret'); d.b.style.transform = `translate(${dx}px,${dy}px)`; }
}
function seretBatal() {
  const d = sk && sk.drag;
  if (!d) return;
  sk.drag = null;
  d.b.classList.remove('seret'); d.b.style.transform = '';
}
function seretAkhir(e) {
  const d = sk && sk.drag;
  if (!d || e.pointerId !== d.id) return;
  seretBatal();
  if (e.type !== 'pointerup') return;
  // ketukan jari anak sering bergeser sedikit
  const geser = Math.hypot(e.clientX - d.x, e.clientY - d.y);
  if (!d.jauh || (geser <= 28 && d.maks <= 48)) { taruh(d.b); return; }
  // kotak terdekat dengan tempat dilepas
  let pilih = -1, jarak = 64;
  sk.slot.forEach((s, i) => {
    const r = s.getBoundingClientRect(), v = Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2);
    if (!s.classList.contains('isi') && v < jarak) { jarak = v; pilih = i; }
  });
  // geseran pendek ke kotak yang salah, padahal hurufnya cocok untuk kotak berikutnya: anggap ketukan
  const h = d.b.dataset.h, awal = sk.slot.findIndex(s => !s.classList.contains('isi'));
  if (pilih >= 0 && d.maks <= 48 && sk.target[pilih] !== h && sk.target[awal] === h) pilih = awal;
  if (pilih >= 0) { taruh(d.b, pilih); return; }
  if (d.maks > 48) return; // diseret jauh lalu dikembalikan: batal
  const r = d.asal, m = 16; // dilepas masih di sekitar ubin asal
  if (e.clientX >= r.left - m && e.clientX <= r.right + m && e.clientY >= r.top - m && e.clientY <= r.bottom + m) taruh(d.b);
}
function taruh(b, i) {
  if (!sk || b.classList.contains('pakai') || sk.n >= sk.target.length) return;
  const kosong = sk.slot.findIndex(s => !s.classList.contains('isi'));
  if (i === undefined) i = kosong;
  const x = b.dataset.h;
  padamIngat(); tungguKata();
  if (sk.target[i] !== x) {
    sk.salah++; sk.ronde.salah++;
    playSound('wrong');
    b.classList.remove('goyang'); void b.offsetWidth; b.classList.add('goyang');
    ucap(`${eja(x)}. Coba yang lain.`);
    if (sk.salah >= 2) bantu();
    return;
  }
  const s = sk.slot[i];
  s.textContent = x; s.className = 'isi';
  b.classList.remove('tunjuk', 'goyang'); b.classList.add('pakai'); b.disabled = true;
  sk.n++; sk.salah = 0;
  sk.el.querySelectorAll('.tunjuk').forEach(q => q.classList.remove('tunjuk'));
  playSound('step');
  if (sk.n < sk.target.length) { ucap(eja(x)); return; }
  kataSelesai();
}
function bantu() {
  const i = sk.slot.findIndex(s => !s.classList.contains('isi')), x = sk.target[i];
  sk.slot[i].textContent = x; sk.slot[i].className = 'bayang';
  const b = sk.el.querySelector(`.hrf-ubin[data-h="${x}"]:not(.pakai)`);
  if (b) b.classList.add('tunjuk');
}
function kataSelesai() {
  const {ronde, nama, target} = sk;
  clearTimeout(sk.diam); padamIngat();
  playSound('correct'); confetti();
  sk.el.querySelectorAll('.hrf-ubin').forEach(b => { b.disabled = true; });
  ucap(`${[...target].map(eja).join(', ')}. ${UCAP[nama] || nama}.`);
  sk.bar.innerHTML = `<button class="hrf-btn utama" data-a="lanjut">${ronde.k < 4 ? 'Lanjut ➜' : 'Selesai ⭐'}</button>`;
  klik(sk.bar, () => {
    if (++ronde.k < ronde.daftar.length) { kata(ronde); return; }
    const stars = ronde.salah === 0 ? 3 : ronde.salah <= 2 ? 2 : 1;
    setStars('hrf_2', stars);
    showGameResult({emoji: '🔤', title: 'Hebat! 5 kata!', msg: ronde.salah ? 'Kamu sudah menyusun semuanya.' : 'Semua tepat sejak pertama!', stars, again: () => showHrf('kata')});
    ucap('Hebat! Lima kata sudah tersusun.');
  });
  sk.bar.firstElementChild.focus({preventScroll: true});
}

try { speechSynthesis.addEventListener('voiceschanged', () => { if (activeScreen() === 'hrfGame') tandaBisu(); }); } catch (e) {}

// Putar layar: jari dilepas, kemajuan disimpan, peta disusun ulang
window.addEventListener('resize', () => {
  if (activeScreen() !== 'hrfGame') return;
  if (tl && !tl.selesai) { if (tl.id !== null) lepas(); hentiContoh(); tungguDiam(); }
  if (sk) seretBatal();
  if (view === 'peta') petaIsi(document.querySelector('.hrf-peta'));
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (tl && !tl.selesai && tl.id !== null) lepas(); if (sk) seretBatal(); } });

const style = document.createElement('style');
style.textContent = CSS_HURUF;
document.head.appendChild(style);

window.HURUF = {
  V: VERSI,
  start(mode) {
    selesai = muat(); sesi = 0; dirayakan = 0;
    ['a', 'b'].forEach((_, i) => { if (selesai[i].size) setStars('hrf_' + i, bintangDari(selesai[i].size)); });
    if (mode === 'kata') kataMulai(); else menu(true);
  },
  back() {
    if (view === 'menu') showHome();
    else if (view === 'telusur' || view === 'pesta') peta();
    else menu();
  },
  stop() { bersih(); },
  // untuk uji otomatis
  letakNomor: L => ({garis: BENTUK[L].map(titik), nomor: letakNomor(BENTUK[L].map(titik))}),
  uji: () => ({view, tingkat, huruf, tl: tl && {k: tl.k, n: tl.garis.length, i: tl.j.i, selesai: tl.selesai, garis: tl.garis, id: tl.id}, sk: sk && {target: sk.target, n: sk.n}})
};

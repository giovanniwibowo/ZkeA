# v19: Jejak Huruf + pemilih suara Indonesia bersama.
# OUT=/path/index.html python3 v19.py  -> keluaran uji (index.html + huruf.js di folder itu), repo tidak disentuh.
# Tanpa OUT: menulis index.html, huruf.js, README.md, dan sumber/huruf/ ke repo.
import sys, os, subprocess, gzip, hashlib, json, shutil
W = '/home/claude/work/'; S = W + 'v19/src/'; R = '/home/claude/zkea_src/repo/'
OUT = os.environ.get('OUT')
git = lambda f: subprocess.check_output(['git', '-C', R, 'show', '9bf09b4:' + f]).decode()
baca = lambda f: open(S + f, encoding='utf-8').read()
s = git('index.html')

def r(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit(f'COUNT {c} != {n}: {a[:120]}')
    s = s.replace(a, b)

# ── huruf.js
isi = ("const CSS_HURUF = " + json.dumps(baca('huruf.css'), ensure_ascii=False) + ";\n" + baca('data.js') + baca('seni.js') + baca('main.js'))
ver = hashlib.sha256(isi.encode()).hexdigest()[:10]
huruf = f"// Jejak Huruf (ZkeA). Dibuat oleh v19.py dari sumber/huruf/.\n(() => {{\nconst VERSI = '{ver}';\n{isi}}})();\n"

# ── suara Indonesia untuk semua permainan
def fungsi(nama, baru):
    global s
    i = s.index('\nfunction ' + nama + '(') + 1
    if s.count('\nfunction ' + nama + '(') != 1: sys.exit('fungsi ' + nama)
    j = s.index('\n}\n', i) + 3
    s = s[:i] + baru + s[j:]
fungsi('speakFact', """function speakFact(text, tapped, done) {
  if (!window.speechSynthesis) return;
  if (muted) { if (tapped) showToast('🔇 Suara sedang dimatikan'); return; }
  stopTTS();
  try {
    const utt = new SpeechSynthesisUtterance(text);
    utt.rate = 0.88;
    utt.pitch = 1.05;
    suaraPasang(utt);
    ttsUtterance = utt;
    suaraUcap(utt, done);
  } catch (e) { if (done) setTimeout(done, 0); }
}
""")
fungsi('stopTTS', """function stopTTS() {
  suaraHenti();
  const btn = document.getElementById('ttsBtn');
  if (btn) btn.classList.remove('speaking');
  ttsUtterance = null;
}
""")
r("""  let text = q.q;
  if (q.desc) text += '. ' + q.desc;""", """  let text = q.q;
  if (q.desc) text += '. ' + q.desc;
  text = ejaSoal(q, text);""")
r("""  ttsUtterance.lang = 'id-ID';
  ttsUtterance.rate = 0.85;""", """  ttsUtterance.rate = 0.85;""")
r("""  // Try to use Indonesian voice
  const voices = window.speechSynthesis.getVoices();
  const idVoice = voices.find(v => v.lang.startsWith('id')) ||
                  voices.find(v => v.lang.startsWith('ms')) ||
                  voices.find(v => v.lang.startsWith('en'));
  if (idVoice) ttsUtterance.voice = idVoice;
""", """  suaraPasang(ttsUtterance);
""")
r("""  ttsUtterance.onend = () => { if(btn) btn.classList.remove('speaking'); ttsUtterance = null; if (mine === quizRead && state.age === 'kid' && !state.answered) readChoices(mine, 0); };
  ttsUtterance.onerror = () => { if(btn) btn.classList.remove('speaking'); ttsUtterance = null; };

  window.speechSynthesis.speak(ttsUtterance);""", """  suaraUcap(ttsUtterance,
    () => { if(btn) btn.classList.remove('speaking'); ttsUtterance = null; if (mine === quizRead && state.age === 'kid' && !state.answered) readChoices(mine, 0); },
    () => { if(btn) btn.classList.remove('speaking'); ttsUtterance = null; });""")
r("speakFact(i === btns.length - 1 ? 'atau ' + btns[i].dataset.v : btns[i].dataset.v, false,",
  "speakFact((i === btns.length - 1 ? 'atau ' : '') + ejaPilihan(btns[i].dataset.v), false,")
r("""  u.lang = 'id-ID'; u.rate = 0.85;
  const v = speechSynthesis.getVoices().find(x => x.lang.startsWith('id'));
  if (v) u.voice = v;
  u.onend = () => readStoryPart(k + 1, run);
  u.onerror = () => { if (run === storyRun) { stopStory(); showToast('Suara tidak bisa diputar di perangkat ini'); } };
  ttsUtterance = u;
  speechSynthesis.speak(u);""", """  u.rate = 0.85;
  suaraPasang(u);
  ttsUtterance = u;
  suaraUcap(u, () => readStoryPart(k + 1, run),
    () => { if (run === storyRun) { stopStory(); showToast('Suara tidak bisa diputar di perangkat ini'); } });""")
r("""  storyPlaying = false;
  if (window.speechSynthesis) speechSynthesis.cancel();""", """  storyPlaying = false;
  suaraHenti();""")
r("""  if (window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {};
  }""", """  try { window.speechSynthesis.getVoices(); } catch (e) {}""")

# ── beranda
for a in ['Kota Roket', 'Warung Cilik', 'Lab Cilik']:
    i = s.index(f'data-say="{a}" onclick=')
    j = s.index('</button>', i)
    blok = s[i:j]
    if blok.count('<span class="tile-new">BARU</span>') != 1: sys.exit('BARU ' + a)
    s = s[:i] + blok.replace('<span class="tile-new">BARU</span>', '') + s[j:]
r('<nav class="tiles n9" aria-label="Pilih permainan">', '<nav class="tiles n9 n11" aria-label="Pilih permainan">')
ubin = ('<button class="tile t-hrf" data-say="Jejak Huruf" onclick="openTile(this, showHrf)"><span class="tile-art"><svg aria-hidden="true" viewBox="0 0 120 84">'
        '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M34 16H86L34 68H86" stroke="#fff" stroke-width="22"/><path d="M34 16H86L58 42" stroke="#ffc928" stroke-width="13"/>'
        '<path d="M52 49L36 66H82" stroke="#9db4d6" stroke-width="3" stroke-dasharray="4 8"/></g><circle cx="58" cy="42" r="14" fill="#fff" stroke="#e8364f" stroke-width="4"/>'
        '<use href="#kw-arci" x="46" y="29" width="24" height="24.3"/></svg></span><span class="tile-label">Jejak Huruf</span><span class="tile-new">BARU</span></button>\n        ')
r('<button class="tile t-rok" data-say="Misi Roket"', ubin + '<button class="tile t-rok" data-say="Misi Roket"')

# ── layar, halaman Orang tua
r('<!-- ── TUKANG BANGUN ── -->', baca('index.html.frag') + '<!-- ── TUKANG BANGUN ── -->')
r("""    <div class="box">
      <h3>💡 Cara memakai ZkeA</h3>""", """    <div class="box">
      <h3>✏️ Jejak Huruf</h3>
      <p>Anak menelusuri huruf besar dari Z sampai A, lalu menyusun kata pendek. Ada tiga cara bermain. Temani dan sebutkan bendanya bersama.</p>
    </div>
    <div class="box">
      <h3>🗣️ Cek suara</h3>
      <p id="cekStatus" role="status"></p>
      <button class="big-btn" onclick="cekSemua()">🔊 Dengarkan uji suara</button>
      <div class="cek-grid" id="cekHuruf"></div>
      <p class="hint">Ketuk satu huruf untuk mendengarnya. Bila terdengar asing, pasang suara Indonesia di HP Android (nama menu bisa sedikit berbeda):</p>
      <ol class="hint" style="padding-left:20px;">
        <li>Buka Setelan, lalu cari "Text-to-speech" (Ucapan teks).</li>
        <li>Pilih mesin dari Google, lalu buka setelannya dan pilih "Instal data suara".</li>
        <li>Pilih Indonesia, unduh, lalu tutup dan buka lagi browser.</li>
      </ol>
    </div>
    <div class="box">
      <h3>💡 Cara memakai ZkeA</h3>""")
r('versi 18.0', 'versi 19.0')

# ── skrip
r("kotaStop(); labStop(); wrgStop();", "kotaStop(); labStop(); wrgStop(); hrfStop(); cekStop(); if (id === 'parents') cekBuka();")
r("if (muted) { stopTour(); stopTTS(); stopStory(); quizRead++;", "if (muted) { stopTour(); stopTTS(); stopStory(); cekStop(); quizRead++;")
r("'kota_6', 'sol',", "'kota_6', 'hrf_0', 'hrf_1', 'hrf_2', 'sol',")
r('// ── TEMAN-TEMAN ──', baca('suara.js') + '\n' + baca('shell.js').replace('__HRF_V__', ver) + '\n// ── TEMAN-TEMAN ──')
i = s.rindex('</style>')
s = s[:i] + baca('index.css') + s[i:]
if ".startsWith('en')" in s or ".startsWith('id')" in s: sys.exit('sisa pemilih suara lama')

gz = len(gzip.compress(huruf.encode(), 9))
if gz > 40960: sys.exit(f'huruf.js terlalu besar: {gz}')

dst = os.path.dirname(os.path.abspath(OUT)) + '/' if OUT else R
open(OUT or R + 'index.html', 'w', encoding='utf-8').write(s)
open(dst + 'huruf.js', 'w', encoding='utf-8').write(huruf)
if not OUT:
    md = git('README.md')
    a = 'Kota Roket (3D, dengan Misi Kota, Bulan, dan pesawat), '
    b = '`bulan.js` (Bulan) dan `jelajah.js`'
    if md.count(a) != 1 or md.count(b) != 1: sys.exit('README')
    md = md.replace(a, 'Jejak Huruf (telusur huruf Z sampai A dan susun kata), ' + a)
    md = md.rstrip('\n') + '\n\n`huruf.js` (Jejak Huruf) dibuat oleh `sumber/huruf/v19.py` dan hanya dimuat saat permainan itu dibuka. Versinya harus sama dengan `index.html`.\n'
    open(R + 'README.md', 'w', encoding='utf-8').write(md)
    os.makedirs(R + 'sumber/huruf', exist_ok=True)
    for f in os.listdir(S): shutil.copy(S + f, R + 'sumber/huruf/' + f)
    shutil.copy(__file__, R + 'sumber/huruf/v19.py')
print('versi huruf', ver, '| huruf.js', len(huruf.encode()), 'B, gzip', gz, 'B | index.html', len(s.encode()), 'B')

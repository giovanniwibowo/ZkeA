# v20: Penjelajah Planet. Basis: index.html repo pada 4b1b3c0 (v19); sumber 3D: kota20/.
# OUT=/path/index.html python3 v20.py  -> keluaran uji (index.html + semua bundel di folder itu), repo tidak disentuh.
# Tanpa OUT: menulis index.html, bundel, sumber/kota, sumber/planet, dan README.md ke repo.
# Urutan: sh kota20/dev/build.sh dulu (membangun bundel dan menulis KOTA_V), baru v20.py. KOTA=folder = sumber lain.
import sys, os, subprocess, gzip, shutil, glob, re
W = os.path.dirname(os.path.abspath(__file__)) + '/'; S = W + 'v20/src/'; A = W + 'v20/asal/'; R = '/home/claude/zkea_src/repo/'
K = os.path.abspath(os.environ.get('KOTA') or W + 'kota20') + '/'
OUT = os.environ.get('OUT')
git = lambda f: subprocess.check_output(['git', '-C', R, 'show', '4b1b3c0:' + f]).decode()
baca = lambda f: open(f, encoding='utf-8').read()
s = git('index.html')

def r(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit(f'COUNT {c} != {n}: {a[:120]}')
    s = s.replace(a, b)

# ── layar, gaya, dan skrip mesin 3D: blok v19 diganti isi kota20
for f in ['kota.html', 'kota.css', 'kotaui.js']:
    r(baca(A + f), baca(K + f))

# ── beranda: ubin ke-12 sesudah Kota Roket, satu-satunya "BARU"
i = s.index('data-say="Jejak Huruf" onclick=')
j = s.index('</button>', i)
blok = s[i:j]
if blok.count('<span class="tile-new">BARU</span>') != 1: sys.exit('BARU Jejak Huruf')
s = s[:i] + blok.replace('<span class="tile-new">BARU</span>', '') + s[j:]
r('<nav class="tiles n9 n11" aria-label="Pilih permainan">', '<nav class="tiles n9 n11 n12" aria-label="Pilih permainan">')
r('<button class="tile t-hrf" data-say="Jejak Huruf"', baca(S + 'ubin.html').strip() + '\n        <button class="tile t-hrf" data-say="Jejak Huruf"')
i = s.rindex('</style>')
s = s[:i] + baca(S + 'index.css') + s[i:]

# ── gambar Kota Roket disusun ulang untuk ubin satu kolom (roket, mobil, dan balok tetap ada)
i = s.index('data-say="Kota Roket" onclick=')
i = s.index('<svg', i)
j = s.index('</svg>', i) + 6
s = s[:i] + baca(S + 'kota_art.svg').strip() + s[j:]

# ── halaman Orang tua
r('''    <div class="box">
      <h3>🗣️ Cek suara</h3>''', baca(S + 'ortu.html') + '''    <div class="box">
      <h3>🗣️ Cek suara</h3>''')
r('versi 19.0', 'versi 20.0')
# ── tur suara beranda: ubin planet punya dua label (panjang dan pendek); pakai data-say. Ubin lain tetap seperti v19
r("text = tiles[k].querySelector('.tile-label').textContent;", "text = tiles[k].classList.contains('t-pln') ? tiles[k].dataset.say : tiles[k].querySelector('.tile-label').textContent;")

# ── bintang planet ikut dijumlah
r("'hrf_0', 'hrf_1', 'hrf_2', 'sol',", "'hrf_0', 'hrf_1', 'hrf_2', 'pln_0', 'pln_1', 'pln_2', 'sol',")

# ── bundel: dari build yang sama dengan kotaui.js
m = re.search(r"const KOTA_V = '(\w+)'", baca(K + 'kotaui.js'))
ver = m.group(1)
planet = sorted(os.path.basename(os.path.dirname(f)) for f in glob.glob(K + 'src/planet/*/masuk.js'))
bundel = ['kota.js', 'bulan.js', 'jelajah.js'] + [p + '.js' for p in planet]
ukuran = {}
for f in bundel:
    isi = open(K + f, 'rb').read()
    if ver.encode() not in isi: sys.exit(f'{f} bukan dari build {ver}: jalankan dev/build.sh')
    ukuran[f] = len(gzip.compress(isi, 9))
    batas = 200000 if f == 'kota.js' else 40000
    if ukuran[f] > batas: sys.exit(f'{f} terlalu besar: {ukuran[f]} > {batas}')

dst = os.path.dirname(os.path.abspath(OUT)) + '/' if OUT else R
open(OUT or R + 'index.html', 'w', encoding='utf-8').write(s)
for f in bundel: shutil.copy(K + f, dst + f)

if not OUT:
    md = git('README.md').rstrip('\n')
    a = 'Kota Roket (3D, dengan Misi Kota, Bulan, dan pesawat), '
    if md.count(a) != 1: sys.exit('README')
    md = md.replace(a, a + 'Penjelajah Planet (3D tata surya: terbang ke delapan planet, mendarat di Mars dan Saturnus), ')
    md += '\n\n' + ', '.join('`%s.js`' % p for p in planet) + ' (Penjelajah Planet) memakai mesin `kota.js`, dimuat hanya saat perlu, dan harus dirilis dari build yang sama. Sumbernya di `sumber/kota/planet/`; `sumber/planet/` berisi skrip rilisnya.\n'
    open(R + 'README.md', 'w', encoding='utf-8').write(md)
    shutil.rmtree(R + 'sumber/kota', ignore_errors=True)
    shutil.copytree(K + 'src', R + 'sumber/kota')
    shutil.rmtree(R + 'sumber/planet', ignore_errors=True)
    shutil.copytree(S, R + 'sumber/planet')
    for f in ['kota.html', 'kota.css', 'kotaui.js']: shutil.copy(K + f, R + 'sumber/planet/' + f)
    shutil.copy(__file__, R + 'sumber/planet/v20.py')
print('v20 versi', ver, '| index.html', len(s.encode()), 'B |', ' '.join(f'{f} {n}' for f, n in ukuran.items()), '(gzip)')

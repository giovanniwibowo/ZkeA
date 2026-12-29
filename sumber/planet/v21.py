# v21: Penjelajah Planet Tahap 2 (Merkurius, Bumi, Jupiter).
# Basis: rilis v20 di repo (commit 2fff41d): index.html beserta sumber/planet/{kota.html,kota.css,kotaui.js,ortu.html}.
# Sumber 3D: kota21/ (atau KOTA=folder). Teks halaman Orang tua: v21/src/ortu.html.
# OUT=/path/index.html python3 v21.py  -> keluaran uji (index.html + semua bundel di folder itu), repo tidak disentuh.
# RILIS=1 tanpa OUT: menulis index.html, bundel, sumber/kota, sumber/planet, dan README.md ke repo.
# Urutan: sh kota21/dev/build.sh dulu (membangun bundel dan menulis KOTA_V), baru v21.py.
import sys, os, subprocess, gzip, shutil, glob, re
W = os.path.dirname(os.path.abspath(__file__)) + '/'; S = W + 'v21/src/'; R = '/home/claude/zkea_src/repo/'
BASIS = '2fff41d'
K = os.path.abspath(os.environ.get('KOTA') or W + 'kota21') + '/'
OUT = os.environ.get('OUT')
# pengaman: tanpa OUT berarti menulis ke repo; hanya bila sengaja diminta dengan RILIS=1
if not OUT and os.environ.get('RILIS') != '1': sys.exit('Ditolak: isi OUT=/folder/index.html untuk keluaran uji, atau RILIS=1 untuk menulis ke repo.')
git = lambda f: subprocess.check_output(['git', '-C', R, 'show', BASIS + ':' + f]).decode()
baca = lambda f: open(f, encoding='utf-8').read()
s = git('index.html')

def r(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit(f'COUNT {c} != {n}: {a[:120]}')
    s = s.replace(a, b)

# ── layar, gaya, dan skrip mesin 3D: blok v20 diganti isi folder sumber
for f in ['kota.html', 'kota.css', 'kotaui.js']:
    r(git('sumber/planet/' + f), baca(K + f))

# ── halaman Orang tua dan versi
r(git('sumber/planet/ortu.html'), baca(S + 'ortu.html'))
r('versi 20.0', 'versi 21.0')

# ── bintang planet baru ikut dijumlah
r("'pln_0', 'pln_1', 'pln_2', ", "'pln_0', 'pln_1', 'pln_2', 'pln_3', 'pln_4', 'pln_5', ")

# ── bundel: dari build yang sama dengan kotaui.js
ver = re.search(r"const KOTA_V = '(\w+)'", baca(K + 'kotaui.js')).group(1)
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
    md = git('README.md')
    a = 'mendarat di Mars dan Saturnus'
    if md.count(a) != 1: sys.exit('README')
    md = md.replace(a, 'mendarat di Merkurius, Bumi, Mars, Jupiter, dan Saturnus')
    a = '`mars.js`, `saturnus.js`, `tatasurya.js` (Penjelajah Planet)'
    if md.count(a) != 1: sys.exit('README bundel')
    md = md.replace(a, ', '.join('`%s.js`' % p for p in planet) + ' (Penjelajah Planet)')
    open(R + 'README.md', 'w', encoding='utf-8').write(md)
    shutil.rmtree(R + 'sumber/kota', ignore_errors=True)
    shutil.copytree(K + 'src', R + 'sumber/kota')
    # sumber/planet tetap menyimpan berkas beranda v20; yang berubah ditimpa
    shutil.copy(S + 'ortu.html', R + 'sumber/planet/ortu.html')
    for f in ['kota.html', 'kota.css', 'kotaui.js']: shutil.copy(K + f, R + 'sumber/planet/' + f)
    shutil.copy(__file__, R + 'sumber/planet/v21.py')
print('v21 versi', ver, '| index.html', len(s.encode()), 'B |', ' '.join(f'{f} {n}' for f, n in ukuran.items()), '(gzip)')

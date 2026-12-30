"""Packs the reductions drawn by joint3d.py for the page (29 Dec 2026): sources/joints/<key>/ (f00.png.., n00.png.., meta.json) with the wording in
joint-spec.json into app/dis/<key>.mp4 (the close-up set into a corner of the picture, every frame a key frame so the slider lands exactly),
app/dis/posters.webp (each film's first picture, one tile each), app/data/dis.json (arrows, angles and in or out, frame by frame) and
parts/data51.js (DIS: titles, steps, what is not printed). For the artifact, whose files are counted, --packs also writes sources/joints/packs/:
the films of one joint one after another in one file, with each film's place in it (DIS[k].o). python -I joint-pack.py [keys...]"""
import sys, os, json, glob, subprocess, hashlib
from PIL import Image, ImageDraw, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, '..'); SRC = os.path.join(R, 'sources', 'joints'); OUT = os.path.join(R, 'app', 'dis')
SPEC = json.load(open(os.path.join(HERE, 'joint-spec.json'), encoding='utf-8')); only = [a for a in sys.argv[1:] if not a.startswith('--')]
os.makedirs(OUT, exist_ok=True); INSET, PADD = 236, 14; FPS = 24
def inset(im, near, corner):
    s = INSET; n = near.convert('RGB').resize((s, s), Image.LANCZOS); m = Image.new('L', (s * 4, s * 4), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, s * 4 - 1, s * 4 - 1], 26 * 4, fill=255); m = m.resize((s, s), Image.LANCZOS)
    x = PADD if 'l' in corner else im.width - s - PADD; y = PADD if 't' in corner else im.height - s - PADD
    e = Image.new('RGB', (s + 4, s + 4), (58, 82, 72)); em = Image.new('L', ((s + 4) * 4, (s + 4) * 4), 0); ImageDraw.Draw(em).rounded_rectangle([0, 0, (s + 4) * 4 - 1, (s + 4) * 4 - 1], 28 * 4, fill=255); im.paste(e, (x - 2, y - 2), em.resize((s + 4, s + 4), Image.LANCZOS)); im.paste(n, (x, y), m); return im
def frames(k, S):
    """the pictures of one film, in order: a method's own, or the types of a joint one after another"""
    if 'types' in S:
        for t in S['types']:
            d = os.path.join(SRC, t['k']); m = json.load(open(os.path.join(d, 'meta.json')))
            for i in range(m['n']): yield Image.open(os.path.join(d, 'f%02d.png' % i)).convert('RGB'), None
        return
    d = os.path.join(SRC, k); m = json.load(open(os.path.join(d, 'meta.json')))
    # flip: drawn on the patient's right, turned over to show the left, with the hands on the sides their paper prints
    FL = (lambda im: im.transpose(Image.FLIP_LEFT_RIGHT)) if S.get('flip') else (lambda im: im)
    for i in range(m['n']):
        q = m['f'][i]
        if S.get('flip'): q = {**q, 'a': {k_: [[m['w'] - x, y] for x, y in v] for k_, v in q['a'].items()}}
        yield inset(FL(Image.open(os.path.join(d, 'f%02d.png' % i)).convert('RGB')), FL(Image.open(os.path.join(d, 'n%02d.png' % i))), S.get('c', 'br')), q
def film(k, S):
    out = os.path.join(OUT, k + '.mp4'); p = None; F = []; first = None
    for im, m in frames(k, S):
        w, h = im.width // 2 * 2, im.height // 2 * 2; im = im.crop((0, 0, w, h))
        if p is None: first = im.copy(); p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '%dx%d' % (w, h), '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '27', '-g', '1', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', out], stdin=subprocess.PIPE)
        p.stdin.write(im.tobytes()); F.append(m)
    p.stdin.close(); assert p.wait() == 0; return first, F, (w, h)
def keep(k, f, m, w, h, e=14):
    """an arrow that would run off the picture is moved back onto it whole, so its direction stays (29 Dec 2026)"""
    for i, q in m['a'].items():
        if len(q) < 2: continue
        x0, x1, y0, y1 = min(p[0] for p in q), max(p[0] for p in q), min(p[1] for p in q), max(p[1] for p in q)
        dx = max(0, e - x0) or min(0, w - e - x1); dy = max(0, e - y0) or min(0, h - e - y1); assert abs(dx) < 110 and abs(dy) < 110, (k, i, f, dx, dy)
        if dx or dy:
            # along its own line an arrow says the same; across it, it would stand on another part of the limb: draw it nearer in joint3d_methods.py instead
            ax, ay = q[-1][0] - q[0][0], q[-1][1] - q[0][1]; across = abs(dy * ax - dx * ay) / max(1, (ax * ax + ay * ay) ** .5); assert across < 20, 'the arrow %s of %s at %d would move %d px sideways' % (i, k, f, across)
            q[:] = [[p[0] + dx, p[1] + dy] for p in q]
    return m
ALL = [k for k in SPEC if k[0] != '_']; PJ = os.path.join(SRC, 'packed.json'); P = json.load(open(PJ, encoding='utf-8')) if os.path.exists(PJ) else {}
for k in ALL:
    S = SPEC[k]; have = all(os.path.exists(os.path.join(SRC, t, 'meta.json')) for t in ([x['k'] for x in S['types']] if 'types' in S else [k]))
    if (only and k not in only) or not have: continue
    first, F, (w, h) = film(k, S); first.resize((360, 310), Image.LANCZOS).save(os.path.join(SRC, 'poster-%s.png' % k)); n = len(F)
    P[k] = {'n': n, 'w': w, 'h': h, 'b': os.path.getsize(os.path.join(OUT, k + '.mp4')), 'f': F if F[0] else None}; print(k, n, 'frames', P[k]['b'] // 1024, 'KB')
json.dump(P, open(PJ, 'w', encoding='utf-8'), separators=(',', ':')); done = [k for k in ALL if k in P]
cols = 5; sheet = Image.new('RGB', (360 * cols, 310 * -(-len(done) // cols)), (6, 10, 9))
for i, k in enumerate(done): sheet.paste(Image.open(os.path.join(SRC, 'poster-%s.png' % k)), (360 * (i % cols), 310 * (i // cols)))
sheet.save(os.path.join(OUT, 'posters.webp'), quality=74, method=6)
D, A = {}, {}; packs = {}
# the claude.ai copy may hold 511 files, so there the films go in eleven (dis/pack-<n>.mp4, published only there), joint by joint, each joint's types first, cut where
# the largest file is smallest, since a first tap there downloads a whole one (30 Dec 2026: until then four films to a file, which 48 films no longer fit)
PACKS = 11
JO = ['shoulder', 'elbow', 'pulled', 'finger', 'hip', 'knee', 'patella', 'ankle', 'subtalar', 'toe', 'jaw']
LINE = sorted(done, key=lambda k: (JO.index(SPEC[k]['j']), 'types' not in SPEC[k], done.index(k))); SZ = [P[k]['b'] for k in LINE]
def cut(cap):
    out, now = [[]], 0
    for k, b in zip(LINE, SZ):
        if out[-1] and now + b > cap: out.append([]); now = 0
        out[-1].append(k); now += b
    return out
lo, hi = max(SZ), sum(SZ)
while lo < hi:
    mid = (lo + hi) // 2
    if len(cut(mid)) <= PACKS: hi = mid
    else: lo = mid + 1
packs = dict(enumerate(cut(lo)))
AT = {k: (j, sum(P[y]['b'] for y in ks[:ks.index(k)])) for j, ks in packs.items() for k in ks}
for i, k in enumerate(done):
    S, q = SPEC[k], P[k]; n = q['n']; d = {'t': S['t'], 'j': S['j'], 'n': n, 'w': q['w'], 'h': q['h'], 'b': q['b'], 'i': i}; d['p'], d['o'] = AT[k]
    if 'types' in S:
        m = n // len(S['types']); d['types'] = [[t['t'], t['s'], x * m, (x + 1) * m - 1] for x, t in enumerate(S['types'])]
    else:
        T = S['T']; st = [round(s[0] / T * (n - 1)) for s in S['steps']]; d['steps'] = [[st[x], (st[x + 1] - 1 if x + 1 < len(st) else n - 1), s[1]] for x, s in enumerate(S['steps'])]
        for f in ('unit', 'lab', 'leave', 'say'):
            if f in S: d[f] = S[f]
        A[k] = [keep(k, f, m, q['w'], q['h']) for f, m in enumerate(q['f'])]
    d['np'] = S.get('np', []); d['src'] = S['src']; D[k] = d
json.dump(A, open(os.path.join(R, 'app', 'data', 'dis.json'), 'w', encoding='utf-8'), separators=(',', ':'))
js = "/* GENERATED by src/joint-pack.py from joint-spec.json: do not edit by hand. The reductions and types of dislocation drawn on real bones\n   (29 Dec 2026): each film's title, steps [first frame, last frame, words], what the sources do not print (np) and its place in the\n   artifact's pack (o, b). The arrows are in app/data/dis.json. Bones: BodyParts3D, DBCLS, CC BY 4.0. */\nconst DIS = " + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ";\nconst DIS_POST = [%d, %d];\n" % (cols, -(-len(done) // cols))
open(os.path.join(HERE, 'parts', 'data51.js'), 'w', encoding='utf-8', newline='\n').write(js)
if '--packs' in sys.argv:
    pd = os.path.join(SRC, 'packs'); os.makedirs(pd, exist_ok=True)
    for j, ks in packs.items():
        with open(os.path.join(pd, 'pack-%d.mp4' % j), 'wb') as fo:
            for k in ks: fo.write(open(os.path.join(OUT, k + '.mp4'), 'rb').read())
print(len(done), 'films', sum(P[k]['b'] for k in done) // 1024, 'KB; arrows', os.path.getsize(os.path.join(R, 'app', 'data', 'dis.json')) // 1024, 'KB; posters', os.path.getsize(os.path.join(OUT, 'posters.webp')) // 1024, 'KB')

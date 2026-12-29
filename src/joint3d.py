"""Reductions on real bones (29 Dec 2026): each method of putting a joint back, posed from the guide's BodyParts3D models and rendered as a
short film with a close-up of the joint. Run headless:
  blender -b --factory-startup -P joint3d.py -- <method> <outdir> [frames=60] [w=720] [h=620] [samples=18] [only=0,12,59 | all] [near|far]
Writes f00.png.. (the whole picture), n00.png.. (the close-up) and meta.json: for each frame the arrows, worked out in 3D and then projected,
so an arrow points where the hand goes whatever the camera; and the angle shown beside the picture.
Every movement here is one that a source prints: METHODS holds the order and the numbers, and sources/edu/dislocation-*.md the quotes. What no
source prints (how hard to pull, some elbow and knee bends) is drawn small and named on the page.
World: millimetres / 100. The patient faces -Y, their right is -X, the head is +Z. Supine: the ceiling is -Y. Prone: the ceiling is +Y. Sitting:
the ceiling is +Z."""
import shutil, bpy, sys, os, math, json, re
import numpy as np
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view

HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, 'spin3d.py')
A = sys.argv[sys.argv.index('--') + 1:]; NAME, OUTDIR = A[0], A[1]
OPT = dict(a.split('=', 1) for a in A[2:] if '=' in a); FLAG = {a for a in A[2:] if '=' not in a}
NF, WW, HH, SS = (int(OPT.get(k, d)) for k, d in (('frames', 60), ('w', 720), ('h', 620), ('samples', 18)))
ONLY = None if OPT.get('only', 'all') == 'all' else {int(x) for x in OPT['only'].split(',')}
sys.argv = ['x', '--', 'shoulder', '1', str(WW), str(HH), str(SS)]
_code = open(SRC, encoding='utf-8').read(); S3 = {'__file__': SRC, '__name__': 'spin'}
exec(compile(_code[:_code.index('SCENES = {')], SRC, 'exec'), S3)
sc, bp_load, put, light, mat, box, bg = (S3[k] for k in ('sc', 'bp_load', 'put', 'light', 'mat', 'box', 'bg'))
MINT, AMBER = S3['MINT'], S3['AMBER_GLOW']; K = 0.01
os.makedirs(OUTDIR, exist_ok=True)

# ---------- small tools ----------
def verts(o): return np.array([tuple(o.matrix_world @ v.co) for v in o.data.vertices])
def fit(p):
    a = np.c_[2 * p, np.ones(len(p))]; s = np.linalg.lstsq(a, (p ** 2).sum(1), rcond=None)[0]; return Vector(s[:3]), math.sqrt(s[3] + (s[:3] ** 2).sum())
def V(a): return Vector([float(x) for x in a])
def T(v): return Matrix.Translation(v)
def about(p, axis, deg): return T(p) @ Matrix.Rotation(math.radians(deg), 4, axis) @ T(-p)
def lerp(a, b, t): return a + (b - a) * t
def ease(t): t = max(0.0, min(1.0, t)); return t * t * (3 - 2 * t)
def track(u, pts):
    """pts: [(u, value), ...]; the value at u, eased between the points (numbers or tuples)"""
    if u <= pts[0][0]: return pts[0][1]
    for (a, x), (b, y) in zip(pts, pts[1:]):
        if u <= b:
            t = ease((u - a) / (b - a)); return tuple(lerp(p, q, t) for p, q in zip(x, y)) if isinstance(x, tuple) else lerp(x, y, t)
    return pts[-1][1]

# ---------- the bones ----------
WANT = [l.rstrip('\n').split('\t')[1] for l in open(os.path.join(HERE, '..', 'sources', 'bp3d', 'want.tsv'), encoding='utf-8') if '\t' in l]
CARPUS = ('trapezoid', 'scaphoid', 'lunate', 'triquetral', 'pisiform', 'trapezium', 'capitate', 'hamate')
HANDB = [n for n in WANT if any(w in n for w in CARPUS + ('metacarpal', 'finger', 'right thumb'))]
FOOTB = [n for n in WANT if any(w in n for w in ('talus', 'calcaneus', 'metatarsal', 'cuneiform', 'cuboid', 'toe', 'navicular'))]
O = {}
def load(*names):
    for n in names:
        if n not in O: O[n] = bp_load(n)
    bpy.context.view_layer.update()

# the forearm's turn on this model, measured on the plane of the metacarpals with the elbow bent: palm flat up at 10, thumb up at 100, palm flat down at 190.
# PALM_DOWN stops 10 short of flat; HYPER goes past it
PALM_UP, THUMB_UP, PALM_DOWN, HYPER = 10, 100, 180, 198
def palm(m):
    """where the palm faces"""
    def end(k, low): n = next(x for x in HANDB if k in x and 'metacarpal' in x); v = np.array([tuple(q.co) for q in O[n].data.vertices]); w = v[v[:, 2] < v[:, 2].min() + 8] if low else v[v[:, 2] > v[:, 2].max() - 8]; return m[n] @ V(w.mean(0))
    b = end('third', False); return (end('second', True) - b).cross(end('fifth', True) - b).normalized()
class Arm:
    """The right arm: shoulder (abduction, flexion, outward turn, the head's place), elbow bend, forearm turn"""
    def __init__(s, forearm=True):
        load('right humerus', 'right scapula', 'right clavicle', 'right radius', 'right ulna', *HANDB)
        h = verts(O['right humerus']); top = h[:, 2].max(); cap = h[h[:, 2] > top - 40]; s.C, s.R = fit(cap[cap[:, 0] > np.median(cap[:, 0])])
        e = h[h[:, 2] < h[:, 2].min() + 22]; s.E = Vector(((e[:, 0].min() + e[:, 0].max()) / 2, float(e[:, 1].mean()), float(h[:, 2].min()) + 12))
        ax = V(np.linalg.svd(e - e.mean(0))[2][0]); s.EA = ax if ax.x > 0 else -ax; s.SH = (s.E - s.C).normalized()
        r, u = verts(O['right radius']), verts(O['right ulna']); s.RH = V(r[r[:, 2] > r[:, 2].max() - 10].mean(0)); s.UD = V(u[u[:, 2] < u[:, 2].min() + 10].mean(0)); s.RD = V(r[r[:, 2] < r[:, 2].min() + 10].mean(0)); s.W = (s.UD + s.RD) / 2
        s.OL = V(u[u[:, 1] > np.percentile(u[:, 1], 99.5)].mean(0)) if False else V(max(u[u[:, 2] > u[:, 2].max() - 25], key=lambda p: p[1]))
        hv = np.concatenate([verts(O[n]) for n in HANDB]); s.H = V(hv[hv[:, 2] < hv[:, 2].min() + 25].mean(0))
        g = verts(O['right scapula']); near = g[np.linalg.norm(g - np.array(s.C), axis=1) < s.R + 5]; s.G = V(near.mean(0)); s.GN = (s.C - s.G).normalized()
        lowtip = g[g[:, 2].argmin()]; s.TIP = V(lowtip); s.ABD0 = math.degrees(math.atan2(-s.SH.x, -s.SH.z))
        fa, sa = (s.W - s.E).normalized(), s.SH; fa, sa = fa - s.EA * fa.dot(s.EA), sa - s.EA * sa.dot(s.EA); s.EL0 = -math.degrees(math.atan2(s.EA.dot(sa.cross(fa)), sa.dot(fa)))
    def pose(s, abd=None, flex=0, er=0, elbow=6, pron=0, head=(0, 0, 0), scap=0, forearm_off=(0, 0, 0), rad=0, rot=None):
        """abd: degrees out from the body in the plane of the body; flex: degrees forward from the hanging arm (before abduction); er: outward turn about the
        shaft; elbow: bend; pron: palm-down turn of the forearm; head: where the ball is from its socket, mm; scap: the blade's lower tip toward the spine"""
        swing = Matrix.Rotation(math.radians((abd if abd is not None else s.ABD0) - s.ABD0), 4, 'Y') @ Matrix.Rotation(math.radians(-flex), 4, 'X')
        M = T(s.C + V(head)) @ (rot.to_matrix().to_4x4() if rot else swing @ Matrix.Rotation(math.radians(er), 4, s.SH)) @ T(-s.C)
        F = M @ T(V(forearm_off)) @ about(s.E, s.EA, s.EL0 - elbow)
        P = F @ about(s.RH, (s.UD - s.RH).normalized(), -pron) @ T((s.RD - s.RH).normalized() * rad)
        m = {n: B_ for n, B_ in [('right humerus', M), ('right ulna', F), ('right radius', P)] + [(n, P) for n in HANDB]}
        SC = about(s.G, 'Y', -scap); m['right scapula'] = SC; m['right clavicle'] = Matrix.Identity(4)
        return m, {'head': s.C + V(head), 'elbow': M @ s.E, 'olec': F @ s.OL, 'wrist': P @ s.W, 'hand': P @ s.H, 'radhead': P @ s.RH, 'tip': SC @ s.TIP, 'mid': (F @ s.E + P @ s.W) / 2, 'upper': (s.C + V(head) + M @ s.E) / 2, 'socket': s.G, 'elax': (M.to_3x3() @ s.EA).normalized()}

class Leg:
    """The right leg: hip (flexion, adduction, inward turn, the ball's place), knee bend, ankle, the kneecap's slide"""
    def __init__(s):
        load('right femur', 'right tibia', 'right fibula', 'right patella', 'right hip bone', 'left hip bone', 'sacrum', 'left femur', *FOOTB)
        f = verts(O['right femur']); top = f[f[:, 2] > f[:, 2].max() - 60]; s.H, s.R = fit(top[top[:, 0] > np.percentile(top[:, 0], 70)])
        s.KC = Vector((-73.5, -68.2, 388.8)); s.KA = Vector((1, 0, 0)); s.AN = Vector((-71, -80, -14)); s.SH = (s.KC - s.H).normalized()
        t = verts(O['right tibia']); s.TH = V(t[t[:, 2] > t[:, 2].max() - 12].mean(0)); s.TT = V(min(t[(t[:, 2] < t[:, 2].max() - 30) & (t[:, 2] > t[:, 2].max() - 60)], key=lambda p: p[1])); s.PC = V(verts(O['right patella']).mean(0))
        c = verts(O['right calcaneus']); s.HE = V(max(c, key=lambda p: p[1])); ft = np.concatenate([verts(O[n]) for n in FOOTB]); s.TO = V(min(ft, key=lambda p: p[1]))
        s.foot = list(FOOTB)
    def pose(s, flex=0, abd=0, ir=0, knee=0, ball=(0, 0, 0), tib=(0, 0, 0), pat=(0, 0, 0), foot=(0, 0, 0), dorsi=0, turn=0, inv=0, talus_with_leg=False):
        M = T(s.H + V(ball)) @ Matrix.Rotation(math.radians(-flex), 4, 'X') @ Matrix.Rotation(math.radians(abd), 4, 'Y') @ Matrix.Rotation(math.radians(-ir), 4, s.SH) @ T(-s.H)
        L = M @ T(V(tib)) @ about(s.KC, s.KA, knee); half = M @ about(s.KC, s.KA, knee * .5) @ T(V(pat) + Vector((0, 15 * min(knee, 90) / 90, 0)))
        F = L @ T(V(foot)) @ about(s.AN, 'X', -dorsi) @ about(s.AN, 'Z', turn) @ about(s.AN, 'Y', -inv); I = Matrix.Identity(4)
        m = {'right femur': M, 'right tibia': L, 'right fibula': L, 'right patella': half, 'right hip bone': I, 'left hip bone': I, 'sacrum': I, 'left femur': I}
        for n in s.foot: m[n] = L if talus_with_leg and n == 'right talus' else F
        return m, {'ball': s.H + V(ball), 'knee': M @ s.KC, 'tibhead': L @ s.TH, 'shin': L @ s.TT, 'ankle': L @ s.AN, 'heel': F @ s.HE, 'toe': F @ s.TO, 'patella': half @ s.PC, 'calf': (M @ s.KC + L @ s.AN) / 2, 'thigh': (s.H + V(ball) + M @ s.KC) / 2, 'socket': s.H}

# ---------- the picture ----------
def shell(name='shell', alpha=0.42):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; p = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value = (0.55, 0.85, 0.75, 1); p.inputs['Roughness'].default_value = 0.4
    fr = nt.nodes.new('ShaderNodeLayerWeight'); fr.inputs[0].default_value = 0.35; mu = nt.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY_ADD'; mu.inputs[1].default_value = alpha; mu.inputs[2].default_value = 0.05
    nt.links.new(fr.outputs['Facing'], mu.inputs[0]); nt.links.new(mu.outputs[0], p.inputs['Alpha']); p.inputs['Emission Color'].default_value = (0.45, 0.85, 0.7, 1); p.inputs['Emission Strength'].default_value = 0.12
    return m
FLOOR = mat('floor', base=(0.012, 0.02, 0.02), rough=1.0); PAD = mat('pad', base=(0.03, 0.075, 0.062), rough=0.95)
def body(J, R, E, name='patient'): return S3['skin_body'](name, J, R, E, shell(), sub=3)
def floor(loc, rot): bpy.ops.mesh.primitive_plane_add(size=200, location=loc, rotation=rot); put(bpy.context.object, FLOOR)
def torso(o, left_arm=True, legs=True, right_leg=True, seated=False, head=True, right_arm=False):
    """The patient's outline round the bones; o: the model's origin (mm) at the picture's origin"""
    X, Z, Y = -o.x * K, -o.z * K, -o.y * K; P = lambda x, y, z: (X + x, Y + y, Z + z)  # x, y from the midline, z from the soles, in units of 10 cm
    J = {'pel': P(0, -.55, 8.6), 'hip': P(0, -.55, 9.2), 'wst': P(0, -.55, 10.3), 'rib': P(0, -.55, 11.3), 'ch': P(0, -.55, 12.2), 'top': P(0, -.45, 13.25), 'nk': P(0, -.4, 13.95), 'nk2': P(0, -.45, 14.3), 'jaw': P(0, -.65, 14.75), 'hd': P(0, -.65, 15.3), 'crn': P(0, -.55, 15.9), 'cr': P(-.95, -.45, 13.3), 'rs': P(-1.55, -.5, 13.1)}
    R = {'pel': (1.45, .95), 'hip': (1.42, .95), 'wst': (1.18, .8), 'rib': (1.32, .95), 'ch': (1.42, 1.0), 'top': (.95, .7), 'nk': (.5, .5), 'nk2': (.47, .48), 'jaw': (.56, .62), 'hd': (.7, .84), 'crn': (.5, .62), 'cr': (.55, .55), 'rs': (.6, .6)}
    E = [('pel', 'hip'), ('hip', 'wst'), ('wst', 'rib'), ('rib', 'ch'), ('ch', 'top'), ('top', 'nk'), ('nk', 'nk2'), ('nk2', 'jaw'), ('jaw', 'hd'), ('hd', 'crn'), ('top', 'cr'), ('cr', 'rs')]
    if not head: J = {k: v for k, v in J.items() if k not in ('jaw', 'hd', 'crn')}; R = {k: v for k, v in R.items() if k in J}; E = [e for e in E if e[0] in J and e[1] in J]
    if left_arm:
        J.update(cl=P(.95, -.45, 13.3), ls=P(1.62, -.45, 13.1), la=P(1.9, -.4, 11.7), le=P(2.1, -.35, 10.3), lf=P(2.2, -.45, 9.2), lw=P(2.3, -.6, 8.0)); R.update(cl=(.55, .55), ls=(.52, .55), la=(.42, .42), le=(.34, .34), lf=(.32, .32), lw=(.23, .23))
        E += [('top', 'cl'), ('cl', 'ls'), ('ls', 'la'), ('la', 'le'), ('le', 'lf'), ('lf', 'lw')]
    if right_arm:
        J.update(ra=P(-1.9, -.4, 11.7), re=P(-2.1, -.35, 10.3)); R.update(ra=(.42, .42), re=(.34, .34)); E += [('rs', 'ra'), ('ra', 're')]
    for side, k in ((1, 'l'), (-1, 'r')):
        if not legs or (k == 'r' and not right_leg): continue
        if seated: J[k + 'h'], J[k + 'k'], J[k + 'a'] = P(.8 * side, -1.6, 8.5), P(.85 * side, -4.6, 8.5), P(.85 * side, -4.8, 4.4)
        else: J[k + 'h'], J[k + 'k'], J[k + 'a'] = P(.85 * side, -.6, 7.4), P(.72 * side, -.7, 3.9), P(.7 * side, -.6, .3)
        R[k + 'h'], R[k + 'k'], R[k + 'a'] = (.8, .82), (.5, .5), (.33, .33); E += [('pel', k + 'h'), (k + 'h', k + 'k'), (k + 'k', k + 'a')]
    return body(J, R, E)
RING = {}
def ring(at, normal, r, thick=2.2):
    """round the empty socket: amber while the joint is out, mint once it is home"""
    for nm, m in (('amber', AMBER), ('mint', MINT)):
        bpy.ops.mesh.primitive_torus_add(major_radius=r * K, minor_radius=thick * K, major_segments=72, minor_segments=12); o = bpy.context.object; put(o, m)
        o.rotation_euler = normal.to_track_quat('Z', 'Y').to_euler(); o.location = (at - ORG) * K; RING[nm] = o
def camera(name, at, frm, lens, up=(0, 0, 1)):
    """up: what is at the top of the picture (the head for a patient seen from above, the ceiling for one seen from the side)"""
    d = bpy.data.cameras.new(name); d.lens = lens; o = bpy.data.objects.new(name, d); sc.collection.objects.link(o)
    z = (Vector(frm) - Vector(at)).normalized(); x = Vector(up).cross(z).normalized(); y = z.cross(x)
    m = Matrix((x, y, z)).transposed().to_4x4(); m.translation = Vector(frm); o.matrix_world = m; return o
def lights(tgt, up, front):
    """a key light from the ceiling side, a cool fill, a rim from beyond the head; none shows in a reflection"""
    side = up.cross(front).normalized()
    for v, p, s, c in ((front * 8 + up * 5 + side * 4, 1250, 4, (1, 1, 1)), (front * 6 - up * 3 - side * 8, 320, 6, (.8, .95, 1)), (up * 9 - front * 3 + side * 3, 900, 5, (.75, 1, .9))):
        L = light('AREA', tuple(tgt + v), (0, 0, 0), p, size=s, color=c); L.rotation_euler = (-v).to_track_quat('-Z', 'Y').to_euler(); L.visible_glossy = False

# ---------- arrows, in 3D ----------
def pull(p, d, a=.25, b=1.0): d = d.normalized(); return [p + d * a, p + d * b]
def arc(c, p, axis, a0, a1, r=1.0, n=7):
    """part of a circle about axis through c, starting from p: a movement of p"""
    v = (p - c) * r; return [c + Matrix.Rotation(math.radians(lerp(a0, a1, i / (n - 1))), 4, axis) @ v for i in range(n)]
def turn(c, axis, r, start, deg, n=9):
    """a turn about a limb's long axis"""
    axis = axis.normalized(); v = start - axis * start.dot(axis); v = v.normalized() * r; return [c + Matrix.Rotation(math.radians(deg * i / (n - 1)), 4, axis) @ v for i in range(n)]

ORG = Vector((0, 0, 0)); KEEP = set()  # KEEP: things the close-up shows too
METHODS = {}
def method(f): METHODS[f.__name__] = f; return f
exec(compile(open(os.path.join(HERE, 'joint3d_methods.py'), encoding='utf-8').read(), 'joint3d_methods.py', 'exec'))
exec(compile(open(os.path.join(HERE, 'joint3d_jaw.py'), encoding='utf-8').read(), 'joint3d_jaw.py', 'exec'))

# ---------- render ----------
try: sc.cycles.use_light_tree = False
except AttributeError: pass
sc.cycles.samples = SS; bg.inputs[0].default_value = (0.006, 0.008, 0.009, 1)
scene = METHODS[NAME]()  # {'at': u -> (matrices, points), 'far': camera, 'near': camera, 'home': u -> 0..1, 'read': u -> number or None, 'arrows': u, points -> {id: [points]}, 'check': [...]}
BASE = Matrix.Scale(K, 4) @ T(-ORG); used = set()
HIDE = [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE') and o.name not in KEEP and o not in O.values() and o not in RING.values()]
NEAR0 = scene['near'].location.copy()
def put_at(u):
    m, p = scene['at'](u)
    for n, M in m.items(): O[n].matrix_world = BASE @ M
    used.update(m); q = {k: BASE @ v for k, v in p.items()}
    if scene.get('ringat'):
        c, n = scene['ringat'](u, p)
        for r in RING.values(): r.location = BASE @ c; r.rotation_euler = n.to_track_quat('Z', 'Y').to_euler()
    if scene.get('follow'): scene['near'].location = NEAR0 + q[scene['follow']]  # the close-up goes with the joint
    return q
put_at(0)
for n, o in O.items(): o.hide_render = n not in used
for line in scene.get('check', lambda: [])(): print('CHECK', NAME, line)
def seen(what, p):
    """an angle as it stands on the bones, in degrees"""
    if 'elbow' in p:
        a, f = p['elbow'] - p['head'], p['wrist'] - p['elbow']
        if what == 'elbow': ax = p['elax']; a, f = a - ax * a.dot(ax), f - ax * f.dot(ax); return math.degrees(a.angle(f))
        return math.degrees(math.atan2(-a.x, -a.z)) if what == 'abd' else math.degrees(math.atan2(-a.y, -a.z))
    if what == 'hip': a = p['knee'] - p['ball']; return math.degrees(math.atan2(-a.y, -a.z))
    if what == 'knee': return math.degrees((p['knee'] - p['ball']).angle(p['ankle'] - p['knee']))
SPEC = json.load(open(os.path.join(HERE, 'joint-spec.json'), encoding='utf-8')).get(NAME)
if SPEC and 'T' in SPEC:
    for what, deg, at in SPEC.get('num', []):
        v = seen(what, scene['at'](at / SPEC['T'])[1]); print('CHECK', NAME, 'ok ' if abs(v - deg) <= 7 else 'BAD', what, 'printed', deg, 'drawn', round(v, 1), 'at', at)
meta = {'name': NAME, 'n': NF, 'w': WW, 'h': HH, 'f': []}
def px(v): assert (sc.render.resolution_x, sc.render.resolution_y) == (WW, HH), 'an arrow placed for a picture of another shape'; c = world_to_camera_view(sc, scene['far'], v); return [round(c.x * WW), round((1 - c.y) * HH)]
# a shoulder's close-up shows the ball and the socket: the forearm and hand are left out, or they swing in front of its camera (29 Dec 2026: Kocher, Milch)
FORE = [o for n, o in O.items() if not o.hide_render and (n.startswith(('hand', 'tool')) or (SPEC or {}).get('j') == 'shoulder' and not re.match(r'right (humerus|scapula|clavicle)', n))]; print('close-up without', [n for n, o in O.items() if o in FORE])
WAY = []  # for each frame: the arrows, the landmarks and how each bone stands, to see that every arrow points the way the limb goes (ways)
def ways():
    """each arrow against the movement of what stands under it, while it is shown: 1 is with it all the way, -1 against it. A pull or a push need not move anything ('still'); a movement or a turn that runs against the limb is a fault (29 Dec 2026: Stimson's bent leg)"""
    runs = {}
    for f, (a, p, b) in enumerate(WAY):
        for i, q in a.items():
            if len(q) < 2: continue
            L = runs.setdefault(i, [])
            if L and L[-1][-1] == f - 1: L[-1].append(f)
            else: L.append([f])
    for i, L in runs.items():
        for R in L:
            R = [f for f in R if f + 1 < len(WAY)]
            if not R: continue
            q = WAY[R[0]][0][i]; go = tot = 0.0; what = ''
            if len(q) == 9:  # a turn about the limb's long axis
                best = None
                for n in WAY[R[0]][2]:
                    if not re.search(r'humerus|radius|femur|tibia|calcaneus|mandible|phalanx of right index|middle phalanx', n): continue
                    g = 0.0; s = 0.0
                    for f in R:
                        q = WAY[f][0][i]; ax = (q[1] - q[0]).cross(q[2] - q[1]).normalized(); e = (WAY[f + 1][2][n] @ WAY[f][2][n].inverted()).to_quaternion(); d = Vector(e.axis) * e.angle; g += math.degrees(d.dot(ax)); s += abs(math.degrees(d.dot(ax)))
                    if best is None or s > best[1]: best = (g, s, n)
                go, tot, what = best; go = go / tot if tot else 0; size = '%d deg' % tot
                if tot < 3: size = 'still'
            else:
                k = min(WAY[R[0]][1], key=lambda k: min((WAY[R[0]][1][k] - x).length for x in (q[:1] if len(q) == 7 else q))); what = k
                for f in R:
                    q = WAY[f][0][i]; d = WAY[f + 1][1][k] - WAY[f][1][k]; w = (q[1] - q[0] if len(q) == 7 else q[-1] - q[0]).normalized(); go += d.dot(w); tot += d.length
                size = '%.2f' % tot if tot > .06 else 'still'; go = go / tot if tot else 0
            print('WAY', NAME, i, 'frames', R[0], R[-1], 'on', what, size, '' if size == 'still' else '%.2f' % go, '' if size == 'still' or go > .3 else 'LOOK')
DONE = {}
def still(kind, f, cam):
    """a frame in which nothing has moved since an earlier one is copied, not rendered again"""
    k = (kind,) + tuple(round(x, 4) for o in bpy.data.objects if o.type in ('MESH', 'CURVE') and not o.hide_render for r in o.matrix_world for x in r) + tuple(o.name for o in bpy.data.objects if o.type in ('MESH', 'CURVE') and not o.hide_render) + tuple(round(x, 4) for r in cam.matrix_world for x in r)
    if k in DONE: shutil.copyfile(os.path.join(OUTDIR, '%s%02d.png' % (kind, DONE[k])), os.path.join(OUTDIR, '%s%02d.png' % (kind, f))); return True
    DONE[k] = f; return False
for f in range(NF):
    sc.render.resolution_x, sc.render.resolution_y = WW, HH  # before px(): the place of an arrow depends on the picture's shape, and the close-up of the frame before leaves a square (29 Dec 2026)
    u = f / (NF - 1); p = put_at(u); bpy.context.view_layer.update(); home = scene['home'](u)
    rh = scene.get('ringhome', scene['home'])(u)  # the close-up shows one joint of two at the jaw
    if RING: RING['amber'].hide_render = rh > .93; RING['mint'].hide_render = rh <= .93
    sc.camera = scene['far']; r = scene['read'](u) if scene.get('read') else None
    A3 = scene['arrows'](u, p); WAY.append((A3, p, {n: (o.matrix_world.to_3x3() * (1 / K)).normalized() for n, o in O.items() if not o.hide_render}))
    meta['f'].append({'r': None if r is None else round(r), 'in': 1 if home > .93 else 0, 'a': {k: [px(q) for q in v] for k, v in A3.items()}})
    if ONLY is not None and f not in ONLY: continue
    if 'near' not in FLAG and not still('f', f, sc.camera): sc.render.resolution_x, sc.render.resolution_y = WW, HH; sc.render.filepath = os.path.join(OUTDIR, 'f%02d.png' % f); bpy.ops.render.render(write_still=True)
    if 'far' in FLAG: continue
    for o in HIDE + FORE: o.hide_render = True
    sc.camera = scene['near']; bpy.context.view_layer.update()
    if not still('n', f, sc.camera): sc.render.resolution_x = sc.render.resolution_y = 300; sc.render.filepath = os.path.join(OUTDIR, 'n%02d.png' % f); bpy.ops.render.render(write_still=True)
    for o in HIDE + FORE: o.hide_render = False
ways()
json.dump(meta, open(os.path.join(OUTDIR, 'meta.json'), 'w'), separators=(',', ':')); print('JOINT done', NAME)

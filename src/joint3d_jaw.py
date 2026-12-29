# The jaw for joint3d.py, run inside it after joint3d_methods.py (30 Dec 2026). The skull and jaw are BodyParts3D's, whose jaw is closed as it stands, with
# room left for teeth but none in it: the teeth here are the guide's own plain blocks, set on the model's ridges, and the pages say so. The operator's hands
# are outlines, placed where a source prints them (sources/edu/dislocation-gaps-lower.md, section 3, GJ rows; dislocation-lower.md, section 7, M rows; jaw.md, J rows).
SKULL = ('right temporal bone', 'left temporal bone', 'frontal bone', 'occipital bone', 'sphenoid bone', 'right parietal bone', 'left parietal bone', 'right zygomatic bone', 'left zygomatic bone',
         'right nasal bone', 'left nasal bone', 'right maxilla', 'left maxilla', 'right palatine bone', 'left palatine bone', 'vomer', 'ethmoid')
LOWER = [(0, -167.6, 1446.6), (6, -167.2, 1446.8), (13.6, -163, 1447.8), (18, -155, 1449), (21, -148.4, 1450.6), (25, -143, 1452.6), (29.5, -137.5, 1455), (33.5, -131.5, 1459)]
UPPER = [(0, -175.6, 1464.8), (6.7, -174.6, 1464.8), (14.6, -172, 1465), (20.6, -166, 1465.2), (25.4, -157, 1466), (28.4, -149.5, 1467.4), (30.2, -142, 1469.4), (30.6, -135, 1471)]
OUT_JAW = (0, -21, 3); OPEN = 23   # the condyle in front of the bony ridge (M2); the mouth open and not closing (M8, M9): how far is drawn, not measured
def polyline(P):
    P = [Vector(p) for p in P]; L = [0]
    for a, b in zip(P, P[1:]): L.append(L[-1] + (b - a).length)
    def at(t):
        t = max(0, min(L[-1], t))
        for i in range(len(P) - 1):
            if t <= L[i + 1]: return P[i].lerp(P[i + 1], (t - L[i]) / (L[i + 1] - L[i])), (P[i + 1] - P[i]).normalized()
        return P[-1], (P[-1] - P[-2]).normalized()
    return at, L[-1]
def teeth(name, line, widths, up):
    """plain blocks along a ridge, meeting half-way to the other one; up: the lower row (they stand up from the bone)"""
    import bmesh
    at, L = polyline(line); other = polyline(UPPER if up else LOWER)[0]; Lo = polyline(UPPER if up else LOWER)[1]; k = L / sum(w for w, _, _ in widths); bm = bmesh.new()
    for side in (1, -1):
        t = 0
        for i, (w, d, over) in enumerate(widths):
            w *= k; c, tan = at(t + w / 2); t += w; oz = other((t - w / 2) / L * Lo)[0].z; h = (oz - c.z) / 2 + (over if up else -over); tan = Vector((tan.x, tan.y, 0)).normalized(); out = Vector((tan.y, -tan.x, 0)); out = out if out.dot(Vector((c.x, c.y + 128, 0))) > 0 else -out
            z0, z1 = c.z - (2.5 if up else -2.5), c.z + h; r = bmesh.ops.create_cube(bm, size=1); vs = r['verts']
            for v in vs:
                a, b, e = v.co; tip = (e > 0) == up; s = (.86 if i > 3 else .5) if tip else .92; p = c + tan * (a * w * (.96 if tip else .8)) + out * (b * d * s); v.co = Vector((p.x * side, p.y, z1 if tip else z0))
            bmesh.ops.bevel(bm, geom=list({x for v in vs for x in v.link_edges}), offset=min(w, d) * .2, segments=3, profile=.6, affect='EDGES')
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    for f in me.polygons: f.use_smooth = True
    O[name] = put(o, TOOTH); return o
TOOTH = mat('tooth', base=(0.97, 0.96, 0.9), rough=0.22, coat=0.7, emit=(0.95, 0.93, 0.85), estr=0.1)
class Jaw:
    """r, l: where each condyle is from its socket, mm; open: degrees the jaw is turned open about the line through the two condyles"""
    def __init__(s):
        load('mandible', *SKULL); s.R, s.L = Vector((-45, -94.5, 1499)), Vector((43.5, -94.5, 1499))
        teeth('lower teeth', LOWER, [(5, 6, 0), (5.5, 6, 0), (6.8, 7, .8), (7, 8, 1.3), (7, 8.5, 1.5), (10.5, 10, 1.5), (10, 10, 1.5)], True); teeth('upper teeth', UPPER, [(8.5, 7, 1.6), (6.5, 6.5, 1.4), (7.6, 8, 1), (7, 9, 0), (6.8, 9, 0), (10, 11, 0), (9.6, 11, 0)], False)
        s.P = {'chin': (0, -173, 1443), 'under': (0, -163, 1423), 'angR': (-40, -101, 1452), 'angL': (39, -101, 1452), 'corR': (-44.7, -134.7, 1494), 'corL': (43.5, -134.4, 1494), 'ridgeR': (-39, -134, 1465), 'ridgeL': (38, -134, 1465), 'molR': (-31, -139, 1462), 'molL': (30, -139, 1462), 'ramR': (-46, -110, 1475), 'ramL': (45, -110, 1475)}
    def frame(s, a, b, deg):
        x = (b - a).normalized(); z = x.cross(Vector((0, 1, 0))).normalized(); y = z.cross(x); m = Matrix((x, y, z)).transposed().to_4x4(); m.translation = (a + b) / 2; return m @ Matrix.Rotation(math.radians(deg), 4, 'X')
    def pose(s, r=(0, 0, 0), l=None, open=0):
        r, l = V(r), V(r if l is None else l); M = s.frame(s.R + r, s.L + l, open) @ s.frame(s.R, s.L, 0).inverted(); I = Matrix.Identity(4)
        m = {'mandible': M, 'lower teeth': M, 'upper teeth': I, **{n: I for n in SKULL}}
        return m, {**{k: M @ Vector(p) for k, p in s.P.items()}, 'condR': M @ s.R, 'condL': M @ s.L, 'sockR': s.R, 'sockL': s.L}
def jaw_checks(j):
    p0 = j.pose()[1]; o = []
    def say(what, ok, v): o.append('%s %s %s' % ('ok ' if ok else 'BAD', what, tuple(round(x) for x in v)))
    d = j.pose(open=25)[1]['chin'] - p0['chin']; say('open, the chin goes down', d.z < -20, d)
    d = j.pose(r=OUT_JAW, open=OPEN)[1]['condR'] - p0['condR']; say('out, the condyle is in front', d.y < -15, d)
    d = j.pose(r=OUT_JAW, l=(0, 0, 0), open=12)[1]['chin'] - p0['chin']; say('right side out, the chin goes to the left', d.x > 5, d); return o
HELPM = None
def ghost_hand(name, wrist, fore, thumb, fingers, mirror=False, attach=None):
    """an operator's hand in outline, mm on the closed jaw: wrist, forearm, the thumb's joints and each finger's, knuckle first"""
    global HELPM
    if HELPM is None:
        HELPM = shell('helper', .5); q = next(n for n in HELPM.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); q.inputs['Base Color'].default_value = (.5, .7, .95, 1); q.inputs['Emission Color'].default_value = (.4, .6, .95, 1)
    f = (lambda p: (-p[0], p[1], p[2])) if mirror else tuple; J = {'w': f(wrist), 'f': f(fore)}; R = {'w': (21, 15), 'f': (30, 26)}; E = [('f', 'w')]
    pc = tuple(sum(x) / len(fingers) for x in zip(*[g[0] for g in fingers])); J['p'] = f(tuple(lerp(a, b, .55) for a, b in zip(wrist, pc))); R['p'] = (26, 14); E.append(('w', 'p'))
    for i, g in enumerate([thumb] + fingers):
        prev = 'w' if i == 0 else 'p'
        for k, q in enumerate(g): n = '%d%d' % (i, k); J[n] = f(q); r = (10.5 if i == 0 else 9) - .7 * k; R[n] = (r, r); E.append((prev, n)); prev = n
    O[name] = S3['skin_body'](name, J, R, E, HELPM, sub=2); HANDJ[name] = (list(J), [Vector(J[n]) for n in J]); return O[name]
HANDJ = {}
def reach(name, off):
    """moves some joints of a hand, mm: a finger that follows the jaw while the rest of the hand stays"""
    for i, (n, v) in enumerate(zip(*HANDJ[name])): O[name].data.vertices[i].co = v + off.get(n, Vector((0, 0, 0)))
    O[name].data.update()
def head_scene(j, at=(.14, -.62, -.34), cam=(-8.6, -6.4, .5), lens=94, near=((0, -.12, -.02), (-5.6, -1.2, -1.7)), rest=True, org=None, flat=False):
    global ORG
    ORG = (org or j.R).copy(); torso(ORG, seated=not flat, head=False, right_arm=True); X = -ORG.x * K; up = CEIL_S if flat else UP
    if flat: box((X, 1.95, -3.2), (4.9, .5, 9.6), PAD, w=.2); box((X, 1.45, .75), (2.0, .5, 1.5), PAD, w=.2)
    elif rest: box((X, 1.27, .55), (1.3, .3, 1.5), PAD, w=.14)
    at = Vector(at); far = camera('far', at, at + Vector(cam), lens, up); nr = camera('near', near[0], near[1], 215, up); lights(at, up, Vector((-1, 0, 0)) if flat else Vector((-.55, -.85, 0)).normalized()); ring(j.R + Vector((0, 2, 9)), Vector((0, .15, -1)), 10.5, 1.1); return far, nr
def way(s, a, b, c, d=None, dn=-8):
    """a condyle from in front of the ridge to its socket: down (a to b), back under the ridge (b to c), up and home (c to d)"""
    d = d or c + .6; return track(s, [(a, OUT_JAW), (b, (0, -21, dn)), (c, (0, -3, dn)), (d, (0, 0, 0))])
THUMB_IN = [(-46, -214, 1452), (-37, -190, 1466), (-34, -164, 1472), (-38, -139, 1473)]   # over the lower lip, beside the teeth, the pad on the ridge behind the last molar (GJ4)
HOOK = [[(-66, -208, 1438), (-61, -166, 1431), (-55, -132, 1436), (-46, -103, 1444)], [(-62, -212, 1424), (-55, -168, 1417), (-48, -134, 1422), (-38, -108, 1434)], [(-54, -213, 1412), (-45, -172, 1407), (-38, -141, 1411), (-30, -117, 1420)], [(-44, -211, 1403), (-34, -174, 1399), (-27, -147, 1403), (-21, -127, 1411)]]   # outside, under the jaw, hooked round its angle (GJ6)
@method
def jaw_hippo():
    """GJ2, GJ4, GJ6 to GJ9, M35: sitting, the head held steady; thumbs on the ridge beside and behind the last molars, fingers hooked round the angle; one side first: down, then back with the chin tipped up; then the other; it snaps shut"""
    j = Jaw(); far, near = head_scene(j)
    ghost_hand('hand 1', (-68, -250, 1428), (-92, -345, 1400), THUMB_IN, HOOK); ghost_hand('hand 2', (-68, -250, 1428), (-92, -345, 1400), THUMB_IN, HOOK, mirror=True)
    def par(u): s = u * 22; return dict(r=way(s, 6.5, 9, 11.2), l=way(s, 13, 15, 17), open=track(s, [(6.5, OPEN), (9, OPEN + 4), (11.8, 15), (13, 15), (15, 18), (17, 12), (17.8, 11), (19, 0)]))
    def at_(u):
        s = u * 22; m, p = j.pose(**par(u)); q = par(u)['open']; k = track(s, [(1.2, 0), (3.4, 1), (17.2, 1), (18.6, 0)]); H = m['mandible'] @ T(Vector((0, -95 * (1 - k), -26 * (1 - k)))); return {**m, 'hand 1': H, 'hand 2': H}, p
    def arrows(u, p):
        s = u * 22; o = {}
        for a, b, c, d in ((6, 9, 11.4, 'R'), (12.6, 15, 17.2, 'L')):
            q = p['ridge' + d]
            if a <= s < c: o['down'] = [q + Vector((0, -.05, .62)), q + Vector((0, -.05, .02))]
            if b <= s < c: w = p['ram' + d]; o['back'] = [w + Vector((0, -.12, -.06)), w + Vector((0, .6, -.06))]; o['up'] = [p['under'] + Vector((0, -.15, -.75)), p['under'] + Vector((0, -.15, -.12))]
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 22, [(16.4, 0), (17.6, 1)]), ringhome=lambda u: track(u * 22, [(11, 0), (11.8, 1)]), read=None, arrows=arrows, check=lambda: jaw_checks(j))

@method
def jaw_wrist():
    """M22 to M26, GJ11 to GJ13: sitting, you facing; both thumbs under the point of the chin, wrapped fingers on the lower molars; thumbs up and fingers down, both sides alike; then the wrists turn (which way and how far is not printed: drawn to follow the two forces)"""
    j = Jaw(); far, near = head_scene(j)
    F = [[(-37, -214, 1450), (-34, -182, 1470), (-33, -160, 1472), (-32, -140, 1468)], [(-25, -214, 1454), (-23, -184, 1473), (-23, -164, 1473), (-25, -146, 1467)], [(-49, -214, 1440), (-51, -190, 1432), (-46, -196, 1418), (-40, -207, 1420)], [(-57, -218, 1430), (-60, -198, 1422), (-54, -202, 1410), (-47, -211, 1412)]]
    for n, mi in (('hand 1', False), ('hand 2', True)): ghost_hand(n, (-52, -258, 1428), (-78, -352, 1408), [(-40, -236, 1424), (-28, -208, 1414), (-17, -184, 1409), (-9, -164, 1412)], F, mirror=mi)
    def par(u): s = u * 15; w = track(s, [(5, OUT_JAW), (8, (0, -21, -8)), (10.6, (0, -3, -8)), (11.3, (0, 0, 0))]); return dict(r=w, open=track(s, [(5, OPEN), (8, 18), (10.6, 8), (11.4, 7), (12.8, 0)]))
    def at_(u):
        s = u * 15; m, p = j.pose(**par(u)); k = track(s, [(1, 0), (3, 1), (11.3, 1), (12.6, 0)]); H = m['mandible'] @ T(Vector((0, -95 * (1 - k), -30 * (1 - k)))); return {**m, 'hand 1': H, 'hand 2': H}, p
    def arrows(u, p):
        s = u * 15; o = {}
        if 4.6 <= s < 11.3: o['up'] = [p['under'] + Vector((0, .02, -.8)), p['under'] + Vector((0, .02, -.14))]; o['down'] = [p['molR'] + Vector((0, 0, .72)), p['molR'] + Vector((0, 0, .1))]
        if 8 <= s < 11.3: o['turn'] = arc(p['molR'], p['chin'], 'X', 0, -52, 1.5)
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 15, [(10.6, 0), (11.4, 1)]), read=None, arrows=arrows)
@method
def jaw_outside():
    """M27 to M32, GJ16 to GJ18: sitting, you in front; pulling hand (goes in second): thumb on the cheekbone, fingers behind the angle; pushing hand (goes in first): thumb on the coronoid through the cheek, fingers behind the ear; at the same time the angle is pulled forwards and the coronoid pushed backwards"""
    j = Jaw(); far, near = head_scene(j, at=(.3, -.66, -.32), cam=(-5.0, -9.5, 1.1), lens=90)
    ghost_hand('hand 1', (-100, -222, 1448), (-128, -318, 1412), [(-92, -200, 1468), (-82, -184, 1482), (-68, -166, 1491), (-52, -147, 1494)], [[(-90, -164, 1494), (-88, -120, 1502), (-82, -90, 1498), (-70, -71, 1491)], [(-93, -162, 1480), (-90, -116, 1484), (-82, -85, 1480), (-69, -66, 1476)], [(-91, -163, 1466), (-88, -119, 1467), (-79, -88, 1463), (-66, -72, 1462)], [(-87, -165, 1453), (-82, -128, 1452), (-74, -103, 1449), (-63, -87, 1450)]])
    ghost_hand('hand 2', (100, -222, 1440), (128, -318, 1402), [(92, -202, 1466), (83, -188, 1484), (70, -170, 1497), (57, -156, 1503)], [[(90, -168, 1470), (83, -130, 1467), (70, -101, 1463), (50, -89, 1462)], [(90, -168, 1456), (81, -130, 1450), (67, -101, 1449), (47, -89, 1450)], [(86, -170, 1443), (75, -134, 1437), (61, -107, 1437), (44, -95, 1440)], [(79, -172, 1431), (66, -142, 1425), (54, -119, 1425), (40, -106, 1430)]])
    c0 = Vector(j.P['corR']); a0 = Vector(j.P['angL'])
    def par(u): s = u * 15; return dict(r=way(s, 6, 7.6, 9.6, dn=-6), l=track(s, [(6, OUT_JAW), (8, (0, -24, -1)), (10.4, (0, -21, -7)), (11.8, (0, -3, -7)), (12.5, (0, 0, 0))]), open=track(s, [(6, OPEN), (9.6, 17), (10.6, 14), (12.8, 0)]))
    def at_(u):
        s = u * 15; m, p = j.pose(**par(u)); k = track(s, [(1, 0), (3.2, 1), (12.6, 1), (14, 0)]); dc, da = p['corR'] - c0, p['angL'] - a0; h = 1 - track(s, [(9.8, 0), (10.6, 1)])
        reach('hand 1', {'03': dc * h, '02': dc * .6 * h, '01': dc * .3 * h}); reach('hand 2', {'%d%d' % (i, q): da * (.25 * q + .25) for i in (1, 2, 3, 4) for q in (1, 2, 3)})
        return {**m, 'hand 1': T(Vector((-60 * (1 - k), -80 * (1 - k), 0))), 'hand 2': T(Vector((60 * (1 - k), -80 * (1 - k), 0)))}, p
    def arrows(u, p):
        s = u * 15; o = {}
        if 3.2 <= s < 6: o['hold'] = [p['corR'] + Vector((-.07, -.12, 0))]; o['hold2'] = [p['angL'] + Vector((.1, .1, 0))]
        if 6 <= s < 10: q = p['corR'] + Vector((-.1, -.1, .02)); o['push'] = [q + Vector((-.1, -1.0, .04)), q + Vector((-.02, -.12, 0))]; w = p['angL'] + Vector((.14, .1, -.32)); o['pull'] = [w, w + Vector((.1, -1.0, 0))]
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 15, [(11.8, 0), (12.6, 1)]), ringhome=lambda u: track(u * 15, [(9.6, 0), (10.2, 1)]), read=None, arrows=arrows)
@method
def jaw_syringe():
    """M19 to M21, GJ20, GJ21: fully awake; an empty 5 or 10 ml syringe between the back teeth on the affected side; the patient rolls it forwards and back with the teeth until the jaw goes in; the other side usually follows"""
    j = Jaw(); far, near = head_scene(j)
    import bmesh
    bm = bmesh.new(); ax = Vector((-.62, -.78, 0)).normalized(); q = ax.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    for r_, z0, z1 in ((7.2, -14, 52), (11.5, 52, 54.5), (3, 54.5, 74), (8.5, 74, 76.5)): bmesh.ops.create_cone(bm, cap_ends=True, segments=48, radius1=r_, radius2=r_, depth=z1 - z0, matrix=q @ T(Vector((0, 0, (z0 + z1) / 2))))
    for a in range(5): bmesh.ops.create_cone(bm, cap_ends=True, segments=48, radius1=7.35, radius2=7.35, depth=.7, matrix=q @ T(Vector((0, 0, 4 + a * 9))))
    me = bpy.data.meshes.new('tool syringe'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('tool syringe', me); sc.collection.objects.link(o); O['tool syringe'] = put(o, mat('barrel', base=(.62, .82, .95), rough=.15, coat=.6, emit=(.45, .7, .95), estr=.35))
    for f in me.polygons: f.use_smooth = len(f.vertices) == 4
    ROLL = lambda s: math.sin((s - 5) * 2.4) * track(s, [(5, 0), (5.6, 1), (10.4, 1), (11, 0)])
    def par(u): s = u * 14; return dict(r=way(s, 6.5, 8.6, 10.6, dn=-7), l=way(s, 10.8, 11.6, 12.4, dn=-7), open=track(s, [(2.8, OPEN), (4, 17), (6.5, 17), (10.6, 15), (11.6, 15), (13, 0)]) + 1.2 * ROLL(s))
    def at_(u):
        s = u * 14; m, p = j.pose(**par(u)); k = track(s, [(1, 0), (3.6, 1), (11.3, 1), (12.1, 0)]); y = 7 * ROLL(s); c = Vector((-33, -147 + y, (p['molR'].z + 1470) / 2 + .5)); return {**m, 'tool syringe': T(c + ax * ((70 if 0 < k else 6000) * (1 - k))) @ Matrix.Rotation(y / 7.2, 4, ax)}, p
    def arrows(u, p):
        s = u * 14; q = Vector((-33, -147, 1466)) + ax * 46
        return {'updown': [q + Vector((0, 26, 14)), q + Vector((0, -26, 14))]} if 5 <= s < 11 else {}
    A = arrows
    def arrows(u, p): return {k: [BASE @ x for x in v] for k, v in A(u, p).items()}
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 14, [(11.8, 0), (12.5, 1)]), ringhome=lambda u: track(u * 14, [(10.4, 0), (11.2, 1)]), read=None, arrows=arrows)
def ty_jaw(r, l, deg, cam=(-8.2, -5.6, .4), at=(.2, -.45, -.02), lens=112):
    def mk():
        global ORG
        j = Jaw(); ORG = j.R.copy(); ring(j.R + Vector((0, 2, 9)), Vector((0, .15, -1)), 10.5, 1.1)
        def at_(u): k = ease(u); return j.pose(r=tuple(x * k for x in r), l=tuple(x * k for x in l), open=deg * k)
        return ty_out(at_, camera('far', at, Vector(at) + Vector(cam), lens), UP, Vector((-.55, -.85, 0)).normalized())
    return mk
def ty_split():
    """J22, J24: the chin broken, the right half's condyle up and outside the cheekbone's arch"""
    global ORG
    import bmesh
    j = Jaw(); ORG = j.R.copy(); ring(j.R + Vector((0, 2, 9)), Vector((0, .15, -1)), 10.5, 1.1); HALF = {}
    for n in ('mandible', 'lower teeth'):
        src = O[n].data.copy()
        for nm, keep in ((n, 1), ('half ' + n, -1)):
            bm = bmesh.new(); bm.from_mesh(src); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(1.2, 0, 1440), plane_no=(1, 0, .18), clear_outer=keep < 0, clear_inner=keep > 0)
            e = [x for x in bm.edges if x.is_boundary]; bmesh.ops.holes_fill(bm, edges=e, sides=0) if e else None; me = bpy.data.meshes.new(nm); bm.to_mesh(me); bm.free()
            for f in me.polygons: f.use_smooth = True
            if keep > 0: m = O[n].data.materials[0]; O[n].data = me; me.materials.append(m) if not me.materials else None
            else: o = bpy.data.objects.new(nm, me); sc.collection.objects.link(o); O[nm] = put(o, O[n].data.materials[0]); HALF[nm] = 1
    c = Vector((0, -166, 1435))
    def at_(u):
        k = ease(u); m, p = j.pose(); M = T(Vector((-9, 13, 9)) * k) @ about(c, 'Z', 19 * k) @ about(c, 'Y', 4 * k); return {**m, **{n: M for n in HALF}}, {**p, 'condR': M @ j.R}
    at = (.45, -.5, -.12); return ty_out(at_, camera('far', at, Vector(at) + Vector((-3.4, -9.6, .6)), 108), UP, Vector((-.55, -.85, 0)).normalized())
typ('t_ja_both', ty_jaw(OUT_JAW, OUT_JAW, OPEN)); typ('t_ja_one', ty_jaw(OUT_JAW, (0, 0, 0), 13, cam=(-2.2, -10, .3), at=(.45, -.5, -.12), lens=108))   # J1 to J3; J7: the chin away from the side that is out
typ('t_ja_post', ty_jaw((0, 9, -2), (0, 9, -2), 3)); typ('t_ja_lat', ty_split)                                          # J10; J22, J24
typ('t_ja_sup', ty_jaw((0, 1, 14), (0, 0, 0), 6, cam=(-4.6, -9, .2), at=(.4, -.5, -.12), lens=108))                      # J15 to J17: one side, the chin towards it, the back teeth apart on the other
@method
def jaw_flat():
    """J30 to J32, J37, GJ4: the patient flat, the head on a firm cushion; you behind the head, facing the feet; thumbs inside on the ridge beside and behind the last molars, fingers outside round the jaw; one steady push, down (towards the feet) and back (towards the bed) together"""
    j = Jaw(); far, near = head_scene(j, at=(.1, -.5, .02), cam=(-9.6, -4.6, .5), lens=84, flat=True)
    F = [[(-84, -188, 1480), (-72, -182, 1444), (-54, -174, 1424), (-33, -163, 1416)], [(-88, -172, 1476), (-73, -161, 1437), (-56, -149, 1419), (-37, -139, 1415)], [(-88, -154, 1475), (-71, -139, 1438), (-55, -127, 1423), (-40, -119, 1422)], [(-86, -138, 1477), (-69, -121, 1448), (-55, -111, 1437), (-44, -106, 1434)]]
    for n, mi in (('hand 1', False), ('hand 2', True)): ghost_hand(n, (-96, -192, 1562), (-112, -215, 1662), [(-90, -204, 1524), (-60, -208, 1490), (-39, -178, 1476), (-38, -141, 1473)], F, mirror=mi)
    def par(u): s = u * 13; w = track(s, [(5, OUT_JAW), (7.6, (0, -14, -9)), (9.4, (0, -3, -8)), (10, (0, 0, 0))]); return dict(r=w, open=track(s, [(5, OPEN), (7.6, OPEN + 1), (9.4, 13), (10.2, 11), (11.6, 0)]))
    def at_(u):
        s = u * 13; m, p = j.pose(**par(u)); k = track(s, [(1, 0), (3.2, 1), (10, 1), (11.3, 0)]); H = m['mandible'] @ T(Vector((0, -70 * (1 - k), 90 * (1 - k)))); return {**m, 'hand 1': H, 'hand 2': H}, p
    def arrows(u, p):
        s = u * 13; q = p['ridgeR']; return {'push': [q + Vector((0, -.62, .62)), q + Vector((0, -.04, .04))]} if 4.6 <= s < 9.8 else {}
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 13, [(9.4, 0), (10, 1)]), read=None, arrows=arrows)
@method
def jaw_muscle():
    """J46 to J50, J52: sitting upright, the head supported, lower than your shoulders; thumb inside, along the outside of the upper gum back into the pouch between the last upper molar and the cheek; index finger outside, just under the outer end of the cheekbone's arch; press and massage the muscle between them for a few seconds; no push on the jaw"""
    j = Jaw(); far, near = head_scene(j, at=(.14, -.66, -.2), cam=(-7.4, -7.8, .3), lens=94)
    F = [[(-84, -204, 1474), (-88, -168, 1491), (-81, -141, 1493), (-69, -121, 1489)], [(-90, -208, 1460), (-99, -182, 1458), (-92, -186, 1444), (-83, -199, 1444)], [(-87, -212, 1447), (-96, -189, 1442), (-89, -194, 1429), (-80, -206, 1430)], [(-82, -217, 1435), (-90, -197, 1428), (-83, -202, 1417), (-75, -213, 1419)]]
    for n, mi in (('hand 1', False), ('hand 2', True)): ghost_hand(n, (-84, -258, 1436), (-106, -352, 1404), [(-70, -230, 1450), (-50, -204, 1466), (-41, -171, 1475), (-43, -139, 1479)], F, mirror=mi)
    def par(u): s = u * 15; w = track(s, [(9.4, OUT_JAW), (10.6, (0, -19, -7)), (12, (0, -3, -7)), (12.6, (0, 0, 0))]); return dict(r=w, open=track(s, [(9.4, OPEN), (10.6, 21), (12, 13), (13.8, 0)]))
    def at_(u):
        s = u * 15; m, p = j.pose(**par(u)); k = track(s, [(1, 0), (4, 1), (12.6, 1), (14, 0)]); q = track(s, [(4.6, 1), (6, 0)]); w = track(s, [(6.6, 0), (7, 1), (11.6, 1), (12, 0)]); a = s * 5.2
        for n, sg in (('hand 1', 1), ('hand 2', -1)):
            c = Vector((0, 4.5 * math.cos(a), 4.5 * math.sin(a))) * w; reach(n, {'03': c + Vector((-3 * sg * w, 0, 0)), '02': c * .5, '13': c + Vector((5 * sg * w - 26 * sg * q, -8 * q, 0)), '12': c * .6 + Vector((-16 * sg * q, -4 * q, 0)), '11': Vector((-6 * sg * q, 0, 0))})
        H = T(Vector((0, -90 * (1 - k), -14 * (1 - k)))); return {**m, 'hand 1': H, 'hand 2': H}, p
    def arrows(u, p):
        s = u * 15; return {'rub': [BASE @ Vector((-58, -130, 1485))]} if 6.6 <= s < 12 else {}
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 15, [(12, 0), (12.6, 1)]), read=None, arrows=arrows)

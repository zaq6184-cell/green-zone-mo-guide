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
HELPM = None; HELPS = None
def ghost_hand(name, wrist, fore, thumb, fingers, mirror=False, attach=None, strong=False):
    """an operator's hand in outline, mm on the closed jaw: wrist, forearm, the thumb's joints and each finger's, knuckle first"""
    global HELPM
    if HELPM is None:
        HELPM = shell('helper', .5); q = next(n for n in HELPM.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); q.inputs['Base Color'].default_value = (.5, .7, .95, 1); q.inputs['Emission Color'].default_value = (.4, .6, .95, 1)
    if strong:   # a hand that lies on the white skull needs more colour to be seen
        global HELPS
        if HELPS is None:
            HELPS = shell('helper strong', .35); q = next(n for n in HELPS.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); q.inputs['Base Color'].default_value = (.12, .38, .85, 1); q.inputs['Emission Color'].default_value = (.12, .4, .95, 1); q.inputs['Emission Strength'].default_value = .22; next(n for n in HELPS.node_tree.nodes if n.type == 'MATH').inputs[2].default_value = .5
    f = (lambda p: (-p[0], p[1], p[2])) if mirror else tuple; J = {'w': f(wrist), 'f': f(fore)}; R = {'w': (21, 15), 'f': (30, 26)}; E = [('f', 'w')]
    pc = tuple(sum(x) / len(fingers) for x in zip(*[g[0] for g in fingers])); J['p'] = f(tuple(lerp(a, b, .55) for a, b in zip(wrist, pc))); R['p'] = (26, 14); E.append(('w', 'p'))
    for i, g in enumerate([thumb] + fingers):
        prev = 'w' if i == 0 else 'p'
        for k, q in enumerate(g): n = '%d%d' % (i, k); J[n] = f(q); r = (10.5 if i == 0 else 9) - .7 * k; R[n] = (r, r); E.append((prev, n)); prev = n
    O[name] = S3['skin_body'](name, J, R, E, HELPS if strong else HELPM, sub=2); HANDJ[name] = (list(J), [Vector(J[n]) for n in J]); return O[name]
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
# Four more (30 Dec 2026, Krishna: "Add the 4 more method"), each from one paper that is not openly licensed: facts only (sources/edu/jaw-four.md, papers A to D)
AWAY = T(Vector((0, -9000, 0)))   # a hand not in use yet stands out of the picture
CHEEK = [(-104, -196, 1536), (-92, -180, 1519), (-75, -163, 1506), (-53, -148, 1496)]   # the outside thumb, down the cheek onto the coronoid; its fingers over the temple and behind the top of the ear: both as in paper A's photograph (its words give neither)
TEMPLE = [[(-94, -160, 1584), (-86, -132, 1600), (-78, -106, 1602), (-68, -84, 1596)], [(-97, -146, 1574), (-91, -110, 1582), (-83, -80, 1578), (-71, -56, 1568)], [(-98, -136, 1562), (-94, -98, 1564), (-86, -66, 1556), (-73, -44, 1544)], [(-97, -130, 1549), (-94, -96, 1546), (-87, -70, 1537), (-75, -52, 1526)]]
@method
def jaw_same():
    """Paper A (BMJ Case Rep 2009): one side at a time, both hands on it: a thumb inside presses down and, at the same time, a push from outside on the coronoid of the same side goes back and down; then the other side.
    Its photograph is of the patient's left, right hand in and left hand out: drawn on the right and turned over (joint-spec.json, flip). It puts the inside thumb on the biting surface; the guide keeps it on the ridge beside and behind the molars, and says so"""
    j = Jaw(); far, near = head_scene(j, at=(.3, -.6, -.1), cam=(-5.6, -9.0, 1.0), lens=84, rest=False); c0 = {'R': Vector(j.P['corR']), 'L': Vector(j.P['corL'])}
    for d, mi in (('R', False), ('L', True)):
        ghost_hand('hand in ' + d, (-68, -250, 1428), (-92, -345, 1400), THUMB_IN, HOOK, mirror=mi); ghost_hand('hand out ' + d, (-114, -208, 1560), (-150, -296, 1572), CHEEK, TEMPLE, mirror=mi, strong=True)
    def par(u): s = u * 18; return dict(r=way(s, 5.6, 7.4, 8.8), l=way(s, 12.2, 13.8, 15.2), open=track(s, [(5.6, OPEN), (7.4, OPEN - 2), (9.4, 14), (12.2, 14), (13.8, 14), (15.8, 9), (17, 0)]))
    def at_(u):
        s = u * 18; m, p = j.pose(**par(u)); o = {**m}
        for d, a, b in (('R', .8, 9.4), ('L', 10, 16)):
            k = track(s, [(a, 0), (a + 1.8, 1), (b, 1), (b + (.6 if d == 'R' else 1), 0)]); on = a < s < b + 1; sg = -1 if d == 'R' else 1; q = p['cor' + d] - c0[d]
            o['hand in ' + d] = m['mandible'] @ T(Vector((0, -95 * (1 - k), -30 * (1 - k)))) if on else AWAY
            reach('hand out ' + d, {'03': q, '02': q * .6, '01': q * .3}); o['hand out ' + d] = T(Vector((70 * sg * (1 - k), -60 * (1 - k), 20 * (1 - k)))) if on else AWAY
        return o, p
    def arrows(u, p):
        s = u * 18
        for a, b, d, sg in ((5.2, 9, 'R', -1), (11.8, 15.4, 'L', 1)):
            if a <= s < b: q = p['ridge' + d]; c = p['cor' + d] + Vector((.1 * sg, 0, .02)); return {'down': [q + Vector((0, -.08, .66)), q + Vector((0, -.08, .04))], 'push': [c + Vector((.06 * sg, -.86, .4)), c + Vector((0, -.08, .02))]}
        return {}
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 18, [(14.4, 0), (15.4, 1)]), ringhome=lambda u: track(u * 18, [(8.6, 0), (9.4, 1)]), read=None, arrows=arrows, check=lambda: jaw_checks(j))
@method
def jaw_lever():
    """Paper B (West China J Stomatol 2019): one side at a time. Paper B prints the patient's left; it is drawn on the right and the film is turned over (joint-spec.json, flip), so what is seen is the left, with the hands as printed.
    Inside hand: thumb on the back molars or the pad behind them, index and middle finger curled round the jaw and chin. Outside hand: thumb tip on the condyle, under the cheekbone's arch, fingers spread over the crown and back of the head.
    The inside hand rocks the jaw till nothing resists, the outside thumb only feeling; then the inside thumb is the pivot, pressing down while the fingers lift the chin; the condyle drops and starts back: the outside thumb presses, only to hold it there; the inside thumb slides to the groove between cheek and gum, the chin is pushed gently back and the patient gently closes"""
    j = Jaw(); far, near = head_scene(j, at=(.14, -.42, .05), cam=(-8.4, -7.0, .9), lens=78); c0 = Vector(j.R)
    # Drawn on the right and turned over, so here the inside hand is a right one and the outside hand a left one (the second reader, 30 Dec 2026: they had been the other way round). From the paper's photograph:
    # palm up under the jaw, the first two fingers wrapped round from the chin to the jaw's outer edge; the outside hand comes from behind the head, its fingers forwards over the crown, its thumb down to the condyle
    ghost_hand('hand 1', (8, -282, 1412), (-26, -378, 1388), [(4, -244, 1438), (-10, -208, 1458), (-25, -172, 1470), (-37, -141, 1474)], [[(4, -204, 1408), (-12, -172, 1408), (-32, -148, 1412), (-49, -134, 1434)], [(-6, -218, 1407), (-22, -190, 1404), (-36, -166, 1410), (-38, -155, 1424)], [(-16, -230, 1407), (-34, -210, 1400), (-42, -194, 1404), (-41, -184, 1414)], [(-26, -240, 1408), (-42, -226, 1401), (-50, -214, 1404), (-50, -205, 1412)]])
    ghost_hand('hand 2', (-94, 18, 1560), (-128, 110, 1580), [(-92, -16, 1546), (-86, -54, 1530), (-74, -90, 1508), (-60, -116, 1498)], [[(-86, -66, 1570), (-80, -104, 1586), (-58, -130, 1601), (-44, -146, 1609)], [(-84, -56, 1584), (-74, -94, 1604), (-53, -118, 1617), (-36, -134, 1623)], [(-80, -48, 1597), (-64, -82, 1618), (-44, -104, 1630), (-26, -118, 1635)], [(-72, -42, 1608), (-57, -70, 1627), (-40, -88, 1636), (-26, -99, 1641)]], strong=True)
    SW = lambda s: math.sin((s - 3.8) * 3.4) * track(s, [(3.8, 0), (4.2, 1), (7, 1), (7.4, 0)])
    def par(u): s = u * 18; return dict(r=track(s, [(7.6, OUT_JAW), (10.4, (0, -21, -8)), (13, (0, -3, -7)), (13.6, (0, 0, 0))]), l=(0, 0, 0), open=track(s, [(7.6, 13), (10.4, 5), (13, 4), (15, 0)]) + 3.5 * SW(s))
    def at_(u):
        s = u * 18; m, p = j.pose(**par(u)); k = track(s, [(1, 0), (3.4, 1), (13.8, 1), (15.4, 0)]); q = p['condR'] - c0 - Vector(OUT_JAW); y = track(s, [(10.4, 0), (11.6, 1)])
        reach('hand 1', {'03': Vector((-13, 3, 2)) * y, '02': Vector((-10, 2, 1)) * y}); reach('hand 2', {'03': q, '02': q * .55, '01': q * .25})
        return {**m, 'hand 1': m['mandible'] @ T(Vector((0, -95 * (1 - k), -28 * (1 - k)))), 'hand 2': T(Vector((-90 * (1 - k), 30 * (1 - k), 0)))}, p
    def arrows(u, p):
        s = u * 18; q = p['ridgeR']; ch = p['under']
        if 3.8 <= s < 7.2: return {'updown': [ch + Vector((-.1, -.4, .3)), ch + Vector((-.1, -.4, -.45))]}
        if 7.4 <= s < 10.4: return {'down': [q + Vector((0, -.05, .64)), q + Vector((0, -.05, .04))], 'up': [ch + Vector((0, -.12, -.78)), ch + Vector((0, -.12, -.12))]}
        if 10.4 <= s < 13.6: c = p['condR'] + Vector((-.16, 0, 0)); return {'hold': [c], 'back': [p['chin'] + Vector((0, -.8, 0)), p['chin'] + Vector((0, -.12, 0))]}
        return {}
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 18, [(13, 0), (13.6, 1)]), read=None, arrows=arrows)
@method
def jaw_steady():
    """Paper C (J Man Manip Ther 2020): sitting, you in front; thumbs behind the last lower molars, not on them; a gentle push down and back at 45 degrees that never changes, 1 to 2 minutes; the patient opens and closes up to 5 times, then moves the jaw side to side up to 5 times"""
    j = Jaw(); far, near = head_scene(j, cam=(-10.2, -3.4, .5), rest=False); W = 20
    ghost_hand('hand 1', (-68, -250, 1428), (-92, -345, 1400), THUMB_IN, HOOK); ghost_hand('hand 2', (-68, -250, 1428), (-92, -345, 1400), THUMB_IN, HOOK, mirror=True)
    OC = lambda s: math.sin((s - 6.4) * 3.6) * track(s, [(6.4, 0), (6.9, 1), (10.8, 1), (11.4, 0)]); SS_ = lambda s: math.sin((s - 11.6) * 3.6) * track(s, [(11.6, 0), (12.1, 1), (15.4, 1), (16, 0)])
    def par(u):
        s = u * W; w = Vector(track(s, [(4.4, OUT_JAW), (16, (0, -20, -3)), (17, (0, -3, -7)), (17.6, (0, 0, 0))])); d = Vector((0, 3.4, 0)) * SS_(s); return dict(r=w + d, l=w - d, open=track(s, [(16, OPEN - 2), (17, 13), (17.8, 11), (19.2, 0)]) + 4.5 * OC(s))
    def at_(u):
        s = u * W; m, p = j.pose(**par(u)); k = track(s, [(1.2, 0), (3.6, 1), (17.4, 1), (18.8, 0)]); H = m['mandible'] @ T(Vector((0, -95 * (1 - k), -26 * (1 - k)))); return {**m, 'hand 1': H, 'hand 2': H}, p
    def arrows(u, p):
        s = u * W; o = {}; q = p['ridgeR']; d = Vector((0, 1, -1)).normalized()
        if 4.2 <= s < 17.4: o['push'] = [q - d * .92, q - d * .06]
        if 6.4 <= s < 11.4: c = p['under'] + Vector((-.05, -.5, .2)); o['updown'] = [c + Vector((0, 0, .34)), c + Vector((0, 0, -.42))]
        if 11.6 <= s < 16: c = p['chin'] + Vector((0, -.3, -.02)); o['side'] = [c + Vector((-1.05, 0, 0)), c + Vector((1.05, 0, 0))]   # seen almost end on, so drawn long
        return o
    def ck():
        d = Vector((0, 1, -1)); return ['%s the push is %.0f degrees down from straight back' % ('ok ' if abs(math.degrees(math.atan2(-d.z, d.y)) - 45) < 1 else 'BAD', math.degrees(math.atan2(-d.z, d.y)))]
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * W, [(17, 0), (17.6, 1)]), read=None, arrows=arrows, check=ck)
@method
def jaw_head():
    """Paper D (BMC Oral Health 2026): sitting, facing you; thumbs far back on the ridge outside the molars; the patient opens the mouth and raises the head while your thumbs pull gently and steadily down, then closes the mouth and lowers the head. Only the paper's summary keeps the pull on in the second step, so the picture says that when to ease off is not printed; no backward push is printed, so none is drawn"""
    j = Jaw(); far, near = head_scene(j, at=(.14, -.6, -.2), cam=(-10.2, -3.6, .5), lens=84, rest=False); W = 15; NECK = Vector((0, -66, 1468)); n0 = Vector((0, .15, -1)); r0 = j.R + Vector((0, 2, 9))
    ghost_hand('hand 1', (-68, -250, 1428), (-92, -345, 1400), THUMB_IN, HOOK); ghost_hand('hand 2', (-68, -250, 1428), (-92, -345, 1400), THUMB_IN, HOOK, mirror=True)
    def tip(u): return track(u * W, [(4.4, 0), (7.8, -13), (8.4, -13), (12.6, 12), (13.4, 12), (14.8, 0)])
    def par(u): s = u * W; return dict(r=track(s, [(4.4, OUT_JAW), (7.8, (0, -20, -6)), (8.6, (0, -20, -8)), (11.2, (0, -3, -7)), (11.9, (0, 0, 0))]), open=track(s, [(4.4, OPEN - 4), (7.8, OPEN + 7), (8.4, OPEN + 7), (11.9, 7), (13, 0)]))
    def at_(u):
        s = u * W; m, p = j.pose(**par(u)); G = about(NECK, 'X', tip(u)); k = track(s, [(1.2, 0), (3.6, 1), (12, 1), (13.2, 0)]); H = G @ m['mandible'] @ T(Vector((0, -95 * (1 - k), -26 * (1 - k))))
        return {**{n: G @ M for n, M in m.items()}, 'hand 1': H, 'hand 2': H}, {**{n: G @ v for n, v in p.items()}, 'brow': G @ Vector((0, -178, 1562)), 'crown': G @ Vector((-20, -90, 1652))}
    def arrows(u, p):
        s = u * W; o = {}; q = p['ridgeR']; N = BASE @ NECK
        if 4.2 <= s < 11.9: o['down'] = [q + Vector((0, -.05, .62)), q + Vector((0, -.05, .02))]
        if 4.4 <= s < 7.9: o['raise'] = arc(N, p['brow'], 'X', 0, -26, 1.16)
        if 8.4 <= s < 12.6: o['lower'] = arc(N, p['brow'], 'X', 0, 26, 1.16)
        return o
    return dict(at=at_, far=far, near=near, follow='sockR', ringat=lambda u, p: (about(NECK, 'X', tip(u)) @ r0, about(NECK, 'X', tip(u)).to_3x3() @ n0), home=lambda u: track(u * W, [(11.2, 0), (11.9, 1)]), read=None, arrows=arrows)

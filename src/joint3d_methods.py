# The methods for joint3d.py, run inside it. Each is one source's order of movements; u runs 0 to 1 over the film. A number that a source prints is
# in the comment beside it, with its row in sources/edu/; the rest is drawn small and named on the page as not printed.
# S: seconds of the film, for the page's captions; STEPS on the page start at the same moments.
OUT_ANT = (14, -24, -30)   # the ball in front of its socket and below the coracoid: a direction, not a measurement
OUT_HIP = (-8, 26, 34)     # behind and above the socket (H16)
def fade(o, k): return tuple(x * (1 - k) for x in o)
UP, DOWN = Vector((0, 0, 1)), Vector((0, 0, -1)); CEIL_S = Vector((0, -1, 0)); CEIL_P = Vector((0, 1, 0))
def label_box(size, loc, m, w=.08): box(loc, size, m, w=w)

# ---------- the shoulder, on the back ----------
def supine_shoulder(tilt=38, dist=17.2, at=(-2.0, 0, -1.65), near=((.12, 0, -.14), (-.55, -4.6, -.35)), side=0):
    global ORG
    a = Arm(); ORG = a.C.copy(); torso(ORG); box((-ORG.x * K, 2.0, -1.6), (4.9, 0.5, 11.6), PAD, w=0.3)
    t = math.radians(tilt); s_ = math.radians(side); at = Vector(at)  # tilt: down from straight above towards the feet; side: round to the patient's right
    far = camera('far', at, at + dist * Vector((-math.sin(t) * math.sin(s_), -math.cos(t), -math.sin(t) * math.cos(s_))), 50, CEIL_S if side else (0, 0, 1)); nr = camera('near', near[0], near[1], 70)
    lights(at, Vector((0, 0, 1)), Vector((0, -1, 0))); ring(a.G + a.GN * 5, a.GN, 21); return a, far, nr
def arm_checks(a):
    """the directions the poses rely on, in the patient's own terms"""
    p0 = a.pose()[1]; out = []
    def say(what, ok, v): out.append('%s %s %s' % ('ok ' if ok else 'BAD', what, tuple(round(x) for x in v)))
    q = a.pose(elbow=90)[1]; d = q['wrist'] - q['elbow']; say('elbow bends forward', d.y < -150 and abs(d.z) < 90, d)
    q = a.pose(elbow=90, er=80)[1]; d = q['wrist'] - q['elbow']; say('turned out, the forearm goes to the outer side', d.x < -150, d)
    q = a.pose(elbow=90, er=-80)[1]; d = q['wrist'] - q['elbow']; say('turned in, across the body', d.x > 150, d)
    q = a.pose(flex=90)[1]; d = q['elbow'] - q['head']; say('flexed, the arm points forward', d.y < -200, d)
    q = a.pose(abd=90)[1]; d = q['elbow'] - q['head']; say('abducted, the arm points out', d.x < -200, d)
    q = a.pose(scap=15)[1]; d = q['tip'] - p0['tip']; say('the blade tip goes to the spine', d.x > 10, d)
    m0, m9 = a.pose(elbow=90)[0], a.pose(elbow=90, pron=90)[0]; n = next(x for x in HANDB if 'thumb' in x and 'distal' in x); c = V(verts0(n).mean(0)); w = a.pose(elbow=90)[1]['wrist']
    say('palm up at the start: the thumb is on the outer side', (m0[n] @ c - w).x < -15, m0[n] @ c - w); say('turned half-way to palm down: the thumb is on top', (m9[n] @ c - w).z > 15, m9[n] @ c - w)
    return out
def verts0(n): return np.array([tuple(v.co) for v in O[n].data.vertices])

@method
def fares():
    """S1 to S6, LT1 to LT3: supine, the arm starting beside the body; hold the wrist, traction with small up and down movements throughout; slowly abduct; at 90 turn outward; usually in by 120"""
    a, far, near = supine_shoulder()
    def par(u):
        s = u * 23; b = 6 * math.sin(s * math.pi * .75) * max(0, min(1, s, (21.5 - s) / 1.5))
        return dict(abd=track(s, [(3, a.ABD0), (13, 90), (17, 90), (22, 120)]), flex=b, er=track(s, [(13, 0), (17, 70)]), head=fade(OUT_ANT, track(s, [(19.5, 0), (22, 1)])))
    def arrows(u, p):
        s = u * 23; d = (p['hand'] - p['elbow']); o = {}
        if s < 1: o['hold'] = [p['wrist']]
        if 1 <= s < 21.5: o['pull'] = pull(p['hand'], d, .2, .95)
        if 1 <= s < 3.4: o['updown'] = [p['wrist'] + Vector((-.6, .65, 0)), p['wrist'] + Vector((-.6, -.65, 0))]
        if 3.4 <= s < 13 or 17 <= s < 21.5: o['move'] = arc(p['head'], p['elbow'], 'Y', 6, 26, 1.06)
        if 13 <= s < 17: o['turn'] = turn(p['mid'], p['wrist'] - p['elbow'], .5, Vector((0, -1, -.6)), 200)
        return o
    return dict(at=lambda u: a.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 23, [(19.5, 0), (22, 1)]), read=lambda u: par(u)['abd'], arrows=arrows, check=lambda: arm_checks(a))

@method
def kocher():
    """S40 to S44 (J-FOUR): supine; elbow 90, arm against the body, hold wrist and point of the elbow; turn out slowly to 70 to 85 until it resists; lift forward as far as possible; turn in, hand to the other shoulder. No traction"""
    a, far, near = supine_shoulder(tilt=62, side=48, dist=15.8, at=(-.8, -.9, -1.3))
    def par(u):
        s = u * 20; return dict(abd=a.ABD0, elbow=90, er=track(s, [(2.5, 0), (9, 80), (13.5, 80), (18, -75)]), flex=track(s, [(9, 0), (13.5, 50), (18, 42)]), head=fade(OUT_ANT, track(s, [(14.5, 0), (17.5, 1)])))
    def arrows(u, p):
        s = u * 20; o = {}
        if s < 2.5: o['hold'] = [p['wrist']]; o['hold2'] = [p['olec']]
        ax = (p['elbow'] - p['head']).normalized()
        if 2.5 <= s < 9: o['turn'] = arc(p['elbow'], p['wrist'], ax, 4, 34, 1.1)
        if 9 <= s < 13.5: o['move'] = arc(p['head'], p['elbow'], 'X', -5, -32, 1.12)
        if 13.5 <= s < 18: o['turn'] = arc(p['elbow'], p['wrist'], ax, -4, -44, 1.1)
        return o
    return dict(at=lambda u: a.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 20, [(14.5, 0), (17.5, 1)]), read=lambda u: abs(par(u)['er']) if u * 20 < 9.2 else None, arrows=arrows)

@method
def extrot():
    """G23 to G31 (T-JAN, the hands and the 20 from T-BAT), S36: supine; arm to the side of the chest, elbow 90, shoulder 20 forward; one hand on the elbow keeps it there, the other holds the wrist; no pull; turn out in
    steps, stopping for pain or spasm; it goes in between 70 and 110, before the coronal plane; turn back in across the chest"""
    a, far, near = supine_shoulder(tilt=62, side=48, dist=15.4, at=(-.8, -.9, -1.3))
    def par(u):
        s = u * 20; return dict(abd=a.ABD0, elbow=90, flex=20, er=track(s, [(3, 0), (7, 38), (9.5, 38), (14, 88), (15.5, 88), (20, -70)]), head=fade(OUT_ANT, track(s, [(11.8, 0), (14, 1)])))
    def arrows(u, p):
        s = u * 20; o = {}; ax = (p['elbow'] - p['head']).normalized()
        if s < 3 or 7 <= s < 9.5: o['hold'] = [p['wrist']]; o['hold2'] = [p['olec']]
        if 3 <= s < 7 or 9.5 <= s < 14: o['turn'] = arc(p['elbow'], p['wrist'], ax, 4, 34, 1.1)
        if s >= 15.5: o['turn'] = arc(p['elbow'], p['wrist'], ax, -4, -34, 1.1)
        return o
    return dict(at=lambda u: a.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 20, [(11.8, 0), (14, 1)]), read=lambda u: par(u)['er'] if u * 20 < 15.6 else None, arrows=arrows)
@method
def milch():
    """G42 to G46 (T-BRA): sitting, the arm straight, turned out, a little out and forward; a thumb in the armpit stops the head sliding inwards; no pull, the arm kept at its length; slowly out and up; often in at 140 to 160; on to 180, then down in front"""
    a, far, near = seated_shoulder(at=(-1.0, -.9, .75), cam=(-8.6, -20.8, 2.9))
    q0 = a.pose(abd=178, elbow=0, er=85)[0]['right humerus'].to_quaternion(); q1 = a.pose(flex=90, abd=14, elbow=0, er=10)[0]['right humerus'].to_quaternion(); q2 = a.pose(flex=8, elbow=0)[0]['right humerus'].to_quaternion()
    def par(u):
        s = u * 21; d = dict(abd=track(s, [(2, 22), (12.5, 152), (15.5, 178)]), flex=track(s, [(2, 18), (12.5, 0)]), er=85, elbow=0, head=fade(OUT_ANT, track(s, [(10, 0), (12.5, 1)])))
        if s > 15.5: k = (s - 15.5) / 5.5 * 2; d['rot'] = q0.slerp(q1, ease(k)) if k < 1 else q1.slerp(q2, ease(k - 1))
        return d
    def arrows(u, p):
        s = u * 21; o = {}
        if s < 12.5: o['press'] = [p['head'] + Vector((-.1, -.2, -.42))]
        if 2 <= s < 15.5: o['move'] = arc(p['head'], p['elbow'], 'Y', 6, 28, 1.06)
        if s >= 16: o['move'] = arc(p['head'], p['elbow'], 'X', 6, 30, 1.1)
        return o
    return dict(at=lambda u: a.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 21, [(10, 0), (12.5, 1)]), read=lambda u: par(u)['abd'] if u * 21 < 15.6 else None, arrows=arrows)
def strap(pts, r=.09, m=None):
    c = bpy.data.curves.new('strap', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 4; s = c.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1)
    for b, q in zip(s.bezier_points, pts): b.co = q; b.handle_left_type = b.handle_right_type = 'AUTO'
    o = bpy.data.objects.new('strap', c); sc.collection.objects.link(o); o.data.materials.append(m or CLOTH); return o
CLOTH = mat('cloth', base=(.62, .68, .66), rough=.9); IRON = mat('iron', base=(.09, .11, .12), rough=.45)

@method
def traction():
    """G55, G56 (T-BAT): supine; a sheet round the chest, an assistant pulls it the other way; the arm 90 out; hold the wrist and pull along the arm, building up slowly, with small turns in and out"""
    a, far, near = supine_shoulder(at=(-1.5, 0, -.8), dist=19.2); X = -ORG.x * K; z = -1.05
    strap([(X + 3.7, -.1, z + .9), (X + 1.5, -.75, z + .35), (X, -1.35, z + .1), (X - 1.25, -.75, z), (X - 1.55, .1, z), (X - 1.0, .9, z), (X, 1.2, z + .1), (X + 1.4, .75, z + .35), (X + 3.7, .1, z + .9)], .1)
    def par(u):
        s = u * 16; k = track(s, [(4, 0), (10, 1)]); h = track(s, [(11, 0), (14.5, 1)]); w = 9 * math.sin((s - 6) * 1.5) * (1 if 6 <= s <= 14.4 else 0)
        return dict(abd=90, elbow=0, er=w, head=tuple(x + y * k * (1 - h) for x, y in zip(fade(OUT_ANT, h), (-12, 0, 0))))
    def arrows(u, p):
        s = u * 16; o = {}; d = p['wrist'] - p['head']
        if s < 4: o['hold'] = [p['wrist']]
        if 2 <= s < 14.5: o['counter'] = [Vector((X + 2.5, -.3, z + .6)), Vector((X + 3.6, -.3, z + .9))]
        if 4 <= s < 14.5: o['pull'] = pull(p['hand'], d, .2, 1.1)
        if 6 <= s < 14.5: o['turn'] = turn(p['mid'], d, .5, Vector((0, -1, -.6)), 170)
        return o
    return dict(at=lambda u: a.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 16, [(11, 0), (14.5, 1)]), read=None, arrows=arrows)
@method
def spaso():
    """G49 to G53 (T-REZ; the hold from J-FOUR, S30): supine; hold the wrist or lower forearm, lift the arm straight up, 90 to the bed, elbow straight; the pull lifts the shoulder blade off the bed; hold it until the blade settles
    back; then turn gently out; a clunk (S32)"""
    global ORG
    a = Arm(); ORG = a.C.copy(); torso(ORG); box((-ORG.x * K, 2.0, -1.6), (4.9, 0.5, 11.6), PAD, w=0.3); at = Vector((.6, -3.3, -1.0))
    far = camera('far', at, at + Vector((-17.5, -6.0, -4.5)), 50, CEIL_S); near = camera('near', (.1, 0, -.14), (-3.2, -3.0, -1.2), 70, CEIL_S); lights(at, CEIL_S, Vector((-1, 0, 0))); ring(a.G + a.GN * 5, a.GN, 21)
    def par(u): s = u * 18; return dict(abd=a.ABD0, elbow=0, flex=track(s, [(1.5, 0), (6, 90)]), er=track(s, [(12.5, 0), (15, 25)]), head=fade(OUT_ANT, track(s, [(14, 0), (16.5, 1)])))
    def up(u): return (0, -16 * track(u * 18, [(6, 0), (8, 1), (9, 1), (12.5, 0)]), 0)
    def arrows(u, p):
        s = u * 18; o = {}
        if s < 1.5: o['hold'] = [p['wrist']]
        if 1.5 <= s < 6: o['move'] = arc(p['head'], p['elbow'], 'X', -6, -30, 1.1)
        if 6 <= s < 16.5: o['pull'] = pull(p['hand'], p['hand'] - p['elbow'], .2, 1.1)
        if 12.5 <= s < 15.5: o['turn'] = turn(p['mid'], p['wrist'] - p['elbow'], .5, Vector((-1, 0, -.6)), 160)
        return o
    return dict(at=lambda u: shift(*a.pose(**par(u)), up(u)), far=far, near=near, home=lambda u: track(u * 18, [(14, 0), (16.5, 1)]), read=None, arrows=arrows, ringat=lambda u, _: (a.G + a.GN * 5 + V(up(u)), a.GN))
# ---------- the shoulder, face down ----------
def prone_shoulder(cam=(-12.5, 10.5, -5.5), at=(.55, -2.0, -1.0)):
    global ORG
    a = Arm(); ORG = a.C.copy(); torso(ORG); floor((0, -10.5, 0), (math.radians(-90), 0, 0)); X = -ORG.x * K; box((X + .42, -2.15, -1.6), (3.75, 0.45, 11.6), PAD, w=0.25)
    at = Vector(at); far = camera('far', at, at + Vector(cam), 50, CEIL_P); near = camera('near', (.1, -.05, -.14), (-3.6, -.4, 3.4), 70, CEIL_P); lights(at, CEIL_P, Vector((-1, 0, 0))); ring(a.G + a.GN * 5, a.GN, 21); return a, far, near
@method
def stimson():
    """S48 to S50, shoulder.md row 79: face down, the shoulder at the edge; the arm hangs at right angles to the body; 5 kg on the arm (the wrist, from WikEM's drawing) for 20 to 30 minutes; then scapular manipulation or gentle turning"""
    a, far, near = prone_shoulder(); w = a.pose(flex=90, elbow=0)[1]['wrist']; q = (w - ORG) * K; loop = strap([q + Vector((.3, 0, 0)), q + Vector((0, 0, .3)), q + Vector((-.3, 0, 0)), q + Vector((0, 0, -.3)), q + Vector((.3, 0, 0))], .07)
    W = [loop, strap([q + Vector((.42, 0, 0)), q + Vector((.42, -1.4, 0)), q + Vector((0, -2.5, 0))], .05), strap([q + Vector((-.42, 0, 0)), q + Vector((-.42, -1.4, 0)), q + Vector((0, -2.5, 0))], .05)]; bpy.ops.mesh.primitive_cylinder_add(radius=.62, depth=.75, location=q + Vector((0, -2.9, 0)), rotation=(math.radians(90), 0, 0)); W.append(put(bpy.context.object, IRON) or bpy.context.object); W0 = [(o, o.location.copy()) for o in W]
    def par(u):
        s = u * 14; return dict(flex=90, elbow=0, er=12 * math.sin((s - 8) * math.pi) * (1 if 8 <= s <= 11 else 0), head=fade(OUT_ANT, track(s, [(11.2, 0), (12.8, 1)])))
    def at_(u):  # once the muscles have let go, the weight comes off (G81)
        for o, v in W0: o.location = v + Vector((0, -60 if u * 14 >= 11 else 0, 0))
        return a.pose(**par(u))
    def arrows(u, p):
        s = u * 14; o = {}
        if 2 <= s < 11: o['pull'] = pull(p['wrist'] + Vector((-.95, 0, 0)), Vector((0, -1, 0)), .2, 1.5)
        if 8 <= s < 11: o['turn'] = turn(p['upper'], p['elbow'] - p['head'], .55, Vector((-1, 0, -.6)), 170)
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 14, [(11.2, 0), (12.8, 1)]), read=None, arrows=arrows)
@method
def scapular():
    """S47, S50, shoulder.md row 78: WikEM offers it on the Stimson position: fingers steady the top of the shoulder, thumbs push the lower tip of the blade towards the spine and the back"""
    a, far, near = prone_shoulder(cam=(-7.5, 15.5, -4.5), at=(.75, -.5, -1.2))
    def par(u):
        s = u * 14; k = track(s, [(4, 0), (9, 1), (12, 1), (14, .3)]); return dict(flex=90, elbow=0, scap=16 * k, head=fade(OUT_ANT, track(s, [(7.5, 0), (10.5, 1)])))
    def arrows(u, p):
        s = u * 14; o = {}
        if 2 <= s < 10.5: o['hold'] = [Vector((.35, .55, .75))]; o['pull'] = [p['wrist'] + (p['wrist'] - p['elbow']).normalized() * x for x in (.95, 1.75)]
        if 4 <= s < 10.5: o['push'] = [p['tip'] + Vector((-1.15, .35, -.1)), p['tip'] + Vector((-.12, .35, 0))]
        return o
    return dict(at=lambda u: a.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 14, [(7.5, 0), (10.5, 1)]), read=None, arrows=arrows)

# ---------- the shoulder, sitting ----------
def seated_shoulder(at=(-.1, -.9, -1.5), cam=(-9.5, -11.5, 3.2)):
    global ORG
    a = Arm(); ORG = a.C.copy(); torso(ORG, seated=True); X, Z = -ORG.x * K, -ORG.z * K; floor((0, 0, Z + 4.0), (0, 0, 0)); box((X, -1.0, Z + 7.45), (3.6, 3.6, .35), PAD, w=.15); box((X, 1.05, Z + 10.3), (3.2, .3, 3.6), PAD, w=.15)
    for sx in (-1.5, 1.5):
        for y in (-2.5, .7): box((X + sx, y, Z + 5.6), (.22, .22, 3.3), PAD, w=.05)
    at = Vector(at); far = camera('far', at, at + Vector(cam), 50); near = camera('near', (.12, 0, -.14), (-1.6, -4.3, .5), 70); lights(at, UP, Vector((-.6, -.8, 0)).normalized()); ring(a.G + a.GN * 5, a.GN, 21); return a, far, near
@method
def cunningham():
    """S7 to S15 (LITFL): seated, no arm rests; arm at the side pointing straight down, elbow 90, forearm level and forward; the weight of your forearm straight down; knead trapezius, deltoid, then biceps; it goes in with no clunk"""
    a, far, near = seated_shoulder()
    def par(u):
        s = u * 18; k = track(s, [(2, 0), (4, 1)]); return dict(abd=track(s, [(1, 12), (3.5, 2)]), elbow=90, head=tuple(x + y for x, y in zip(fade(OUT_ANT, track(s, [(13, 0), (16.5, 1)])), (0, 0, -3 * k * (1 - track(s, [(13, 0), (16.5, 1)]))))))
    def arrows(u, p):
        s = u * 18; o = {}
        if 3.5 <= s < 16.5: o['pull'] = pull(p['mid'] + Vector((0, .5, -.35)), DOWN, .1, 1.0)
        if 6 <= s < 8: o['rub'] = [Vector((.55, .15, .85))]
        if 8 <= s < 10: o['rub'] = [p['head'] + Vector((-.38, 0, .05))]
        if 10 <= s < 16: o['rub'] = [p['upper'] + Vector((-.05, -.35, 0))]
        return o
    return dict(at=lambda u: a.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 18, [(13, 0), (16.5, 1)]), read=None, arrows=arrows)

# ---------- the elbow ----------
OUT_ELB = (0, 24, 17)      # radius and ulna behind and above the end of the humerus (E27)
ELB_PATH = [(0, OUT_ELB), (1, (0, 23, -9)), (2, (0, 5, -10)), (3, (0, 0, 0))]
ARMONLY = ('right humerus', 'right radius', 'right ulna')
def arm_only(a, m): return {n: M for n, M in m.items() if n in ARMONLY or n in HANDB}
@method
def elbow_lever():
    """E32, E33 (RCEM, Fig A and B): elbow bent to 60, forearm palm down: pull on the forearm, counter-pull on the lower humerus; keep pulling and lever the olecranon forwards"""
    global ORG
    a = Arm(); ORG = a.E.copy(); at = Vector((0, -1.0, .15)); far = camera('far', at, at + Vector((-10.5, -3.2, 1.6)), 50); near = camera('near', (0, -.02, .02), (-5.2, -.9, .7), 80); lights(at, UP, Vector((-1, 0, 0)))
    def par(u): s = u * 14; return dict(abd=a.ABD0, elbow=60, pron=PALM_DOWN, forearm_off=track(s, [(4, OUT_ELB), (7.5, ELB_PATH[1][1]), (10, ELB_PATH[2][1]), (11.5, (0, 0, 0))]))
    def at_(u): m, p = a.pose(**par(u)); return arm_only(a, m), p
    def arrows(u, p):
        s = u * 14; o = {}; d = p['wrist'] - p['elbow']
        if s < 2: o['hold'] = [p['wrist']]; o['hold2'] = [p['upper'] * .35 + p['elbow'] * .65]
        if 2 <= s < 11.5: o['pull'] = pull(p['hand'], d, .1, .95); q = p['elbow'] * .7 + p['upper'] * .3 + Vector((0, -.45, 0)); o['counter'] = [q, q + (p['head'] - p['elbow']).normalized() * .95]
        if 7 <= s < 11.5: o['push'] = [p['olec'] + Vector((0, 1.15, .1)), p['olec'] + Vector((0, .2, 0))]
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 14, [(10, 0), (11.5, 1)]), read=None, arrows=arrows, check=lambda: elbow_checks(a))
def elbow_checks(a):
    out = []; p = a.pose(elbow=0)[1]; d = (p['wrist'] - p['elbow']); s = (p['elbow'] - p['head']); sag = math.degrees(math.atan2(-d.y, -d.z) - math.atan2(-s.y, -s.z)); out.append('%s straight means straight: %.1f degrees from the shaft, seen from the side' % ('ok ' if abs(sag) < 4 else 'BAD', sag))
    for e in (60, 90): p = a.pose(elbow=e)[1]; v = math.degrees((p['wrist'] - p['elbow']).angle(p['elbow'] - p['head'])); out.append('%s elbow %d drawn at %.0f' % ('ok ' if abs(v - e) < 8 else 'BAD', e, v))
    return out
@method
def elbow_up():
    """EG18 (J-5721315), EG19 (J-11977691), EG20 (WHO): put a sideways shift right first; elbow bent about 25, palm up; pull along the arm, a helper holds back the upper arm; push the tip of the olecranon down the arm and forwards; bend slowly; a clunk (EG17)"""
    global ORG
    a = Arm(); ORG = a.E.copy(); at = Vector((0, -.75, -.35)); far = camera('far', at, at + Vector((-11.3, -4.2, -1.2)), 50, CEIL_S); near = camera('near', (0, -.02, -.02), (-5.0, -1.5, -.5), 80, CEIL_S); lights(at, CEIL_S, Vector((-1, 0, 0)))
    side = lambda s: -12 * (1 - track(s, [(1, 0), (3.5, 1)]))
    def par(u):
        s = u * 16; o = track(s, [(5, OUT_ELB), (8.5, ELB_PATH[1][1]), (11, ELB_PATH[2][1]), (12.5, (0, 0, 0))]); return dict(abd=a.ABD0, elbow=track(s, [(8, 25), (12.5, 70)]), pron=PALM_UP, forearm_off=(o[0] + side(s), o[1], o[2]))
    def at_(u): m, p = a.pose(**par(u)); return arm_only(a, m), p
    def arrows(u, p):
        s = u * 16; o = {}; d = p['wrist'] - p['elbow']
        if 1 <= s < 3.5: o['push'] = [p['radhead'] + Vector((-1.25, 0, 0)), p['radhead'] + Vector((-.2, 0, 0))]
        if s < 1: o['hold'] = [p['wrist']]; o['hold2'] = [p['elbow'] + Vector((0, .3, -.05))]
        if 3.5 <= s < 12.5: o['pull'] = pull(p['hand'], d, .1, .95); q = p['elbow'] * .7 + p['upper'] * .3 + Vector((0, -.45, 0)); o['counter'] = [q, q + (p['head'] - p['elbow']).normalized() * .95]
        if 8 <= s < 12.5: o['push'] = [p['olec'] + Vector((0, .95, .75)), p['olec'] + Vector((0, .16, .14))]
        if 8.4 <= s < 12.5: o['move'] = arc(p['elbow'], p['wrist'], 'X', 0, -26, 1.12)
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 16, [(11, 0), (12.5, 1)]), read=None, arrows=arrows)
@method
def elbow_prone():
    """E36, E37 (WikEM): face down, the elbow bent 90 at the edge of the bed; a weight hangs from the hand; if needed, push the olecranon into place"""
    global ORG
    a = Arm(); ORG = a.C.copy(); torso(ORG); X = -ORG.x * K; box((X - .6, -2.0, -1.6), (5.9, 0.45, 11.6), PAD, w=0.25); pe = a.pose(abd=90, elbow=90, pron=PALM_DOWN)[1]; e = (pe['elbow'] - ORG) * K; box((e.x + 1.5, -.93, e.z), (2.3, 1.55, 1.7), PAD, w=.2); at = Vector((-1.6, -2.1, -.6))
    far = camera('far', at, at + Vector((-10.8, 8.6, -10.2)), 50, CEIL_P); near = camera('near', e + Vector((0, -.05, 0)), e + Vector((-1.8, .9, -5.0)), 80, CEIL_P); lights(at, CEIL_P, Vector((-.7, 0, -.7)).normalized())
    q = (pe['hand'] - ORG) * K + Vector((0, .35, 0)); strap([q + Vector((.3, 0, 0)), q + Vector((0, 0, .3)), q + Vector((-.3, 0, 0)), q + Vector((0, 0, -.3)), q + Vector((.3, 0, 0))], .06); strap([q + Vector((.3, 0, 0)), q + Vector((0, -1.5, 0))], .05); strap([q + Vector((-.3, 0, 0)), q + Vector((0, -1.5, 0))], .05)
    bpy.ops.mesh.primitive_cylinder_add(radius=.5, depth=.6, location=q + Vector((0, -1.8, 0)), rotation=(math.radians(90), 0, 0)); put(bpy.context.object, IRON)
    def par(u): s = u * 14; return dict(abd=90, elbow=90, pron=PALM_DOWN, forearm_off=track(s, [(4, OUT_ELB), (7.5, ELB_PATH[1][1]), (10, ELB_PATH[2][1]), (11.5, (0, 0, 0))]))
    def arrows(u, p):
        s = u * 14; o = {}
        if 2 <= s < 11.5: q = p['mid'] + Vector((-.7, 0, 0)); o['pull'] = [q, q + Vector((0, -1.3, 0))]
        if 6.5 <= s < 11.5: o['push'] = [p['olec'] + Vector((0, 1.3, 0)), p['olec'] + Vector((0, .25, 0))]
        return o
    return dict(at=lambda u: a.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 14, [(10, 0), (11.5, 1)]), read=None, arrows=arrows)
def pulled(name):
    global ORG
    a = Arm(); ORG = a.E.copy(); at = Vector((-.15, -1.2, .75 if name == 'sup' else .55)); far = camera('far', at, at + Vector((-6.6, -5.7, 2.4)) * (1.16 if name == 'sup' else 1), 50); near = camera('near', (-.12, -.16, -.03), (-3.9, -3.2, 1.3), 125); lights(at, UP, Vector((-.8, -.6, 0))); ring(a.RH, a.SH, 13.5, 1.6)
    T1 = 12
    def par(u):
        s = u * T1; k = track(s, [(4.5, 0), (8, 1)])
        if name == 'pron': return dict(abd=a.ABD0, elbow=90, pron=lerp(THUMB_UP, HYPER, k), rad=7 * (1 - track(s, [(6.8, 0), (8, 1)])))
        return dict(abd=a.ABD0, elbow=track(s, [(6.5, 90), (9.5, 140)]), pron=lerp(THUMB_UP, PALM_UP, track(s, [(3.5, 0), (6.5, 1)])), rad=7 * (1 - track(s, [(8.4, 0), (9.5, 1)])))
    def at_(u): m, p = a.pose(**par(u)); return arm_only(a, m), p
    def arrows(u, p):
        s = u * T1; o = {}; ax = p['wrist'] - p['elbow']
        if s < 4.5: o['hold'] = [p['radhead']]; o['hold2'] = [p['wrist']]
        elif s < 9.5: o['press'] = [p['radhead']]
        if name == 'pron' and 4.5 <= s < 8: o['turn'] = turn(p['mid'] + ax * .22, ax, .55, Vector((-1, -.4, .2)), -190)
        if name == 'sup' and 3.5 <= s < 6.5: o['turn'] = turn(p['mid'] + ax * .22, ax, .55, Vector((1, -.4, .6)), 190)
        if name == 'sup' and 6.5 <= s < 9.5: o['move'] = arc(p['elbow'], p['wrist'], 'X', 0, -38, 1.12)
        return o
    def ringat(u, _): q = par(u); q['rad'] = 0; p = a.pose(**q)[1]; d = (p['wrist'] - p['elbow']).normalized(); return p['radhead'] + d * 1.5, d
    h0, h1 = ((6.8, 0), (8, 1)) if name == 'pron' else ((8.4, 0), (9.5, 1))
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * T1, [h0, h1]), read=None, arrows=arrows, ringat=ringat)
@method
def pulled_pron():
    """P13 to P15 (WikEM): elbow held at 90 with one hand, its thumb over the radial head; the other hand turns the wrist fully palm down"""
    return pulled('pron')
@method
def pulled_sup():
    """P16, P17 (WikEM): the same hold; the other hand turns the palm up and bends the elbow all the way"""
    return pulled('sup')

# ---------- a finger ----------
class Finger:
    """The right hand, palm down for the camera; one joint of the index finger comes out"""
    def __init__(s, joint='pip'):
        load('right radius', 'right ulna', *HANDB); P1, P2, P3 = ('%s phalanx of right index finger' % w for w in ('proximal', 'middle', 'distal')); s.mov = [P2, P3] if joint == 'pip' else [P1, P2, P3]
        v = verts0(s.mov[0]); base = V(v[v[:, 2] > v[:, 2].max() - 4].mean(0)); s.J = base + Vector((0, 0, 2.5)); s.D = (V(v[v[:, 2] < v[:, 2].min() + 4].mean(0)) - base).normalized(); s.AX = s.D.cross(Vector((0, 1, 0))).normalized(); s.DOR = s.AX.cross(s.D).normalized()
        if s.DOR.y < 0: s.DOR = -s.DOR
        w = np.concatenate([verts0(n) for n in HANDB if any(c in n for c in ('lunate', 'scaphoid', 'triquetral'))]); s.W = V(w.mean(0)); s.TIP = V(verts0(P3).mean(0)); s.BASE = base; s.MID = V(v.mean(0)); q = verts0(P1 if joint == 'pip' else next(n for n in HANDB if 'second metacarpal' in n)); s.NEAR = V(q.mean(0))
    def pose(s, wrist=0, ext=0, dors=0, dist=0):
        """wrist: bend towards the palm; ext: the joint bent back (minus: towards the palm); dors, dist: the phalanx's shift to the back and to the tip, mm"""
        Wm = about(s.W, 'X', -wrist); F = Wm @ T(s.DOR * dors + s.D * dist) @ about(s.J, s.AX, ext); m = {n: (F if n in s.mov else Wm) for n in HANDB}; m['right radius'] = m['right ulna'] = Matrix.Identity(4)
        return m, {'joint': Wm @ s.J, 'base': F @ s.BASE, 'mid': F @ s.MID, 'tip': F @ s.TIP, 'wrist': Wm @ s.W, 'nearbone': Wm @ s.NEAR, 'head': Wm @ s.J + (Wm.to_3x3() @ s.D) * -4}
def finger_scene(joint='pip', at=(.12, -.22, .3), cam=(-3.35, .98, -.86)):
    global ORG
    f = Finger(joint); ORG = f.J.copy(); at = Vector(at); far = camera('far', at, at + Vector(cam), 50, CEIL_P); near = camera('near', (0, 0, 0), (-2.2, .35, -.35), 88, CEIL_P); lights(at, CEIL_P, Vector((-1, 0, 0))); return f, far, near
def finger_checks(f):
    q0, q1 = f.pose()[1], f.pose(ext=40)[1]; w1 = f.pose(wrist=35)[1]; return ['%s bent back, the tip goes to the back of the hand %.0f' % ('ok ' if q1['tip'].y > q0['tip'].y + 5 else 'BAD', q1['tip'].y - q0['tip'].y), '%s wrist bent, the finger goes to the palm side %.0f' % ('ok ' if w1['joint'].y < q0['joint'].y - 20 else 'BAD', w1['joint'].y - q0['joint'].y)]
@method
def pip_dorsal():
    """FG15 to FG20 (J-7219985): palm down; hold the proximal phalanx still; pull along the finger and, still pulling, bend the joint further back; push the base of the middle phalanx towards the tip and the palm; then bend it gently"""
    f, far, near = finger_scene()
    def par(u): s = u * 16; return dict(ext=track(s, [(0, 15), (4.5, 15), (7.5, 45), (9, 45), (12, 0), (13, 0), (15.5, -25)]), dors=track(s, [(9, 9), (12, 0)]), dist=track(s, [(2.5, -7), (4.5, -4), (9, 2), (12, 0)]))
    def arrows(u, p):
        s = u * 16; o = {}
        if s < 2.5: o['hold'] = [p['nearbone']]; o['hold2'] = [p['mid']]
        if 2.5 <= s < 12: o['pull'] = pull(p['tip'], p['tip'] - p['base'], .12, .55)
        if 4.5 <= s < 7.5: o['move'] = arc(p['joint'], p['tip'], 'X', 6, 46, 1.25)
        if 9 <= s < 12: b = p['base']; d = (p['joint'] - p['nearbone']).normalized(); o['push'] = [b + Vector((0, .5, 0)) - d * .38, b + Vector((0, .12, 0)) - d * .06]
        if s >= 13: o['move'] = arc(p['joint'], p['tip'], 'X', -4, -34, 1.2)
        return o
    return dict(at=lambda u: f.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 16, [(9, 0), (12, 1)]), read=None, arrows=arrows, check=lambda: finger_checks(f), follow='joint')
@method
def pip_volar():
    """FG30 to FG33, F32, F33: palm down; hold the proximal phalanx; bend the joint a little further; pull gently along the finger; push the base of the middle phalanx towards the back, from the palm side; bring it out to straight"""
    f, far, near = finger_scene()
    def par(u): s = u * 16; return dict(ext=track(s, [(0, -14), (2.5, -14), (5, -38), (8, -34), (12, -10), (15, 0)]), dors=track(s, [(8, -9), (11.5, 0)]), dist=track(s, [(5, -7), (8, 2), (11.5, 0)]))
    def arrows(u, p):
        s = u * 16; o = {}
        if s < 2.5: o['hold'] = [p['nearbone']]; o['hold2'] = [p['mid']]
        if 2.5 <= s < 5: o['move'] = arc(p['joint'], p['tip'], 'X', -4, -36, 1.25)
        if 5 <= s < 11.5: o['pull'] = pull(p['tip'], p['tip'] - p['base'], .12, .55)
        if 8 <= s < 11.5: o['push'] = [p['base'] + Vector((0, -.6, 0)), p['base'] + Vector((0, -.14, 0))]
        if s >= 11.5: o['move'] = arc(p['joint'], p['tip'], 'X', 4, 30, 1.2)
        return o
    return dict(at=lambda u: f.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 16, [(8, 0), (11.5, 1)]), read=None, arrows=arrows, follow='joint')
@method
def mcp_simple():
    """FG46 to FG55: a simple one only. Keep the wrist bent towards the palm; thumb on the back of the base of the proximal phalanx; slide it towards the tip and the palm, over the head of the metacarpal; bend the joint. Never pull along the hand"""
    f, far, near = finger_scene('mcp', at=(.12, -.25, .35), cam=(-4.4, 1.35, -1.08))
    def par(u): s = u * 14; return dict(wrist=track(s, [(1, 0), (4, 30)]), ext=track(s, [(5, 62), (9.5, 18), (10.5, 5), (13, -45)]), dors=track(s, [(5, 9), (9.5, 4), (10.5, 0)]), dist=track(s, [(5, -9), (9.5, 1), (10.5, 0)]))
    def arrows(u, p):
        s = u * 14; o = {}
        if s < 1: o['hold'] = [p['wrist']]
        if 1 <= s < 4: o['turn'] = arc(p['wrist'], p['joint'], 'X', -4, -24, 1.0)
        if 4 <= s < 5: o['press'] = [p['base'] + Vector((0, .12, 0))]
        if 5 <= s < 10.5: b = p['base']; d = (p['joint'] - p['nearbone']).normalized(); o['push'] = [b + Vector((0, .34, 0)) - d * .62, b + Vector((0, .12, 0)) - d * .08]
        if s >= 10.5: o['move'] = arc(p['joint'], p['tip'], 'X', -4, -34, 1.12)
        return o
    return dict(at=lambda u: f.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 14, [(8.5, 0), (10.5, 1)]), read=None, arrows=arrows, check=lambda: finger_checks(f), follow='joint')
class Toe:
    """The right foot from the inner side; the big toe's MTP joint comes out"""
    def __init__(s):
        load(*FOOTB); load('right tibia', 'right fibula'); s.mov = [n for n in FOOTB if 'phalanx' in n and ('big toe' in n or 'great toe' in n or 'first toe' in n)]; assert len(s.mov) == 2, s.mov
        P1 = next(n for n in s.mov if 'proximal' in n); v = verts0(P1); base = V(v[v[:, 1] > v[:, 1].max() - 4].mean(0)); s.J = base + Vector((0, 2.5, 0)); s.D = (V(v[v[:, 1] < v[:, 1].min() + 4].mean(0)) - base).normalized(); s.AX = s.D.cross(Vector((0, 0, 1))).normalized(); s.DOR = s.AX.cross(s.D).normalized()
        if s.DOR.z < 0: s.DOR = -s.DOR
        s.BASE = base; s.TIP = V(verts0(next(n for n in s.mov if 'distal' in n)).mean(0)); m = verts0(next(n for n in FOOTB if 'first metatarsal' in n)); s.HEAD = V(m[m[:, 1] < m[:, 1].min() + 10].mean(0)); s.MT = V(m.mean(0))
    def pose(s, ext=0, dors=0, dist=0):
        F = T(s.DOR * dors + s.D * dist) @ about(s.J, s.AX, ext); m = {n: (F if n in s.mov else Matrix.Identity(4)) for n in FOOTB}; m['right tibia'] = m['right fibula'] = Matrix.Identity(4)
        return m, {'joint': s.J, 'base': F @ s.BASE, 'tip': F @ s.TIP, 'head': s.HEAD, 'mt': s.MT}
@method
def toe_mtp():
    """TG1 (J-9791904): steady the foot; pull along the toe; push the head of the metatarsal up from the sole. (A push down on the base of the toe, TG2, comes from a try that failed: not drawn)"""
    global ORG
    f = Toe(); ORG = f.J.copy(); at = Vector((0, .45, .12)); far = camera('far', at, at + Vector((4.6, -1.1, .95)), 50); near = camera('near', (0, 0, 0), (2.5, -.45, .4), 80); lights(at, UP, Vector((1, 0, 0)))
    def par(u): s = u * 14; return dict(ext=track(s, [(3, 26), (7, 26), (11, 0)]), dors=track(s, [(7, 13), (10.5, 0)]), dist=track(s, [(3, -11), (7, 2), (10.5, 0)]))
    def arrows(u, p):
        s = u * 14; o = {}
        if s < 3: o['hold'] = [p['mt']]; o['hold2'] = [p['tip']]
        if 3 <= s < 10.5: o['pull'] = pull(p['tip'], p['tip'] - p['base'], .16, .7)
        if 5.5 <= s < 10.5: q = p['head'] + Vector((0, 0, -.12)); o['push'] = [q + Vector((0, 0, -.62)), q + Vector((0, 0, -.1))]
        return o
    return dict(at=lambda u: f.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 14, [(7.5, 0), (10.5, 1)]), read=None, arrows=arrows, check=lambda: ['%s bent back, the toe goes up %.0f' % ('ok ' if f.pose(ext=30)[1]['tip'].z > f.pose()[1]['tip'].z + 5 else 'BAD', f.pose(ext=30)[1]['tip'].z - f.pose()[1]['tip'].z)])

# ---------- the hip ----------
def leg_checks(l):
    out = []; p0 = l.pose()[1]
    def say(what, ok, v): out.append('%s %s %s' % ('ok ' if ok else 'BAD', what, tuple(round(x) for x in v)))
    q = l.pose(flex=90)[1]; d = q['knee'] - q['ball']; say('hip bent, the thigh points forward', d.y < -350, d); q = l.pose(flex=90, knee=90)[1]; d = q['ankle'] - q['knee']; say('knee bent, the shin points to the feet', d.z < -300, d)
    q = l.pose(abd=-15)[1]; d = q['knee'] - p0['knee']; say('adducted, the knee goes to the midline', d.x > 50, d); q = l.pose(ir=30)[1]; d = q['toe'] - p0['toe']; say('turned in, the toes go to the midline', d.x > 20, d)
    q = l.pose(flex=90, knee=90, ir=20)[1]; d = q['ankle'] - l.pose(flex=90, knee=90)[1]['ankle']; say('turned in with the knee bent, the foot goes out', d.x < -50, d); q = l.pose(dorsi=20)[1]; d = q['toe'] - p0['toe']; say('toes up', d.z > 20, d)
    q = l.pose(inv=25)[1]; d = q['heel'] - p0['heel']; say('sole turned in, the heel goes to the midline', d.x > 3, d); return out
def asis(l): v = verts0('right hip bone'); w = v[(v[:, 2] > 860) & (v[:, 0] < -95)]; return V(min(w, key=lambda p: p[1]))
def supine_hip(cam=(-17.0, -5.6, -4.6), at=(-.1, -2.0, -2.5), near=((0, .05, .05), (-5.4, -1.6, -1.5))):
    global ORG
    l = Leg(); ORG = l.H.copy(); torso(ORG, right_leg=False); box((-ORG.x * K, 1.65, -1.2), (4.6, 0.5, 15.5), PAD, w=0.3); at = Vector(at); far = camera('far', at, at + Vector(cam), 50, CEIL_S); nr = camera('near', near[0], near[1], 78, CEIL_S); lights(at, CEIL_S, Vector((-1, 0, 0))); l.AS = (asis(l) - ORG) * K; return l, far, nr
LIE_POST = dict(flex=14, abd=-12, ir=28, knee=12)  # short, turned in, held towards the midline (H3); the small bends are drawn, not printed
@method
def allis():
    """GH1 to GH7, H22: supine; an assistant pushes down on both ASISs; hip and knee to 90; pull straight up along the femur; still pulling, gently turn it in and out (J-12028609); a clunk; turn it out a little and lay it straight (JH3)"""
    l, far, near = supine_hip()
    def par(u):
        s = u * 18; k = track(s, [(3, 0), (7, 1)]); e = track(s, [(11.7, 0), (17.5, 1)]); home = track(s, [(11, 0), (13, 1)]); lift = track(s, [(7, 0), (10.5, 1)]) * (1 - home)
        return dict(flex=lerp(lerp(14, 90, k), 0, e), abd=lerp(-12, 0, max(k * .4, home)), ir=lerp(lerp(28, 0, k), -12, track(s, [(11.7, 0), (15.5, 1)])) + 9 * math.sin((s - 9) * 2.4) * (1 if 9 <= s <= 11.6 else 0), knee=lerp(lerp(12, 90, k), 0, e), ball=tuple(x + y for x, y in zip(fade(OUT_HIP, home), (0, -16 * lift, -10 * lift))))
    def arrows(u, p):
        s = u * 18; o = {}
        if 1 <= s < 13.5: q = l.AS; o['counter'] = [q + Vector((0, -1.35, 0)), q + Vector((0, -.2, 0))]
        if 3 <= s < 7: o['move'] = arc(p['ball'], p['knee'], 'X', -5, -30, 1.12)
        if 3 <= s < 13: o['pull'] = pull(p['knee'], p['knee'] - p['ball'], .5, 1.8)
        if 9 <= s < 11.6: o['turn'] = [p['ankle'] + Vector((-.9, 0, 0)), p['ankle'] + Vector((.9, 0, 0))]
        if s >= 11.7: o['move'] = arc(p['ball'], p['knee'], 'X', 5, 30, 1.12)
        return o
    return dict(at=lambda u: l.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 18, [(11, 0), (13, 1)]), read=None, arrows=arrows, check=lambda: leg_checks(l))
def helper_leg(knee, foot, hip):
    """the operator's own leg, in outline"""
    m = shell('helper', .5); next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Base Color'].default_value = (.5, .7, .95, 1); next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Emission Color'].default_value = (.4, .6, .95, 1)
    return S3['skin_body']('helper', {'h': hip, 'k': knee, 'a': foot}, {'h': (.7, .7), 'k': (.48, .48), 'a': (.33, .33)}, [('h', 'k'), ('k', 'a')], m, sub=3)
@method
def captain():
    """H23 to H26, JH4, JH5: supine, pelvis strapped to the board; hip and knee at 90; the operator's foot by the hip on the board, their knee behind the patient's; one hand on the ankle, the other under the knee; push up on the toes to lift; turn by the ankle as needed"""
    l, far, near = supine_hip(cam=(-15.2, -6.2, -8.2), at=(-.1, -2.0, -1.7)); X = -ORG.x * K; z = l.AS.z - .15; strap([(X - 2.2, 1.4, z), (X - 1.62, .2, z), (X - 1.25, -.7, z), (X, -1.0, z), (X + 1.25, -.7, z), (X + 1.62, .2, z), (X + 2.2, 1.4, z)], .11)
    HL = helper_leg((-.3, -3.55, -.62), (-1.55, 1.15, -.9), (-4.8, -3.9, -1.2)); HL.name = 'helper'
    def par(u):
        s = u * 18; k = track(s, [(3, 0), (6.2, 1)]); home = track(s, [(11, 0), (13.5, 1)]); lift = track(s, [(7, 0), (10.5, 1)]) * (1 - home); w = 10 * math.sin((s - 9) * 1.9) * (1 if 9 <= s <= 11 else 0)
        return dict(flex=lerp(14, 90, k), abd=lerp(-12, 0, max(k * .5, home)), ir=lerp(28, 6, k) + w, knee=lerp(12, 90, k), ball=tuple(x + y for x, y in zip(fade(OUT_HIP, home), (0, -16 * lift, -10 * lift))))
    def at_(u): s = u * 18; r = track(s, [(7, 0), (10.5, 1), (13.5, 1), (16, .2)]); HL.location = (0, -.22 * r - (60 if s < 1.5 else 0), 0); return l.pose(**par(u))
    def arrows(u, p):
        s = u * 18; o = {}
        if 3 <= s < 6: o['move'] = arc(p['ball'], p['knee'], 'X', -5, -30, 1.12)
        if 5 <= s < 7: o['hold'] = [p['ankle']]; o['hold2'] = [p['knee'] + Vector((0, .35, -.3))]
        if 7 <= s < 13.5: o['pull'] = pull(p['knee'] + Vector((0, -.4, 0)), CEIL_S, .1, 1.4)
        if 9 <= s < 13.5: o['turn'] = [p['ankle'] + Vector((-.9, 0, 0)), p['ankle'] + Vector((.9, 0, 0))]
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 18, [(11, 0), (13.5, 1)]), read=None, arrows=arrows)
@method
def hip_stimson():
    """JH9 to JH11 (J-WAD): face down, the legs over the end of the bed with the hips at 90; knee to 90; push down on the lower leg, turning it in and out by the ankle"""
    global ORG
    l = Leg(); ORG = l.H.copy(); torso(ORG, legs=False); X = -ORG.x * K; box((X, -1.35, 5.95), (4.6, 0.5, 9.8), PAD, w=0.3); at = Vector((-.1, -1.9, .3)); far = camera('far', at, at + Vector((-12.2, 5.0, -10.2)), 50, CEIL_P); near = camera('near', (0, 0, .05), (-5.2, 1.9, -1.3), 78, CEIL_P); lights(at, CEIL_P, Vector((-1, 0, 0)))
    def par(u):
        s = u * 16; home = track(s, [(9.5, 0), (12, 1)]); lift = track(s, [(4, 0), (8, 1)]) * (1 - home); w = 11 * math.sin((s - 6) * 1.6) * (1 if 6 <= s <= 9.9 else 0); return dict(flex=90, abd=-6 * (1 - home), ir=12 * (1 - home) + w, knee=track(s, [(1, 45), (3.5, 90)]), ball=tuple(x + y for x, y in zip(fade(OUT_HIP, home), (0, -16 * lift, -10 * lift))))
    def at_(u): m, p = l.pose(**par(u)); return {n: M for n, M in m.items() if n != 'left femur'}, p
    def arrows(u, p):
        s = u * 16; o = {}
        if 1 <= s < 3.5: o['move'] = arc(p['knee'], p['ankle'], 'X', 6, 36, .78)
        if 3.5 <= s < 5: o['hold'] = [p['ankle']]
        if 4 <= s < 12: q = p['calf'] * .55 + p['tibhead'] * .45; q = q + Vector((0, .5, 0)); o['push'] = [q + Vector((0, 1.4, 0)), q + Vector((0, .1, 0))]
        if 6 <= s < 10: o['turn'] = [p['ankle'] + Vector((-.9, 0, 0)), p['ankle'] + Vector((.9, 0, 0))]
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 16, [(9.5, 0), (12, 1)]), read=None, arrows=arrows)

# ---------- the knee and the kneecap ----------
LEGONLY = ('right femur', 'right tibia', 'right fibula', 'right patella')
def leg_only(m): return {n: M for n, M in m.items() if n in LEGONLY or n in FOOTB}
def shift(m, p, v): S = T(V(v)); return {n: S @ M for n, M in m.items()}, {k: S @ q for k, q in p.items()}
def lying_leg(cam, at, near, lens=50):
    global ORG
    l = Leg(); ORG = l.KC.copy(); at = Vector(at); far = camera('far', at, at + Vector(cam), lens, CEIL_S); nr = camera('near', near[0], near[1], 80, CEIL_S); lights(at, CEIL_S, Vector((-1, 0, 0))); return l, far, nr
def on_knee(l, q, v=(0, 0, 0)):
    """the leg drawn with the neutral place of the knee kept still"""
    m, p = l.pose(**q); n = l.pose(flex=q['flex'], knee=q['knee'])[1]['knee']; m, p = shift(m, p, tuple(V(v) - (n - l.KC if hasattr(n, 'x') else V(n) - l.KC))); return leg_only(m), p
@method
def knee_post():
    """K29 to K33 (WikEM): the tibia is behind. Hold the upper tibia; an assistant holds the lower femur and pulls gently the other way; pull the tibia lengthways; move the upper tibia forwards; splint at 10 to 15"""
    l, far, near = lying_leg((-11.0, -4.2, -2.2), (0, -.25, .1), ((0, .1, .1), (-5.6, -1.5, -.6)))
    def par(u): s = u * 14; k = track(s, [(11, 20), (13.5, 8)]); return dict(flex=k / 2, knee=k, tib=track(s, [(3.5, (0, 36, 24)), (7, (0, 34, -9)), (10, (0, 0, -5)), (11, (0, 0, 0))]))
    def at_(u): return on_knee(l, par(u))
    def arrows(u, p):
        s = u * 14; o = {}
        if s < 3.5: o['hold'] = [p['shin'] + Vector((0, .15, 0))]; o['hold2'] = [p['thigh'] * .28 + p['knee'] * .72]
        if 2 <= s < 10: q = p['thigh'] * .35 + p['knee'] * .65 + Vector((0, -.75, 0)); o['counter'] = [q, q + Vector((0, 0, 1.35))]
        if 3.5 <= s < 10: q = p['shin'] + Vector((0, -.6, -.5)); d = (p['ankle'] - p['tibhead']).normalized(); o['pull'] = [q, q + d * 1.6]
        if 7 <= s < 10.5: q = p['tibhead'] + Vector((0, .4, -.45)); o['push'] = [q + Vector((0, 1.35, 0)), q + Vector((0, .1, 0))]
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 14, [(9, 0), (10.6, 1)]), read=None, arrows=arrows)
@method
def knee_ant():
    """K35 to K38 (WikEM): the tibia is in front. The holds swap: hold the lower femur; an assistant holds the upper tibia and pulls gently the other way; pull the femur towards the hip; move the lower femur forwards; splint at 10 to 15"""
    l, far, near = lying_leg((-11.0, -4.2, -2.2), (0, -.15, .1), ((0, -.05, .1), (-5.6, -1.5, -.6)))
    def par(u): s = u * 14; o = track(s, [(3.5, (0, -36, 24)), (7, (0, -34, -9)), (10, (0, 0, -5)), (11, (0, 0, 0))]); k = track(s, [(11, 20), (13.5, 8)]); return dict(flex=k / 2, knee=k, tib=o)
    def at_(u): q = par(u); o = q['tib']; return on_knee(l, q, (-o[0], -o[1] - 18, -o[2] + 10))
    def arrows(u, p):
        s = u * 14; o = {}
        if s < 3.5: o['hold'] = [p['thigh'] * .28 + p['knee'] * .72]; o['hold2'] = [p['shin'] + Vector((0, .15, 0))]
        if 2 <= s < 10: q = p['shin'] + Vector((0, -.6, -.5)); d = (p['ankle'] - p['tibhead']).normalized(); o['counter'] = [q, q + d * 1.35]
        if 3.5 <= s < 10: q = p['thigh'] * .35 + p['knee'] * .65 + Vector((0, -.75, 0)); o['pull'] = [q, q + Vector((0, 0, 1.6))]
        if 7 <= s < 10.5: q = p['thigh'] * .2 + p['knee'] * .8 + Vector((0, .35, .1)); o['push'] = [q + Vector((0, 1.35, 0)), q + Vector((0, .1, 0))]
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 14, [(9, 0), (10.6, 1)]), read=None, arrows=arrows)
@method
def patella():
    """P8, P9 (WikEM): raise the head of the bed so the hip bends a little; one hand gently straightens the knee while the other pushes the kneecap back, from the outer side inwards"""
    l, far, near = lying_leg((-8.4, -12.6, -7.9), (.05, .35, -.75), ((-.05, -.15, .05), (-2.6, -4.6, -2.9)))
    def par(u): s = u * 12; k = track(s, [(3.5, 0), (9, 1)]); return dict(flex=lerp(22, 0, k), knee=lerp(45, 0, k), pat=tuple(x * (1 - track(s, [(4.5, 0), (8.6, 1)])) for x in (-44, 24, -4)))
    def at_(u): m, p = l.pose(**par(u)); q = p['knee'] - l.KC; m, p = shift(m, p, -q); return leg_only(m), p
    def arrows(u, p):
        s = u * 12; o = {}
        if s < 3.5: o['hold'] = [p['patella']]; o['hold2'] = [p['ankle']]
        if 3.5 <= s < 9: o['push'] = [p['patella'] + Vector((-1.35, .1, 0)), p['patella'] + Vector((-.3, 0, 0))]; o['move'] = arc(p['knee'], p['ankle'], 'X', -2, -18, 1.08)
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 12, [(6.5, 0), (8.6, 1)]), read=None, arrows=arrows)

# ---------- the ankle and the heel ----------
def bent_leg(cam, at, near):
    global ORG
    l = Leg(); p = l.pose(flex=90, knee=90)[1]; ORG = p['ankle'].copy(); at = Vector(at); far = camera('far', at, at + Vector(cam), 50, CEIL_S); nr = camera('near', near[0], near[1], 80, CEIL_S); lights(at, CEIL_S, Vector((-1, 0, 0))); return l, far, nr
def at_ankle(l, kw):
    """the shin kept still: the picture is of the foot"""
    m, p = l.pose(flex=90, knee=90, **kw); return leg_only(m), p
@method
def ankle_post():
    """A14 to A17, JA1 (WikEM): the foot is behind. Assistant's hands under the knee and the lower thigh, pulling the other way, hip and knee at 90; you hold the top of the midfoot and the heel; pull lengthways, then forwards; splint with the foot at 90"""
    l, far, near = bent_leg((-11.5, -3.6, -3.4), (0, -.1, 1.35), ((0, -.1, .05), (-4.8, -1.3, -1.2)))
    def par(u): s = u * 14; return dict(foot=track(s, [(4, (0, 27, 8)), (7.5, (0, 25, -8)), (10.5, (0, 0, -4)), (11.5, (0, 0, 0))]), dorsi=track(s, [(2, -6), (4, -20), (10, -18), (12.5, 0)]))
    def arrows(u, p):
        s = u * 14; o = {}
        if s < 2: o['hold'] = [p['heel']]; o['hold2'] = [p['toe'] * .5 + p['ankle'] * .5]
        if 2 <= s < 4: o['move'] = arc(p['ankle'], p['toe'], 'X', 0, 24, 1.12)
        if s >= 11.5: o['move'] = arc(p['ankle'], p['toe'], 'X', 0, -20, 1.12)
        if 2 <= s < 10.5: q = p['knee'] + Vector((0, .75, .1)); o['counter'] = [q, q + Vector((0, 0, 1.2))]
        if 4 <= s < 10.5: q = p['heel'] + Vector((0, .1, -.3)); o['pull'] = [q, q + Vector((0, 0, -1.2))]
        if 7.5 <= s < 11.5: q = p['heel'] + Vector((0, .35, .3)); o['push'] = [q + Vector((0, 1.1, 0)), q + Vector((0, .1, 0))]
        return o
    return dict(at=lambda u: at_ankle(l, par(u)), far=far, near=near, home=lambda u: track(u * 14, [(9.5, 0), (11.2, 1)]), read=None, arrows=arrows)
@method
def ankle_ant():
    """GA14, GA15 (MOD), A18 to A20 (WikEM): the foot is in front. Knee slightly bent; hold the forefoot and the heel; bend the foot up to free the talus; pull along the leg against the helper; then push the foot back under the shin while the helper brings the shin forwards"""
    global ORG
    l = Leg(); K0 = dict(flex=12, knee=24); p = l.pose(**K0)[1]; ORG = p['ankle'].copy(); at = Vector((0, -.1, 1.35)); far = camera('far', at, at + Vector((-11.5, -3.6, -3.4)), 50, CEIL_S); near = camera('near', (0, -.1, .05), (-4.8, -1.3, -1.2), 80, CEIL_S); lights(at, CEIL_S, Vector((-1, 0, 0)))
    def par(u): s = u * 14; return dict(foot=track(s, [(4.5, (0, -28, 8)), (7.5, (0, -26, -8)), (10.5, (0, 0, -4)), (11.5, (0, 0, 0))]), dorsi=track(s, [(1.5, 2), (4.5, 20), (9.5, 12), (12, 0)]))
    def at_(u): m, p = l.pose(**K0, **par(u)); return leg_only(m), p
    def arrows(u, p):
        s = u * 14; o = {}
        if s < 1.5: o['hold'] = [p['heel']]; o['hold2'] = [p['toe'] * .5 + p['ankle'] * .5]
        if 1.5 <= s < 4.5: o['move'] = arc(p['ankle'], p['toe'], 'X', 0, -24, 1.12)
        if 3 <= s < 10.5: q = p['calf'] + Vector((0, .55, 0)); d = (p['knee'] - p['ankle']).normalized(); o['counter'] = [q, q + d * 1.1]
        if 4.5 <= s < 10.5: d = (p['ankle'] - p['knee']).normalized(); q = p['heel'] + d * .3; o['pull'] = [q, q + d * 1.1]
        if 7.5 <= s < 11.5: q = p['ankle'] + Vector((0, -.45, -.25)); o['push'] = [q + Vector((0, -1.1, 0)), q + Vector((0, -.1, 0))]
        return o
    return dict(at=at_, far=far, near=near, home=lambda u: track(u * 14, [(9.5, 0), (11.2, 1)]), read=None, arrows=arrows)
def subtalar(k):
    """k = 1: medial (the foot lies in); -1: lateral. Make it worse, pull, reverse it"""
    l, far, near = bent_leg((-5.3 * k if k > 0 else 3.8, -6.1, -6.9), (.05, -.1, .75), ((.05, -.2, -.05), (-2.6 if k > 0 else 2.2, -3.2, -3.6)))
    d1, d2, d3 = ((-10, -28, 6), (0, 16, -18))[0 if k > 0 else 1]  # medial: toes down (plantar flexion) to unlock, up at the end; lateral: toes up (dorsiflexion) to unlock, down at the end (JS1, JS2)
    def par(u): s = u * 16; return dict(talus_with_leg=True, foot=track(s, [(3, (24 * k, 2, 3)), (5.5, (27 * k, 2, 2)), (8.5, (22 * k, 0, -10)), (12, (0, 0, 0))]), dorsi=track(s, [(3, d1), (5.5, d2), (8.5, d2), (12, d3), (15, 0)]), inv=track(s, [(3, 22 * k), (5.5, 36 * k), (8.5, 34 * k), (12, -5 * k), (15, 0)]), turn=track(s, [(3, 18 * k), (5.5, 22 * k), (8.5, 20 * k), (12, 0)]))
    def arrows(u, p):
        s = u * 16; o = {}; tal = p['ankle'] + Vector((0, -.34, -.02))
        if s < 3: o['hold'] = [p['heel']]; o['hold2'] = [p['toe'] * .45 + p['ankle'] * .55]
        if 3 <= s < 5.5: a, b = (at_ankle(l, par(x / 16))[1] for x in (3, 5.5)); o['turn'] = arc(p['ankle'], p['toe'], (a['toe'] - a['ankle']).cross(b['toe'] - b['ankle']).normalized(), 0, 34, 1.1)  # the way the foot goes: toes and heel together
        if 5.5 <= s < 12: q = p['heel'] + Vector((0, 0, -.25)); o['pull'] = [q, q + Vector((0, 0, -1.1))]
        if 5.5 <= s < 9: q = p['calf'] + Vector((-.5 * k, 0, 0)); o['counter'] = [q, q + Vector((0, 0, 1.0))]
        if 9 <= s < 12: o['push'] = [tal + Vector((-.95 * k, -.25, -.1)), tal + Vector((-.2 * k, -.05, 0))]; o['move'] = arc(p['ankle'], p['toe'], 'Y', 0, 34 * k, 1.1)
        return o
    def chk():
        q = at_ankle(l, par(0))[1]; z = at_ankle(l, dict())[1]; e = at_ankle(l, par(5.5 / 16))[1]; d = q['heel'] - z['heel']; return ['%s the foot starts on the %s side: heel %+.0f mm' % ('ok ' if d.x * k > 8 else 'BAD', 'inner' if k > 0 else 'outer', d.x), '%s first made worse: heel %+.0f mm' % ('ok ' if (e['heel'] - q['heel']).x * k > 2 else 'BAD', (e['heel'] - q['heel']).x)]
    return dict(at=lambda u: at_ankle(l, par(u)), far=far, near=near, home=lambda u: track(u * 16, [(9.8, 0), (12, 1)]), read=None, arrows=arrows, check=chk)
@method
def subtalar_med():
    """JS1 (J-8701958), GS1 to GS6: knee at 90 (the hip is printed for the lateral type only); toes down and heel turned in, a little worse than it lies, to unlock it; pull the heel; still pulling, swing the foot out, then up, pressing on the head of the talus; a click"""
    return subtalar(1)
@method
def subtalar_lat():
    """JS2 (J-8701958), GS7 to GS11: hip and knee at 90; toes up and heel turned out, to unlock it; pull the heel; then the foot in, then down, pressing on the head of the talus"""
    return subtalar(-1)

@method
def inferior():
    """G100 to G105 (I-SAS): supine; stand by the arm; one hand on the back and outer side of the mid upper arm, the other on the inner side of the elbow; the second pulls gently and outwards, the first levers the head from below to the front; the arm then comes down to the side; hold it in and turn the forearm out"""
    a, far, near = supine_shoulder(tilt=52, side=34, dist=19.5, at=(-1.1, -.4, -.2)); INF = (6, -2, -42)
    def par(u):
        s = u * 20; k = track(s, [(4, 0), (8, 1)]); h = track(s, [(16, 0), (18.5, 1)]); return dict(abd=track(s, [(2, 150), (4.5, 156), (7.5, 150), (12, a.ABD0)]), elbow=track(s, [(8, 25), (12.5, 90)]), flex=track(s, [(9, 0), (12, 8)]), er=track(s, [(13.5, 0), (18, 75)]), head=fade(tuple(lerp(x, y, k) for x, y in zip(INF, OUT_ANT)), h))
    def arrows(u, p):
        s = u * 20; o = {}; d = (p['elbow'] - p['head']).normalized()
        if s < 2: o['hold'] = [(p['head'] + p['elbow']) / 2 + Vector((-.1, 0, 0))]; o['hold2'] = [p['elbow'] + Vector((.25, 0, 0))]
        if 2 <= s < 8: q = p['elbow'] + Vector((-.45, 0, 0)); o['pull'] = [q, q + (d + Vector((-.25, 0, 0))).normalized() * 1.2]
        if 4 <= s < 8: q = p['head'] + Vector((-.15, -.1, -.25)); o['push'] = [q + Vector((-.55, .2, -.95)), q]
        if 8 <= s < 12: o['move'] = arc(p['head'], p['elbow'], 'Y', -5, -34, 1.12)
        if 12.5 <= s < 13.5: o['hold'] = [p['elbow']]; o['hold2'] = [p['wrist']]
        if 13.5 <= s < 18: o['turn'] = arc(p['elbow'], p['wrist'], (p['elbow'] - p['head']).normalized(), 4, 34, 1.1)
        return o
    return dict(at=lambda u: a.pose(**par(u)), far=far, near=near, home=lambda u: track(u * 20, [(16, 0), (18.5, 1)]), read=None, arrows=arrows)

# ---------- the types: from in joint (u = 0) to out (u = 1). Which way the bone goes, and how the limb is held where a source prints it; how far it goes is drawn, not measured ----------
def typ(name, make):
    def f(): return make()
    f.__name__ = name; METHODS[name] = f
def ty_out(at_, far, up, face, **k): lights(Vector((0, 0, 0)), up, face); return dict(at=at_, far=far, near=far, home=lambda u: 1 - ease(u * 2), read=None, arrows=lambda u, p: {}, **k)
def ty_shoulder(off, cam=(-1.7, -7.4, 1.0), at=(-.45, 0, -.75), lens=52, **pose):
    def mk():
        global ORG
        a = Arm(); ORG = a.C.copy(); r0 = dict(abd=a.ABD0, elbow=20); ring(a.G + a.GN * 5, a.GN, 21)
        def at_(u): k = ease(u); q = {n: lerp(r0.get(n, 0), v, k) for n, v in pose.items()}; return a.pose(**{**r0, **q, 'head': tuple(x * k for x in off)})
        return ty_out(at_, camera('far', at, Vector(at) + Vector(cam), lens), UP, Vector((0, -1, 0)))
    return mk
typ('t_sh_ant', ty_shoulder(OUT_ANT, abd=35, er=35))                                   # held out and turned out (shoulder.md 4)
typ('t_sh_post', ty_shoulder((4, 26, -4), cam=(-7.2, -2.4, 1.4), abd=6, er=-55, elbow=80))   # held in and turned in (93)
typ('t_sh_inf', ty_shoulder((6, -2, -42), at=(-.5, 0, .2), cam=(-1.7, -8.6, 1.0), abd=150))         # the arm held right up (8, S59)
def ty_elbow(off, bend):
    def mk():
        global ORG
        a = Arm(); ORG = a.E.copy()
        def at_(u): k = ease(u); m, p = a.pose(abd=a.ABD0, elbow=lerp(20, bend, k), pron=60, forearm_off=tuple(x * k for x in off)); return arm_only(a, m), p
        return ty_out(at_, camera('far', (0, -.35, .1), (-7.0, -2.0, 1.2), 62), UP, Vector((-1, 0, 0)))
    return mk
typ('t_el_post', ty_elbow(OUT_ELB, 45)); typ('t_el_ant', ty_elbow((0, -27, 20), 4))        # held at 45 (E8); held straight (E9)
def ty_finger(ext, dors, dist):
    def mk():
        global ORG
        f = Finger(); ORG = f.J.copy()
        def at_(u): k = ease(u); return f.pose(ext=ext * k, dors=dors * k, dist=dist * k)
        return ty_out(at_, camera('far', (.03, -.05, -.02), (-3.0, .55, -.45), 80, CEIL_P), CEIL_P, Vector((-1, 0, 0)))
    return mk
typ('t_fi_dors', ty_finger(18, 9, -7)); typ('t_fi_vol', ty_finger(-14, -9, -7))
def ty_hip(off, cam=(-5.6, -8.4, .4), **pose):
    def mk():
        global ORG
        l = Leg(); ORG = l.H.copy()
        def at_(u): k = ease(u); return l.pose(**{n: v * k for n, v in pose.items()}, ball=tuple(x * k for x in off))
        return ty_out(at_, camera('far', (.1, 0, -.6), Vector((.1, 0, -.6)) + Vector(cam), 60), UP, Vector((-.4, -1, 0)).normalized())
    return mk
typ('t_hi_post', ty_hip(OUT_HIP, flex=16, abd=-14, ir=30, knee=20))              # short, turned in, held in (H3)
typ('t_hi_sup', ty_hip((14, -34, 28), abd=16, ir=-32))                           # straight, turned out, held out (H4)
typ('t_hi_inf', ty_hip((30, -24, -40), flex=42, abd=26, ir=-32, knee=45))        # bent, turned out, held out (H4)
def ty_knee(off, cam):
    def mk():
        global ORG
        l = Leg(); ORG = l.KC.copy()
        def at_(u): k = ease(u); m, p = l.pose(tib=tuple(x * k for x in off)); return leg_only(m), p
        return ty_out(at_, camera('far', (0, 0, -.05), cam, 62), UP, Vector(cam).normalized())
    return mk
typ('t_kn_ant', ty_knee((0, -38, 24), (-7.2, -2.2, .8))); typ('t_kn_post', ty_knee((0, 36, 24), (-7.2, -2.2, .8))); typ('t_kn_lat', ty_knee((-46, 0, 14), (-2.0, -7.2, .8))); typ('t_kn_med', ty_knee((46, 0, 14), (-2.0, -7.2, .8)))
def ty_pat():
    global ORG
    l = Leg(); ORG = l.KC.copy()
    def at_(u): k = ease(u); m, p = l.pose(knee=35, pat=tuple(x * k for x in (-44, 24, -4))); return leg_only(m), p
    return ty_out(at_, camera('far', (0, 0, -.05), (-2.6, -6.8, 1.4), 62), UP, Vector((-.3, -1, 0)).normalized())
typ('t_pa_lat', ty_pat)
def ty_ankle(cam, **kw):
    def mk():
        global ORG
        l = Leg(); ORG = l.AN.copy()
        def at_(u): k = ease(u); m, p = l.pose(talus_with_leg=kw.get('st', False), foot=tuple(x * k for x in kw['foot']), dorsi=kw.get('dorsi', 0) * k, inv=kw.get('inv', 0) * k, turn=kw.get('turn', 0) * k); return leg_only(m), p
        return ty_out(at_, camera('far', (0, -.4, 0), Vector((0, -.4, 0)) + Vector(cam), 74), UP, Vector(cam).normalized())
    return mk
SIDE, FRONT = (-7.4, -2.6, 1.0), (-2.6, -7.4, 1.6)
typ('t_an_post', ty_ankle(SIDE, foot=(0, 27, 8), dorsi=-14)); typ('t_an_ant', ty_ankle(SIDE, foot=(0, -28, 8), dorsi=6)); typ('t_an_lat', ty_ankle(FRONT, foot=(-26, 2, 6), inv=-10))
typ('t_st_med', ty_ankle(FRONT, st=True, foot=(24, 2, 3), inv=22, turn=18, dorsi=-10)); typ('t_st_lat', ty_ankle(FRONT, st=True, foot=(-22, 2, 3), inv=-20, turn=-18, dorsi=-6))   # sole turned in; sole turned out (S3)

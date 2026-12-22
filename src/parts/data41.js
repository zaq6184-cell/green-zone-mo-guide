/* 18 Dec 2026: the bones in 3D on the steps of Reading X-rays (spin3d.py scenes ankle, knee and wrist; SPIN_INFO in engine.js).
   The ankle and foot scene sits on both Ottawa rules, the knee scene on the knee rule, the wrist scene on the scaphoid
   question. Figures only: no step's words change. In the second part, with xray-guide. */
if (P['xray-guide']) [['ank', 'spin-ankle'], ['ft', 'spin-ankle'], ['kn', 'spin-knee'], ['wr', 'spin-wrist'],
  /* 22 Dec 2026: the hand's two injuries, the pelvic ring, the elbow and the shoulder (steps whose films sit on the step before) */
  ['hd3', 'spin-hand'], ['hp3', 'spin-pelvis'], ['ell', 'spin-elbow'], ['sh2', 'spin-shoulder']].forEach(([n, f]) => { const node = P['xray-guide'].nodes[n]; if (node && !node.fig) node.fig = f; });

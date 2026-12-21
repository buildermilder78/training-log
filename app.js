/* Training Log — offline-first personal training tracker.
   All data lives in this browser's localStorage. No server. */
(function () {
'use strict';

/* ---------- Icons ---------- */
const P = {
  gym: '<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
  run: '<circle cx="14" cy="4.5" r="2"/><path d="M6 21l3.5-6 3 2.5V22M9.5 15l1.5-5.5 4 3h4M11 9.5L7.5 11 6 14"/>',
  yoga: '<circle cx="12" cy="5" r="2"/><path d="M12 7v6M6 10l6 3 6-3M8 21l4-8 4 8"/>',
  meditate: '<path d="M12 20c-4 0-8-2-9-6 3 0 6 1 9 4 3-3 6-4 9-4-1 4-5 6-9 6z"/><path d="M12 17.5c-1.6-1.8-2.5-4.3-2.5-7 1.3.9 2.5 2.2 2.5 3.5 0-1.3 1.2-2.6 2.5-3.5 0 2.7-.9 5.2-2.5 7z"/>',
  surf: '<path d="M2 14c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',
  swim: '<circle cx="17" cy="6" r="2"/><path d="M3 12l5-3 4 2 3-2M2 17c2.5 0 2.5-1.5 5-1.5s2.5 1.5 5 1.5 2.5-1.5 5-1.5 2.5 1.5 5 1.5"/>',
  hike: '<path d="M3 20l6-10 4 6 3-4 5 8z"/><path d="M9 10l1.5-3"/>',
  dive: '<rect x="3" y="7" width="18" height="9" rx="4"/><path d="M12 9v5M7 16l-2 4M17 16l2 4"/>',
  muaythai: '<path d="M7 11V7a4 4 0 0 1 8 0v1h1a3 3 0 0 1 3 3v3a6 6 0 0 1-6 6h-2a5 5 0 0 1-5-5v-1a2 2 0 0 1 2-2h5"/>',
  padel: '<circle cx="10" cy="9" r="6"/><path d="M14 13l6 7"/><circle cx="19" cy="5" r="1.5"/>',
  other: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
  shield: '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  sleep: '<path d="M3 18h18M5 18v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M7 10V7"/><path d="M15 4h4l-4 4h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  chart: '<path d="M4 19l5-6 4 3 7-9"/>'
};
function icon(name, extra) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + (P[name] || P.other) + '</svg>';
}

/* ---------- Activities ---------- */
const ACT = {
  gym:      { label: 'Gym',       color: '#4F8EF7', ink: '#0F131A', letter: 'G' },
  run:      { label: 'Run',       color: '#F2994A', ink: '#0F131A', letter: 'R' },
  yoga:     { label: 'Yoga',      color: '#B3261E', ink: '#FFFFFF', letter: 'Y', text: '#FF8A80' },
  meditate: { label: 'Meditate',  color: '#F2D45C', ink: '#0F131A', letter: 'M', dim: '#7A6B2E' },
  surf:     { label: 'Surf',      color: '#7FD8F5', ink: '#0F131A', letter: 'S' },
  swim:     { label: 'Swim',      color: '#3A3F48', ink: '#F1F2F4', letter: 'W', dist: 'm' },
  hike:     { label: 'Hike',      color: '#3A3F48', ink: '#F1F2F4', letter: 'H', dist: 'km' },
  dive:     { label: 'Dive',      color: '#3A3F48', ink: '#F1F2F4', letter: 'D' },
  muaythai: { label: 'Muay Thai', color: '#3A3F48', ink: '#F1F2F4', letter: 'T' },
  padel:    { label: 'Padel',     color: '#3A3F48', ink: '#F1F2F4', letter: 'P' }
};
function act(kind) {
  if (ACT[kind]) return ACT[kind];
  const c = (S.settings.custom || []).find(x => x.id === kind);
  return { label: c ? c.label : kind, color: '#3A3F48', ink: '#F1F2F4', letter: c ? c.label[0].toUpperCase() : '?', custom: true };
}
function actIcon(kind) { return P[kind] ? kind : 'other'; }
function allKinds() { return Object.keys(ACT).concat((S.settings.custom || []).map(c => c.id)); }

/* ---------- Exercises ---------- */
const EX = {
  push: [
    ['push-1', 'Incline Press', 'Press both dumbbells up on the incline bench. Keep them level, don\'t let the right side lead.'],
    ['push-2', 'Flat Press', 'Same as the incline press, lying flat. Both dumbbells at the same height.'],
    ['push-3', 'Flyes', 'Arms slightly bent, open wide, then bring them together over your chest.'],
    ['push-4', 'Press Combo', 'Start at shoulder height, press up, lower in front, press up, back to the side.'],
    ['push-5', 'Lateral Raises', 'One arm at a time, left first, free hand on a support. Raise out to the side to shoulder height. Same reps on the right as on the left.'],
    ['push-6', 'Lateral-Front Combo', 'Raise to the side, bring forward, lower, raise again, open out diagonally.'],
    ['push-10', 'Upright Row', 'Dumbbells in front of your thighs, pull up close to your body to chest height. Elbows lead, no higher than your shoulders.'],
    ['push-7', 'Close-Grip Press', 'Lying flat, dumbbells together, elbows close to your body.'],
    ['push-8', 'Skull Crushers', 'One arm at a time, left first. Lying on the bench, upper arm straight up and still. Your free hand holds the working arm just above the elbow. Bend only the elbow and lower the dumbbell beside your ear. Same reps on the right as on the left.'],
    ['push-9', 'Kickbacks', 'One arm at a time, left first. Bent forward, upper arm fixed, extend your forearm back. Same reps on the right as on the left.']
  ],
  pull: [
    ['pull-2', 'One-Arm Row', 'Left first. Knee and hand on the bench, hips and shoulders parallel to it, pull the elbow past your hip without turning. If your hip curves on the right side, lie chest down on an incline bench instead. Same reps on the right as on the left.'],
    ['pull-3', 'Two-Arm Row', 'Chest down on an incline bench (30 to 45 degrees), one dumbbell in each hand. Pull both elbows back close to your body. Both sides pull evenly, the right shouldn\'t lead.'],
    ['pull-4', 'Wide Row', 'Pull with your elbows further out.'],
    ['pull-6', 'Reverse Flyes', 'One arm at a time, left first. Chest down on an incline bench (30 to 45 degrees), or knee and hand on a bench. Not standing free. Open the almost straight arm out to the side, no twisting.'],
    ['pull-11', 'Side-Lying Rear Delt Raise', 'One arm at a time, left first. Lie on your side on a bench, slightly bent arm, raise the dumbbell back and up to about shoulder height, lower slowly. Light weight.'],
    ['pull-7', 'Arm Openers', 'Slightly bent forward, move your arms out from your thighs.'],
    ['pull-8', 'Curls', 'One arm at a time, left first. Elbow at your side, palm up, lower slowly. Same reps on the right as on the left.'],
    ['pull-9', 'Hammer Curls', 'One arm at a time, left first. Elbow at your side, palm facing in. Same reps on the right as on the left.'],
    ['pull-10', 'Outward Curls', 'One arm at a time, left first. Elbow at your side, forearm turned out. The shoulder stays down and still. If it starts to help, end the set. Same reps on the right as on the left.'],
    ['pull-12', 'Side Bend', 'For your left side: dumbbell in your right hand, stand tall. Lean slowly to the right, then pull yourself back up with your left side. Only sideways, no leaning forward or twisting, not too deep. Keep both shoulders down and relaxed, left hand on your hip. If the shoulder starts to help, end the set. Stop if it pulls in your upper back.']
  ],
  legs: [
    ['legs-1', 'Hack Squat', 'Back and shoulders against the pads, feet shoulder-width in the middle of the platform. Go as deep as your knees allow without pain, push through your whole foot.', 4],
    ['pull-1', 'Romanian Deadlift', 'Works the back of your thighs and your glutes. Knees slightly bent, push your hips back, dumbbells slide close along your thighs. Back straight, no arch: ribs down, belly tight. Go down only until the back of your thighs pulls.'],
    ['legs-3', 'Leg Curl', 'Bend your legs against the pad (back of the thighs).'],
    ['legs-4', 'Leg Extension', 'Straighten your legs (front of the thighs).'],
    ['legs-5', 'Calf Raises', 'Stand on an edge, lower your heels, press up.']
  ],
  core: [
    ['core-1', 'Abs', 'Any ab exercise you feel like today.'],
    ['core-2', 'Plank', 'Straight body, steady tension.', 3, 'time']
  ]
};
const VIDEOS = {
  'push-1': [{ v: 'hChjZQhX1Ls', note: '' }],
  'push-2': [{ v: 'sTYWWaunX8o', note: '' }],
  'push-3': [{ v: 'QENKPHhQVi4', note: '' }],
  'push-5': [{ v: 'dxXxwOx9b3U', note: '' }],
  'push-10': [{ v: 'CgAdfBs9JfA', note: 'Stop at chest height, as in your tip.' }],
  'push-7': [{ v: 'cefsgoFQNNA', note: '' }],
  'push-8': [{ url: 'https://appbefit.com/exercises/dumbbell-skull-crusher-unilateral/', note: 'One arm, the other hand holds the working elbow. Opens the BeFit exercise page.' }],
  'push-9': [{ v: 'AbOUz070DC4', note: '' }],
  'pull-1': [{ v: 'hQgFixeXdZo', note: '' }],
  'pull-2': [{ v: 'W22YYKssrJg', note: '' }, { v: 'b80Ek9clN98', note: 'Alternative: chest down on an incline bench' }],
  'pull-3': [{ url: 'https://www.muscleandstrength.com/exercises/incline-bench-two-arm-dumbbell-row.html', note: 'Chest on the incline bench, both arms. Opens the Muscle & Strength exercise page.' }],
  'pull-4': [{ v: 'OXkux-8AplQ', note: '' }],
  'pull-5': [{ v: 'Wxz45jTsGpU', note: '' }],
  'pull-6': [{ v: '7pE90Lysxss', note: 'Shown with both arms. You do one arm at a time.' }],
  'pull-11': [{ v: 'Sg7hRIo4GKU', note: '' }],
  'pull-12': [{ url: 'https://www.strengthlog.com/dumbbell-side-bend/', note: 'Shows the movement. You only do it with the dumbbell in your right hand. Opens the StrengthLog page.' }],
  'pull-8': [{ v: 'q2AyhuEb-So', note: '' }],
  'pull-9': [{ v: 'yCDJmfP1Tr8', note: '' }],
  'legs-1': [{ v: 'hglQExHCM9Q', note: '' }],
  'legs-1p': [{ v: 'eaJby2JaKIA', note: '' }],
  'legs-1g': [{ v: 'Xjo_fY9Hl9w', note: '' }],
  'legs-2': [{ v: 'JXhNbz4QCMU', note: '' }],
  'legs-3': [{ v: 'S367qaHeYWU', note: 'Shows the lying and the seated machine.' }],
  'legs-4': [{ v: 'ECt7bZ9zc4c', note: '' }],
  'legs-5': [{ v: 'LeCepiMzTMI', note: '' }],
  'core-2': [{ v: 'mwlp75MS6Rg', note: '' }]
};
const SPLIT_LABEL = { legs: 'Legs', push: 'Push', pull: 'Pull', run: 'Run', core: 'Core' };
/* Exercises with variants for different gyms: one slot, one chosen variant, each tracked on its own. */
// One-time coach notes: shown until a session with this exercise is saved.
const ONCE = {
  'pull-1': { key: 'rdl-2026-12-19', w: 5, text: 'This time lighter: 5 kg. Hips back, knees slightly bent. You should feel it in the back of your thighs, not in your lower back.' }
};
function onceFor(id) { const o = ONCE[id]; return o && !((S.settings.onceDone || {})[o.key]) ? o : null; }
// Retired exercises: no longer in the plan, kept so old history still shows their names.
const RETIRED_EX = {
  pull: [['pull-5', 'Pullover', 'Lying down, lower one dumbbell behind your head and back over your chest.']],
  legs: [['legs-2', 'Bulgarian Split Squats', 'Left leg first. Back foot on the bench, bend the front knee. Same reps on the right.', 4]]
};
const VARIANT_EX = {
  legs: [
    ['legs-1p', 'Leg Press', 'Back and hips flat on the seat, feet shoulder-width in the middle of the platform. Lower until your knees are at about 90 degrees, hips stay down. Don\'t lock your knees at the top.', 4],
    ['legs-1g', 'Goblet Squat', 'Hold one dumbbell upright at your chest. Feet shoulder-width, chest up, sit down between your heels as deep as you can go cleanly.', 4]
  ]
};
const TEMPO = {
  'push-1': 'Lower in 3 s to chest level, short pause, press up in 1 s.',
  'push-2': 'Lower in 3 s to chest level, short pause, press up in 1 s.',
  'push-3': 'Open slowly in 3 s until you feel a stretch in your chest, close in 1 to 2 s.',
  'push-4': 'Every move about 1 s and controlled, no swing between the moves.',
  'push-5': 'Up in 1 s, hold 1 s at the top, down in 3 s.',
  'push-6': 'Every step about 2 s, slow and controlled, no swing.',
  'push-10': 'Up in 1 s, down in 2 to 3 s.',
  'push-7': 'Lower in 2 to 3 s, press up in 1 s.',
  'push-8': 'Lower in 3 s, press up in 1 s. The elbow stays still.',
  'push-9': 'Extend in 1 s, squeeze 1 s, back in 2 s.',
  'pull-1': 'Down in 3 s until you feel a stretch, up in 1 to 2 s by pushing your hips forward.',
  'pull-2': 'Pull in 1 s, squeeze 1 s at the top, lower in 2 to 3 s.',
  'pull-3': 'Pull in 1 s, squeeze 1 s at the top, lower in 2 to 3 s.',
  'pull-4': 'Pull in 1 s, squeeze your shoulder blades 1 s, lower in 2 to 3 s.',
  'pull-5': 'Lower behind your head in 3 s, bring back in 2 s.',
  'pull-6': 'Up in 1 s, hold 1 s at the top, down in 3 s.',
  'pull-11': 'Up in 1 s, hold 1 s at the top, down in 3 s.',
  'pull-12': 'Lean to the right in 2 to 3 s, pull up with your left side in 1 s, squeeze 1 s at the top.',
  'pull-7': 'Open in 1 s, hold 1 s, back in 2 to 3 s.',
  'pull-8': 'Up in 1 s, squeeze 1 s at the top, down in 3 s.',
  'pull-9': 'Up in 1 s, down in 2 to 3 s.',
  'pull-10': 'Up in 1 s, down in 2 to 3 s.',
  'legs-1': 'Down in 3 s, no bounce at the bottom, push up in 1 to 2 s.',
  'legs-1p': 'Down in 3 s, no bounce at the bottom, push up in 1 to 2 s.',
  'legs-1g': 'Down in 3 s, no bounce at the bottom, push up in 1 to 2 s.',
  'legs-2': 'Down in 3 s, push up in 1 to 2 s.',
  'legs-3': 'Bend in 1 s, hold 1 s, back in 3 s.',
  'legs-4': 'Straighten in 1 s, hold 1 s at the top, back in 3 s.',
  'legs-5': 'Hold 1 to 2 s in the stretch at the bottom, up in 1 s, hold 1 s, down in 2 s.',
  'core-1': 'Slow and controlled, breathe out on the effort, no swing.',
  'core-2': 'Breathe calmly, keep the tension the whole time.'
};
const TEMPO_DEFAULT = 'Up in 1 s, down in 2 to 3 s, no swing.';
const SLOTS = { 'legs-1': ['legs-1', 'legs-1p', 'legs-1g'] };
const VARIANT_LABEL = { 'legs-1': 'Hack Squat', 'legs-1p': 'Leg Press', 'legs-1g': 'Goblet' };
function slotOf(id) { for (const k in SLOTS) if (SLOTS[k].includes(id)) return k; return id; }
const COMPOUND = { 'push-1': 1, 'push-2': 1, 'push-7': 1, 'pull-1': 1, 'pull-2': 1, 'pull-3': 1, 'pull-4': 1, 'pull-5': 1, 'legs-1': 1, 'legs-1p': 1, 'legs-1g': 1, 'legs-2': 1 };
const REP_MAX = {};
const UNI = { 'pull-11': 1, 'pull-2': 1, 'pull-6': 1, 'pull-8': 1, 'pull-9': 1, 'pull-10': 1, 'push-5': 1, 'push-8': 1, 'push-9': 1, 'legs-2': 1 };
const EXTRA_L = { 'pull-2': 1, 'pull-6': 1, 'pull-8': 1, 'pull-9': 1, 'push-5': 1, 'push-8': 1, 'push-9': 1 };
const EXMAP = {};
function rebuildExMap() {
  Object.keys(EXMAP).forEach(k => delete EXMAP[k]);
  const add = (split, e) => { EXMAP[e[0]] = { id: e[0], name: e[1], cue: e[2] || '', sets: e[3] || 3, mode: e[4] || 'reps', split, uni: !!UNI[e[0]], extra: !!EXTRA_L[e[0]], custom: e[0].indexOf('cx-') === 0 }; };
  Object.keys(EX).forEach(split => EX[split].forEach(e => add(split, e)));
  Object.keys(VARIANT_EX).forEach(split => VARIANT_EX[split].forEach(e => add(split, e)));
  Object.keys(RETIRED_EX).forEach(split => RETIRED_EX[split].forEach(e => add(split, e)));
  let cx = {};
  try { cx = (S && S.settings && S.settings.customEx) || {}; } catch (e) { cx = {}; }
  Object.keys(cx).forEach(split => (cx[split] || []).forEach(c => add(split, [c.id, c.name, c.cue, c.sets])));
  let om = {};
  try { om = (S && S.settings && S.settings.exMode) || {}; } catch (e) { om = {}; }
  Object.keys(om).forEach(k => { if (EXMAP[k] && canSwitchMode(k) && (om[k] === 'time' || om[k] === 'reps')) EXMAP[k].mode = om[k]; });
}
function canSwitchMode(id) { return id === 'core-1' || id.indexOf('cx-') === 0; }
rebuildExMap();
function exList(split) {
  const ch = S.settings.variants || {};
  const base = (EX[split] || []).map(e => SLOTS[e[0]] && SLOTS[e[0]].includes(ch[e[0]]) ? ch[e[0]] : e[0]);
  const cx = ((S.settings.customEx || {})[split] || []).filter(c => !c.hidden).map(c => c.id);
  return base.concat(cx);
}

/* ---------- State ---------- */
const KEY = 'trainingLog.v1';
function defaults() {
  return {
    version: 1,
    created: today(),
    settings: {
      pinned: ['gym', 'run', 'yoga', 'meditate', 'surf'],
      runGoal: 1,
      cycle: ['legs', 'push', 'pull', 'run', 'push', 'pull'],
      cycleIndex: 0,
      yoga: { program: 'Yoga with Adriene: Move', length: 30, day: 1 },
      bed: '21:30', wake: '05:30',
      milestones: [
        { month: '2027-02', label: 'Diving' },
        { month: '2027-07', label: 'Muay Thai' },
        { month: '2027-08', label: 'Yoga TT' }
      ],
      backup: { every: 14, lastExport: null, lastAuto: null, repo: '', token: '' },
      rest: { big: 120, small: 90, sound: true, tone: 'ding', awake: true },
      custom: []
    },
    abstain: { smoke: null, alcohol: null, start: null, slips: [] },
    entries: [],
    body: [],
    sleep: [],
    draft: null
  };
}
let S;
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    S = raw ? JSON.parse(raw) : defaults();
  } catch (e) { S = defaults(); }
  const d = defaults();
  S.settings = Object.assign({}, d.settings, S.settings || {});
  S.settings.backup = Object.assign({}, d.settings.backup, S.settings.backup || {});
  S.settings.yoga = Object.assign({}, d.settings.yoga, S.settings.yoga || {});
  S.settings.rest = Object.assign({}, d.settings.rest, S.settings.rest || {});
  S.abstain = Object.assign({}, d.abstain, S.abstain || {});
  ['entries', 'body', 'sleep'].forEach(k => { if (!Array.isArray(S[k])) S[k] = []; });
  if (!['off', 'plus1', 'r2l4'].includes(S.settings.leftMode)) S.settings.leftMode = S.settings.extraLeft === false ? 'off' : 'r2l4';
  S.settings.customEx = cleanCustomEx(S.settings.customEx);
  rebuildExMap();
  sanitize(S);
}
function cleanCustomEx(cx) {
  const out = { push: [], pull: [], legs: [] };
  if (cx && typeof cx === 'object') Object.keys(out).forEach(sp => {
    out[sp] = (Array.isArray(cx[sp]) ? cx[sp] : []).filter(c => c && /^cx-[\w-]{1,40}$/.test(c.id)).map(c => ({ id: c.id, name: String(c.name || 'Exercise').slice(0, 40), cue: String(c.cue || '').slice(0, 200), sets: [3, 4].includes(Number(c.sets)) ? Number(c.sets) : 3, hidden: !!c.hidden }));
  });
  return out;
}
/* Clean stored or imported data so a damaged or hostile file cannot inject markup. */
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function n0(v) { if (v === '' || v == null) return v === '' ? '' : null; const n = Number(v); return isFinite(n) ? n : null; }
function str(v, max) { return v == null ? '' : String(v).slice(0, max || 200); }
function sanitize(D) {
  const okId = v => String(v || uid()).replace(/[^\w-]/g, '').slice(0, 40) || uid();
  const okKind = v => String(v || '').replace(/[^\w-]/g, '').slice(0, 40);
  D.entries = (D.entries || []).filter(e => e && DATE_RE.test(e.date)).map(e => {
    const c = { id: okId(e.id), t: n0(e.t) || 0, type: okKind(e.type), date: e.date };
    ['km', 'sec', 'min', 'day', 'dist'].forEach(k => { if (e[k] != null) c[k] = n0(e[k]); });
    ['note', 'program', 'style'].forEach(k => { if (e[k] != null) c[k] = str(e[k]); });
    if (e.slot) c.slot = e.slot === 'morning' ? 'morning' : 'evening';
    if (e.split) c.split = ['legs', 'push', 'pull', 'core'].includes(e.split) ? e.split : 'push';
    if (Array.isArray(e.exercises)) c.exercises = e.exercises.filter(x => x && EXMAP[x.id]).map(x => ({ id: x.id, sets: (x.sets || []).map(s => s.s != null ? { s: n0(s.s) || 0 } : (s.l ? { w: n0(s.w), r: n0(s.r) || 0, l: 1 } : { w: n0(s.w), r: n0(s.r) || 0 })), note: x.note ? str(x.note, 300) : undefined }));
    return c;
  });
  D.body = (D.body || []).filter(b => b && DATE_RE.test(b.date)).map(b => ({ id: okId(b.id), t: n0(b.t) || 0, date: b.date, weight: n0(b.weight), waist: n0(b.waist), arm: n0(b.arm), armL: n0(b.armL), armR: n0(b.armR) }));
  D.sleep = (D.sleep || []).filter(x => x && DATE_RE.test(x.date)).map(x => ({ id: okId(x.id), date: x.date, bed: /^\d{2}:\d{2}$/.test(x.bed) ? x.bed : '21:30', wake: /^\d{2}:\d{2}$/.test(x.wake) ? x.wake : '05:30', hours: n0(x.hours), energy: n0(x.energy) }));
  if (D.abstain) {
    ['smoke', 'alcohol', 'start'].forEach(k => { if (D.abstain[k] && !DATE_RE.test(D.abstain[k])) D.abstain[k] = null; });
    D.abstain.slips = (D.abstain.slips || []).filter(x => x && DATE_RE.test(x.date)).map(x => ({ id: okId(x.id), what: x.what === 'smoke' ? 'smoke' : 'alcohol', date: x.date, note: str(x.note) }));
  }
  if (D.settings) {
    const st = D.settings;
    st.runGoal = Math.min(7, Math.max(1, n0(st.runGoal) || 1));
    st.cycleIndex = Math.max(0, Math.floor(n0(st.cycleIndex) || 0));
    if (st.yoga) { st.yoga.program = str(st.yoga.program, 80); st.yoga.length = Math.max(1, n0(st.yoga.length) || 30); st.yoga.day = Math.max(1, n0(st.yoga.day) || 1); }
    if (st.backup) st.backup.every = [1, 7, 14].includes(n0(st.backup.every)) ? n0(st.backup.every) : 14;
    ['bed', 'wake'].forEach(k => { if (!/^\d{2}:\d{2}$/.test(st[k] || '')) st[k] = k === 'bed' ? '21:30' : '05:30'; });
    st.custom = (st.custom || []).map(c => ({ id: okKind(c.id), label: str(c.label, 40) })).filter(c => c.id);
    st.pinned = (st.pinned || []).map(okKind).filter(Boolean);
    if (!['off', 'plus1', 'r2l4'].includes(st.leftMode)) st.leftMode = st.extraLeft === false ? 'off' : 'r2l4';
    if (st.customEx) st.customEx = cleanCustomEx(st.customEx);
    if (st.rest) { st.rest = { big: [90, 120, 180].includes(Number(st.rest.big)) ? Number(st.rest.big) : 120, small: [60, 90, 120].includes(Number(st.rest.small)) ? Number(st.rest.small) : 90, sound: st.rest.sound !== false, tone: ['tick', 'ding', 'wood', 'double'].includes(st.rest.tone) ? st.rest.tone : 'ding', awake: st.rest.awake !== false }; }
    const od = {}; Object.keys(st.onceDone || {}).forEach(k => { if (/^[\w-]{1,40}$/.test(k)) od[k] = true; }); st.onceDone = od;
    const em = {}; Object.keys(st.exMode || {}).forEach(k => { if (/^[\w-]{1,44}$/.test(k) && (st.exMode[k] === 'time' || st.exMode[k] === 'reps')) em[k] = st.exMode[k]; }); st.exMode = em;
    const vr = {}; Object.keys(st.variants || {}).forEach(k => { if (SLOTS[k] && SLOTS[k].includes(st.variants[k])) vr[k] = st.variants[k]; }); st.variants = vr;
    const vids = {}; Object.keys(st.videos || {}).forEach(k => { const u = String(st.videos[k] || ''); if (/^[\w-]{1,44}$/.test(k) && /^https:\/\/[^\s"'<>]{1,500}$/.test(u)) vids[k] = u; }); st.videos = vids;
    st.milestones = (st.milestones || []).filter(m => m && /^\d{4}-\d{2}$/.test(m.month)).map(m => ({ month: m.month, label: str(m.label, 20) }));
  }
  return D;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('Could not save on this phone. Export a backup now.'); }
}
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

/* ---------- Dates ---------- */
function pad(n) { return (n < 10 ? '0' : '') + n; }
function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function today() { return iso(new Date()); }
function parse(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); }
function diff(a, b) { return Math.round((parse(a) - parse(b)) / 86400000); }
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
function short(s) { const d = parse(s); return d.getDate() + ' ' + MON[d.getMonth()]; }
function long(s) { const d = parse(s); return WD[d.getDay()] + ', ' + d.getDate() + ' ' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()]; }
function rel(s) {
  const n = diff(today(), s);
  if (n === 0) return 'today';
  if (n === 1) return 'yesterday';
  if (n < 7) return n + ' days ago';
  return short(s);
}
function mondayOf(s) { const d = parse(s); const wd = (d.getDay() + 6) % 7; return addDays(s, -wd); }
function mmss(sec) { sec = Math.round(sec); return Math.floor(sec / 60) + ':' + pad(sec % 60); }
function parseTime(str) {
  str = String(str || '').trim();
  if (!str) return 0;
  if (str.includes(':')) { const [m, s] = str.split(':'); return (Number(m) || 0) * 60 + (Number(s) || 0); }
  return Math.round(Number(str.replace(',', '.')) * 60) || 0;
}
function num(v) { const n = Number(String(v).replace(',', '.')); return isFinite(n) ? n : 0; }
function hoursBetween(bed, wake) {
  const [bh, bm] = bed.split(':').map(Number); const [wh, wm] = wake.split(':').map(Number);
  let m = (wh * 60 + wm) - (bh * 60 + bm); if (m <= 0) m += 1440; return m / 60;
}
function fmtH(h) { const whole = Math.floor(h); const m = Math.round((h - whole) * 60); return whole + (m ? ' h ' + m : ' hours'); }

/* ---------- Escaping ---------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

/* ---------- Derived data ---------- */
function entriesOn(date) { return S.entries.filter(e => e.date === date); }
function didOn(kind, date) { return S.entries.some(e => e.date === date && e.type === kind); }
function daysWith(kind) {
  const set = new Set();
  S.entries.forEach(e => { if (kind === 'all' || e.type === kind) set.add(e.date); });
  return set;
}
// With 2 runs a week, the second easy run goes on the session two steps after the cycle's run (not on leg day).
function extraRunAt() {
  const c = S.settings.cycle; if ((S.settings.runGoal || 1) < 2) return -1;
  const runs = c.map((x, i) => x === 'run' ? i : -1).filter(i => i >= 0); if (runs.length !== 1) return -1;
  const i = (runs[0] + 2) % c.length; return c[i] === 'legs' || c[i] === 'run' ? -1 : i;
}
// Weekly run progression: this week's main run = last week's longest run + 10 %.
function runTarget() {
  const m = mondayOf(today()), pm = addDays(m, -7);
  const runs = S.entries.filter(e => e.type === 'run' && e.km > 0);
  const prev = runs.filter(e => e.date >= pm && e.date < m);
  let base = prev.length ? Math.max(...prev.map(e => e.km)) : 0, fromLastWeek = !!prev.length;
  if (!base) { const before = runs.filter(e => e.date < m).sort((a, b) => a.date < b.date ? 1 : -1); if (before[0]) base = before[0].km; }
  if (!base) return null;
  const target = fromLastWeek ? Math.max(Math.round(base * 1.1 * 10) / 10, Math.round((base + 0.1) * 10) / 10) : base;
  const done = runs.some(e => e.date >= m && e.km >= target - 0.001);
  return { base, target, fromLastWeek, done };
}
function totalDays(kind) { return new Set(S.entries.filter(e => e.type === kind).map(e => e.date)).size; }
function streak(kind) {
  const days = daysWith(kind);
  let d = today();
  if (!days.has(d)) d = addDays(d, -1);
  let n = 0;
  while (days.has(d)) { n++; d = addDays(d, -1); }
  return n;
}
function firstDate(kind) {
  let min = null;
  S.entries.forEach(e => { if ((kind === 'all' || e.type === kind) && (!min || e.date < min)) min = e.date; });
  return min;
}
function last(kind) {
  let best = null;
  S.entries.forEach(e => { if (e.type === kind && (!best || e.date > best.date || (e.date === best.date && (e.t || 0) > (best.t || 0)))) best = e; });
  return best;
}
function medSlots(date) {
  const s = { morning: false, evening: false };
  S.entries.forEach(e => { if (e.type === 'meditate' && e.date === date) s[e.slot || 'evening'] = true; });
  return s;
}
function abstainDays(which) { const since = S.abstain[which]; return since ? Math.max(0, diff(today(), since)) : null; }

function lastSetsFor(exId) {
  const timeMode = EXMAP[exId] && EXMAP[exId].mode === 'time';
  const fits = x => x.id === exId && (x.sets || []).length && x.sets.every(st => (st.s != null) === timeMode);
  const gyms = S.entries.filter(e => e.type === 'gym' && (e.exercises || []).some(fits))
    .sort((a, b) => (a.date + (a.t || 0)) < (b.date + (b.t || 0)) ? 1 : -1);
  if (!gyms.length) return null;
  return gyms[0].exercises.find(fits).sets;
}
function lastNoteFor(exId) {
  const gyms = S.entries.filter(e => e.type === 'gym' && (e.exercises || []).some(x => x.id === exId && x.note))
    .sort((a, b) => (a.date + (a.t || 0)) < (b.date + (b.t || 0)) ? 1 : -1);
  if (!gyms.length) return null;
  return { date: gyms[0].date, text: gyms[0].exercises.find(x => x.id === exId && x.note).note };
}
function suggestion(exId) {
  const ex = EXMAP[exId];
  const all = lastSetsFor(exId);
  const prev = all ? all.filter(p => !p.l) : null;
  if (!prev || !prev.length) {
    if (all && all.length) return { sets: all.map(p => ({ w: p.w, r: p.r })), first: false, up: false, prev: all };
    const sets = [];
    for (let i = 0; i < ex.sets; i++) sets.push(ex.mode === 'time' ? { s: 60 } : { w: '', r: REP_MAX[exId] ? REP_MAX[exId] - 3 : 8 });
    return { sets, first: true, up: false };
  }
  if (ex.mode === 'time') return { sets: prev.map(p => ({ s: p.s })), first: false, up: false, prev: all };
  const top = REP_MAX[exId] || 12;
  const ready = prev.every(p => (p.r || 0) >= top);
  if (ready) {
    const w = Math.max.apply(null, prev.map(p => num(p.w))) + 2.5;
    return { sets: prev.map(() => ({ w: w, r: REP_MAX[exId] ? top - 3 : 8 })), first: false, up: true, prev: all };
  }
  return { sets: prev.map(p => ({ w: p.w, r: p.r })), first: false, up: false, prev: all, prevL: all.filter(p => p.l) };
}
function describeSets(all, mode) {
  if (!all || !all.length) return '';
  const extra = all.filter(s => s.l).length;
  const sets = all.filter(s => !s.l);
  if (!sets.length) return 'left only';
  return describeBase(sets, mode) + (extra ? ' + ' + extra + ' left' : '');
}
function describeBase(sets, mode) {
  if (mode === 'time') return sets.length + ' × ' + sets[0].s + ' s';
  const w = sets[0].w, r = sets[0].r;
  const same = sets.every(s => String(s.w) === String(w) && s.r === r);
  if (same) return sets.length + ' × ' + r + (w !== '' && w != null ? ' at ' + w + ' kg' : '');
  return sets.map(s => (s.w !== '' ? s.w + '×' : '') + s.r).join(', ') + (sets[0].w !== '' ? ' kg' : '');
}

/* ---------- UI helpers ---------- */
const view = document.getElementById('view');
const sheet = document.getElementById('sheet');
const backdrop = document.getElementById('sheet-backdrop');
let toastTimer;
function toast(msg, actionLabel, action) {
  const t = document.getElementById('toast');
  t.innerHTML = '<span>' + esc(msg) + '</span>' + (actionLabel ? '<button type="button">' + esc(actionLabel) + '</button>' : '');
  t.hidden = false;
  if (actionLabel) t.querySelector('button').onclick = () => { t.hidden = true; action(); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, actionLabel ? 6000 : 2600);
}
let sheetHandler = null;
function openSheet(html, handler) {
  sheet.innerHTML = '<div class="grab"></div>' + html;
  sheet.hidden = false; backdrop.hidden = false;
  sheetHandler = handler || null;
  const first = sheet.querySelector('[autofocus]');
  if (first) setTimeout(() => first.focus(), 50);
}
function closeSheet() { sheet.hidden = true; backdrop.hidden = true; sheet.innerHTML = ''; sheetHandler = null; }
backdrop.addEventListener('click', closeSheet);
sheet.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b || !sheetHandler) return;
  sheetHandler(b.dataset.a, b, e);
});
function val(sel) { const el = sheet.querySelector(sel) || view.querySelector(sel); return el ? el.value : ''; }
function dateField(id, value) {
  return '<label class="field">Date<input class="text" type="date" id="' + id + '" value="' + (value || today()) + '" max="' + today() + '"></label>';
}

/* ---------- Router ---------- */
let route = 'home';
function go(r) { route = r; location.hash = r; render(); window.scrollTo(0, 0); }
window.addEventListener('hashchange', () => { const r = location.hash.slice(1) || 'home'; if (r !== route) { route = r; render(); } });

const tabs = document.getElementById('tabs');
tabs.querySelector('[data-tab="home"]').insertAdjacentHTML('afterbegin', icon('home'));
tabs.querySelector('[data-tab="history"]').insertAdjacentHTML('afterbegin', icon('list'));
tabs.querySelector('[data-tab="progress"]').insertAdjacentHTML('afterbegin', icon('chart'));
tabs.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) go(b.dataset.tab); });

function render() {
  setTimeout(updateWakeLock, 0);
  const full = ['gym', 'run', 'settings'].includes(route);
  document.body.classList.toggle('no-tabs', full);
  tabs.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-current', b.dataset.tab === route ? 'page' : 'false'));
  if (route === 'gym') return renderGym();
  if (route === 'run') return renderRun();
  if (route === 'history') return renderHistory();
  if (route === 'progress') return renderProgress();
  if (route === 'settings') return renderSettings();
  route = 'home';
  renderHome();
}

view.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const a = b.dataset.a;
  if (handlers[a]) handlers[a](b, e);
});
const handlers = {};

/* ---------- Home ---------- */
function renderHome() {
  const t = today();
  const yS = streak('yoga'), mS = streak('meditate');
  const slots = medSlots(t);
  const openCount = (slots.morning ? 0 : 1) + (slots.evening ? 0 : 1);
  const smoke = abstainDays('smoke'), alc = abstainDays('alcohol');
  const y = S.settings.yoga;
  const next = S.settings.cycle[S.settings.cycleIndex % S.settings.cycle.length];
  const xr = extraRunAt(), cl = S.settings.cycle.length;
  const after = [1, 2, 3].map(i => { const k = (S.settings.cycleIndex + i) % cl; return SPLIT_LABEL[S.settings.cycle[k]] + (k === xr ? ' + run' : ''); });
  const runToday = S.settings.cycleIndex % cl === xr;
  const slept = S.sleep.some(s => s.date === t);
  const due = backupDue();

  let html = '';
  html += '<div class="between" style="align-items:flex-start"><div class="stack" style="gap:4px"><div class="small muted">' + esc(long(t)) + '</div><h1>Today</h1></div>' +
    '<button class="iconbtn" data-a="settings" aria-label="Settings">' + icon('gear') + '</button></div>';
  const standalone = window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  if (ios && !standalone) {
    html += '<div class="banner" style="flex-direction:column;align-items:flex-start;gap:6px"><b>You are in Safari, not in the app.</b><span>On iPhone, Safari and the Home Screen icon keep separate data. Tap Share, then Add to Home Screen, and always open Training Log from the icon.</span></div>';
  }
  if (!S.entries.length && !S.body.length) {
    html += '<div class="card"><h2>No entries here yet</h2><div class="small muted" style="line-height:1.45">Starting fresh, or moving your data over? Import your backup file once.</div><label class="btn big" style="cursor:pointer">Import backup file<input type="file" id="importhome" accept="application/json,.json" hidden></label></div>';
  }
  html += '<div class="row" style="gap:8px;flex-wrap:wrap">' + S.settings.milestones.filter(m => m.month >= t.slice(0, 7)).slice(-2).map(m => '<span class="pill">' + esc(m.label) + ' in ' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][Number(m.month.slice(5)) - 1] + '</span>').join('') + '</div>';

  if (due) {
    html += '<div class="banner"><span class="grow">' + esc(due) + '</span><button class="btn orange" data-a="export" style="min-height:40px">Back up</button></div>';
  }

  html += '<div class="counters">' +
    '<button class="counter" data-a="yoga"><span class="lbl" style="color:' + ACT.yoga.text + '">' + icon('yoga') + 'Yoga</span><span class="num">' + yS + '<small> in a row</small></span><span class="tiny muted">' + totalDays('yoga') + ' days in total</span>' + (didOn('yoga', t) ? '<span class="tiny muted">Done today</span>' : '<span class="tiny" style="color:#FF8A80">Open today</span>') + '</button>' +
    '<button class="counter" data-a="meditate"><span class="lbl" style="color:#F2D45C">' + icon('meditate') + 'Meditate</span><span class="num">' + mS + '<small> in a row</small></span><span class="tiny muted">' + totalDays('meditate') + ' days in total</span><span class="tiny" style="color:' + (openCount ? '#F2D45C' : '#A3A9B4') + '">' + (openCount === 2 ? '2 open today' : openCount === 1 ? (slots.morning ? 'Evening open' : 'Morning open') : 'Both done') + '</span></button>' +
    '<button class="counter" data-a="abstain"><span class="lbl">' + icon('shield') + '0,0</span>' +
      (smoke == null && alc == null ? '<span class="tiny muted" style="margin-top:4px">Tap to set your start dates</span>' :
      '<span class="stack" style="gap:1px;margin-top:2px"><span class="duo">' + (smoke == null ? '–' : smoke) + '<small> smoke-free</small></span><span class="duo">' + (alc == null ? '–' : alc) + '<small> alcohol-free</small></span></span>') +
    '</button></div>';

  if (!slept) {
    const h = hoursBetween(S.settings.bed, S.settings.wake);
    html += '<div class="card" style="flex-direction:row;align-items:center;padding:8px 8px 8px 12px;gap:10px"><span class="chip-icon" style="background:#262A31">' + icon('sleep') + '</span>' +
      '<div class="grow"><div style="font-size:14px;font-weight:600">Sleep</div><div class="tiny muted">' + esc(S.settings.bed) + ' to ' + esc(S.settings.wake.replace(/^0/, '')) + ', ' + fmtH(h) + '</div></div>' +
      '<button class="btn quiet" data-a="sleep-edit" style="padding:0 12px">Edit</button><button class="btn ghost" data-a="sleep-ok" style="padding:0 12px">Confirm</button></div>';
  }

  html += '<div class="next"><div class="grow"><div class="small" style="color:#9DB8FF;font-weight:600">Next up</div><div class="title">' + SPLIT_LABEL[next] + (next === 'run' && runTarget() ? '<span style="font-size:20px;color:#F2994A"> ' + fmtKm(runTarget().target) + ' km</span>' : '') + (runToday ? '<span style="font-size:20px;color:#F2994A"> + easy run</span>' : '') + '</div>' + (runToday ? '<div class="small" style="color:#F2994A">Second run: short and easy, run 1 min, walk 1 min, about 15 min</div>' : '') + '<div class="small muted">Then ' + after.join(', ') + '</div></div>' +
    '<button class="btn" data-a="start-next" style="min-height:48px;padding:0 20px;font-size:15px">Start</button></div>';

  html += '<div class="stack"><div class="between"><h2 class="soft" style="font-size:13px">Log</h2><button class="tiny" data-a="settings" style="color:#8D939E;min-height:32px">Edit buttons</button></div><div class="logs">';
  S.settings.pinned.forEach(k => { html += logButton(k, t, slots); });
  html += '<button class="logbtn more" data-a="more"><span class="chip-icon" style="background:#262A31">' + icon('plus') + '</span><span class="grow"><span class="name">More</span><span class="sub">Swim, hike, dive…</span></span></button>';
  html += '</div></div>';

  html += weekCard(t);
  view.innerHTML = html;
  const ih = document.getElementById('importhome'); if (ih) ih.onchange = e => { const f = e.target.files[0]; if (f) importFile(f); };
}
function shortProgram(y) { const p = y.program || 'Program'; const parts = p.split(':'); return (parts[1] || parts[0]).trim().slice(0, 14); }
function logButton(k, t, slots) {
  const a = act(k);
  let sub = '';
  const l = last(k);
  if (k === 'gym') sub = l ? SPLIT_LABEL[l.split] + ', ' + rel(l.date) : 'Not logged yet';
  else if (k === 'run') {
    const wk = runsThisWeek();
    sub = l ? (l.km ? l.km + ' km ' : '') + rel(l.date) : 'Not logged yet';
    if (l && wk.count >= S.settings.runGoal && diff(t, l.date) > 0) sub = 'Goal done this week';
    if (l && diff(t, l.date) >= 7) sub = 'Last run ' + diff(t, l.date) + ' days ago';
  }
  else if (k === 'yoga') sub = didOn('yoga', t) ? 'Done today' : 'Open today, ' + shortProgram(S.settings.yoga) + ' day ' + S.settings.yoga.day;
  else if (k === 'meditate') sub = slots.morning && slots.evening ? 'Both done today' : slots.morning ? 'Evening open' : slots.evening ? 'Morning open' : 'AM and PM open';
  else sub = l ? (l.min ? l.min + ' min ' : '') + rel(l.date) : 'Not logged yet';
  const late = k === 'run' && l && diff(t, l.date) >= 7;
  return '<button class="logbtn" data-a="log" data-k="' + esc(k) + '"><span class="chip-icon" style="background:' + a.color + ';color:' + a.ink + '">' + icon(actIcon(k)) + '</span><span class="grow"><span class="name">' + esc(a.label) + '</span><span class="sub"' + (late ? ' style="color:#F7B77A"' : '') + '>' + esc(sub) + '</span></span></button>';
}
function runsThisWeek() {
  const mon = mondayOf(today());
  const runs = S.entries.filter(e => e.type === 'run' && e.date >= mon);
  return { count: runs.length, km: runs.reduce((s, r) => s + (r.km || 0), 0) };
}
function weekCard(t) {
  const start = addDays(t, -6);
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const used = new Set();
  let cols = '';
  for (let i = 0; i < 7; i++) {
    const d = addDays(start, i);
    const kinds = [];
    entriesOn(d).forEach(e => { if (!kinds.includes(e.type)) kinds.push(e.type); });
    kinds.forEach(k => used.add(k));
    cols += '<div class="day' + (d === t ? ' today' : '') + '"><span>' + (d === t ? 'Today' : names[parse(d).getDay()]) + '</span><span class="chips">' +
      kinds.slice(0, 4).map(k => { const a = act(k); return '<span class="letter" style="background:' + a.color + ';color:' + a.ink + '">' + esc(a.letter) + '</span>'; }).join('') + '</span></div>';
  }
  const legend = Array.from(used).map(k => '<span>' + esc(act(k).letter) + ' ' + esc(act(k).label) + '</span>').join('');
  return '<div class="card" style="padding:10px;gap:6px"><h2 class="soft" style="font-size:13px;padding:0 4px">Last 7 days</h2><div class="week">' + cols + '</div>' + (legend ? '<div class="legend">' + legend + '</div>' : '') + '</div>';
}

handlers.settings = () => go('settings');
handlers['start-next'] = () => {
  const next = S.settings.cycle[S.settings.cycleIndex % S.settings.cycle.length];
  if (next === 'run') go('run'); else startGym(next);
};
handlers.log = b => {
  const k = b.dataset.k;
  if (k === 'gym') { if (S.draft) go('gym'); else openGymPicker(); }
  else if (k === 'run') go('run');
  else if (k === 'yoga') openYoga();
  else if (k === 'meditate') openMeditate();
  else openActivity(k);
};
handlers.yoga = () => openYoga();
handlers.meditate = () => openMeditate();
handlers.abstain = () => openAbstain();
handlers.more = () => openMore();
handlers['sleep-ok'] = () => { addSleep(today(), S.settings.bed, S.settings.wake, null); toast('Sleep logged'); render(); };
handlers['sleep-edit'] = () => openSleep();
handlers.export = () => exportBackup();

/* ---------- Sheets: yoga ---------- */
function openYoga() {
  const y = S.settings.yoga;
  const doneToday = S.entries.filter(e => e.type === 'yoga' && e.date === today());
  const finished = y.day > y.length;
  let html = '<h2>Yoga</h2>';
  if (finished) {
    html += '<div class="soft">You finished ' + esc(y.program) + '. What\'s next?</div>' + programFields('', 30) +
      '<button class="btn big" data-a="newprog">Start new program</button>';
  } else {
    html += '<div class="card" style="background:#262A31"><div class="small muted">' + esc(y.program) + '</div><div class="cond" style="font-size:34px;line-height:1">Day ' + y.day + '<span class="muted" style="font-size:16px;font-weight:500"> of ' + y.length + '</span></div></div>' +
      (doneToday.length ? '<div class="small" style="color:#FF8A80">Already done today: day ' + esc(doneToday.map(e => e.day || '–').join(', ')) + '</div>' : '') +
      '<div class="stack"><div class="small soft">Style (optional)</div><div class="seg" id="ystyle"><button data-a="style" aria-pressed="false">Vinyasa</button><button data-a="style" aria-pressed="false">Hatha</button><button data-a="style" aria-pressed="false">Other</button></div></div>' +
      '<label class="field">Minutes (optional)<input class="text" id="ymin" inputmode="numeric" placeholder="e.g. 25"></label>' +
      dateField('ydate') +
      '<button class="btn big" data-a="logyoga" style="background:#B3261E;color:#fff">Log day ' + y.day + '</button>' +
      '<details><summary class="small muted" style="min-height:40px;display:flex;align-items:center">Change program</summary>' + programFields(y.program, y.length, y.day) + '<button class="btn quiet" data-a="saveprog" style="width:100%;margin-top:8px">Save program</button></details>';
  }
  openSheet(html, (a, b) => {
    if (a === 'style') { sheet.querySelectorAll('#ystyle button').forEach(x => x.setAttribute('aria-pressed', x === b && b.getAttribute('aria-pressed') !== 'true' ? 'true' : 'false')); }
    if (a === 'logyoga') {
      const st = sheet.querySelector('#ystyle [aria-pressed="true"]');
      const e = { id: uid(), t: Date.now(), type: 'yoga', date: val('#ydate') || today(), program: y.program, day: y.day, min: num(val('#ymin')) || null, style: st ? st.textContent : null };
      S.entries.push(e); y.day += 1; save(); closeSheet(); render();
      toast('Yoga day ' + e.day + ' logged', 'Undo', () => { S.entries = S.entries.filter(x => x.id !== e.id); y.day -= 1; save(); render(); });
      if (y.day > y.length) setTimeout(openYoga, 400);
    }
    if (a === 'saveprog' || a === 'newprog') {
      y.program = val('#pname') || y.program; y.length = Math.max(1, num(val('#plen')) || 30); y.day = a === 'newprog' ? 1 : Math.max(1, num(val('#pday')) || 1);
      save(); closeSheet(); render(); toast('Program saved');
    }
  });
}
function programFields(name, len, day) {
  return '<div class="stack" style="margin-top:8px"><label class="field">Program name<input class="text" id="pname" value="' + esc(name) + '" placeholder="e.g. Yoga with Adriene: Center"></label>' +
    '<div class="row"><label class="field grow">Days<input class="text" id="plen" inputmode="numeric" value="' + esc(len) + '"></label>' +
    (day ? '<label class="field grow">Current day<input class="text" id="pday" inputmode="numeric" value="' + esc(day) + '"></label>' : '') + '</div></div>';
}

/* ---------- Sheets: meditate ---------- */
function openMeditate(day) {
  const t = DATE_RE.test(day || '') && day <= today() ? day : today();
  const s = medSlots(t);
  const slotBtn = (slot, label) => s[slot]
    ? '<button class="btn big quiet" data-a="m-undo" data-slot="' + slot + '">' + icon('check', ' style="width:18px;height:18px"') + label + ' done</button>'
    : '<button class="btn big" data-a="m-log" data-slot="' + slot + '" style="background:#F2D45C;color:#0F131A">Log ' + label.toLowerCase() + '</button>';
  const html = '<h2>Meditate</h2><div class="small muted">One tap logs a session' + (t === today() ? ' for today.' : ' for ' + short(t) + '.') + '</div>' +
    dateField('mdate', t) +
    slotBtn('morning', 'Morning') + slotBtn('evening', 'Evening') +
    '<label class="field">Minutes<input class="text" id="mmin" inputmode="numeric" value="10"></label>';
  openSheet(html, (a, b) => {
    const slot = b.dataset.slot;
    if (a === 'm-log') {
      const e = { id: uid(), t: Date.now(), type: 'meditate', date: t, slot, min: num(val('#mmin')) || 10 };
      S.entries.push(e); save(); closeSheet(); render(); toast((slot === 'morning' ? 'Morning' : 'Evening') + ' meditation logged' + (t === today() ? '' : ' for ' + short(t)));
    }
    if (a === 'm-undo') {
      const idx = S.entries.findIndex(e => e.type === 'meditate' && e.date === t && (e.slot || 'evening') === slot);
      if (idx >= 0) { S.entries.splice(idx, 1); save(); }
      closeSheet(); render(); toast('Session removed');
    }
  });
  const md = sheet.querySelector('#mdate');
  if (md) md.addEventListener('change', () => { if (DATE_RE.test(md.value) && md.value !== t) openMeditate(md.value); });
}

/* ---------- Sheets: generic activity ---------- */
function openActivity(kind) {
  const a = act(kind);
  const l = last(kind);
  const dist = a.dist;
  const html = '<div class="row"><span class="chip-icon" style="background:' + a.color + ';color:' + a.ink + '">' + icon(actIcon(kind)) + '</span><h2>' + esc(a.label) + '</h2></div>' +
    '<div class="row"><label class="field grow">Minutes<input class="text" id="amin" inputmode="numeric" value="' + (l && l.min ? l.min : '') + '" placeholder="60" autofocus></label>' +
    (dist ? '<label class="field grow">Distance (' + dist + ')<input class="text" id="adist" inputmode="decimal" placeholder="optional"></label>' : '') + '</div>' +
    (kind === 'swim' ? '<div class="seg" id="astyle"><button data-a="st" aria-pressed="false">Freestyle</button><button data-a="st" aria-pressed="false">Breast</button><button data-a="st" aria-pressed="false">Mix</button><button data-a="st" aria-pressed="false">Open water</button></div>' : '') +
    '<label class="field">Note<input class="text" id="anote" placeholder="How was it?"></label>' + dateField('adate') +
    '<button class="btn big" data-a="save-act">Save</button>';
  openSheet(html, (x, b) => {
    if (x === 'st') sheet.querySelectorAll('#astyle button').forEach(y => y.setAttribute('aria-pressed', y === b ? 'true' : 'false'));
    if (x === 'save-act') {
      const st = sheet.querySelector('#astyle [aria-pressed="true"]');
      const e = { id: uid(), t: Date.now(), type: kind, date: val('#adate') || today(), min: num(val('#amin')) || null, note: val('#anote') || '' };
      if (dist && val('#adist')) e.dist = num(val('#adist'));
      if (st) e.style = st.textContent;
      S.entries.push(e); save(); closeSheet(); render();
      toast(a.label + ' logged', 'Undo', () => { S.entries = S.entries.filter(z => z.id !== e.id); save(); render(); });
    }
  });
}
function openMore() {
  const kinds = allKinds().filter(k => !S.settings.pinned.includes(k));
  const html = '<h2>Log something else</h2><div class="logs">' +
    kinds.map(k => { const a = act(k); return '<button class="logbtn" data-a="pick" data-k="' + esc(k) + '"><span class="chip-icon" style="background:' + a.color + ';color:' + a.ink + '">' + icon(actIcon(k)) + '</span><span class="name">' + esc(a.label) + '</span></button>'; }).join('') +
    '</div><div class="row"><input class="text grow" id="newact" placeholder="New activity, e.g. Freediving"><button class="btn" data-a="addact">Add</button></div>';
  openSheet(html, (a, b) => {
    if (a === 'pick') { const k = b.dataset.k; closeSheet(); k === 'gym' ? openGymPicker() : k === 'run' ? go('run') : k === 'yoga' ? openYoga() : k === 'meditate' ? openMeditate() : openActivity(k); }
    if (a === 'addact') {
      const name = val('#newact').trim(); if (!name) return;
      const id = 'c-' + uid();
      S.settings.custom.push({ id, label: name }); save(); closeSheet(); openActivity(id);
    }
  });
}

/* ---------- Sheets: sleep ---------- */
function addSleep(date, bed, wake, energy) {
  S.sleep = S.sleep.filter(s => s.date !== date);
  S.sleep.push({ id: uid(), date, bed, wake, hours: Math.round(hoursBetween(bed, wake) * 10) / 10, energy });
  save();
}
function openSleep() {
  const html = '<h2>Last night</h2><div class="row"><label class="field grow">Bed<input class="text" type="time" id="sbed" value="' + esc(S.settings.bed) + '"></label><label class="field grow">Up<input class="text" type="time" id="swake" value="' + esc(S.settings.wake) + '"></label></div>' +
    '<div class="stack"><div class="small soft">Energy this morning</div><div class="seg" id="senergy">' + [1, 2, 3, 4, 5].map(n => '<button data-a="en" aria-pressed="false">' + n + '</button>').join('') + '</div><div class="tiny muted">1 is drained, 5 is full of energy.</div></div>' +
    '<button class="btn big" data-a="ssave">Save</button>';
  openSheet(html, (a, b) => {
    if (a === 'en') sheet.querySelectorAll('#senergy button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    if (a === 'ssave') {
      const en = sheet.querySelector('#senergy [aria-pressed="true"]');
      addSleep(today(), val('#sbed') || S.settings.bed, val('#swake') || S.settings.wake, en ? Number(en.textContent) : null);
      closeSheet(); render(); toast('Sleep logged');
    }
  });
}

/* ---------- Sheets: 0,0 ---------- */
function openAbstain() {
  const A = S.abstain;
  const line = (which, label) => {
    const d = abstainDays(which);
    if (d == null) return '<label class="field">' + label + ': last time it happened<input class="text" type="date" id="since-' + which + '" max="' + today() + '"></label>';
    const start = A.start || A[which];
    const total = Math.max(0, diff(today(), start));
    const slipDays = new Set(A.slips.filter(s => s.what === which).map(s => s.date)).size;
    return '<div class="card" style="background:#262A31;gap:4px"><div class="between"><span class="cond" style="font-size:30px">' + d + ' <span style="font-size:14px;font-weight:500;font-stretch:100%" class="muted">days ' + label.toLowerCase() + '</span></span></div>' +
      '<div class="tiny muted">Since ' + short(A[which]) + '. Clean on ' + (total - slipDays) + ' of ' + total + ' days since ' + short(start) + '.</div>' +
      '<button class="btn danger" data-a="slip" data-w="' + which + '" style="margin-top:6px">' + (which === 'smoke' ? 'I smoked' : 'I had a drink') + '</button></div>';
  };
  const needSetup = A.smoke == null || A.alcohol == null;
  const html = '<h2>0,0</h2><div class="small muted">These count up on their own. Only tap if something happened.</div>' +
    line('smoke', 'Smoke-free') + line('alcohol', 'Alcohol-free') +
    (needSetup ? '<button class="btn big" data-a="setsince">Save start dates</button>' : '') +
    '<div id="slipbox"></div>';
  openSheet(html, (a, b) => {
    if (a === 'setsince') {
      ['smoke', 'alcohol'].forEach(w => { const v = val('#since-' + w); if (v) A[w] = v; });
      const dates = [A.smoke, A.alcohol].filter(Boolean).sort();
      if (!A.start && dates.length) A.start = dates[0];
      save(); closeSheet(); render();
    }
    if (a === 'slip') {
      const w = b.dataset.w;
      sheet.querySelector('#slipbox').innerHTML = '<div class="card" style="background:#262A31">' + dateField('slipdate') +
        '<label class="field">What was going on? (optional)<input class="text" id="slipnote" placeholder="Party, stress, a friend offered…"></label>' +
        '<button class="btn big light" data-a="slipsave" data-w="' + w + '">Save and start again</button></div>';
      sheet.scrollTop = sheet.scrollHeight;
    }
    if (a === 'slipsave') {
      const w = b.dataset.w; const d = val('#slipdate') || today();
      A.slips.push({ id: uid(), what: w, date: d, note: val('#slipnote') || '' });
      if (!A[w] || d > A[w]) A[w] = d;
      save(); closeSheet(); render(); toast('Saved. Day 0, keep going.');
    }
  });
}

/* ---------- Gym ---------- */
function openGymPicker() {
  const next = S.settings.cycle[S.settings.cycleIndex % S.settings.cycle.length];
  const html = '<h2>Which session?</h2>' + ['legs', 'push', 'pull'].map(s =>
    '<button class="btn big ' + (s === next ? '' : 'quiet') + '" data-a="split" data-s="' + s + '">' + SPLIT_LABEL[s] + (s === next ? ' (next in your cycle)' : '') + '</button>').join('');
  openSheet(html, (a, b) => { if (a === 'split') { closeSheet(); startGym(b.dataset.s); } });
}
function startGym(split) {
  if (S.draft && S.draft.split !== split && S.draft.exercises.some(x => x.sets.some(s => s.done))) {
    const D = S.draft, n = D.exercises.reduce((a, x) => a + x.sets.filter(st => st.done).length, 0);
    openSheet('<h2>' + SPLIT_LABEL[D.split] + ' session is still open</h2><div class="soft">' + (D.editId ? 'You were editing ' + SPLIT_LABEL[D.split] + ' from ' + short(D.date) + '.' : 'From ' + short(D.date) + ', ' + n + ' set' + (n === 1 ? '' : 's') + ' ticked, not finished yet.') + ' What do you want to do before you start ' + SPLIT_LABEL[split] + '?</div>' +
      '<button class="btn big" data-a="open">Open ' + SPLIT_LABEL[D.split] + '</button>' +
      '<button class="btn big quiet" data-a="drop" style="color:#FF8A80">' + (D.editId ? 'Cancel editing' : 'Discard it') + ' and start ' + SPLIT_LABEL[split] + '</button>', a => {
      closeSheet();
      if (a === 'open') go('gym');
      if (a === 'drop') { const old = S.draft; S.draft = null; save(); startGym(split); toast(SPLIT_LABEL[old.split] + ' ' + (old.editId ? 'editing cancelled' : 'discarded'), old.editId ? null : 'Undo', old.editId ? null : () => { S.draft = old; save(); go('gym'); }); }
    });
    return;
  }
  if (!S.draft || S.draft.split !== split) {
    S.draft = { split, date: today(), started: Date.now(), sel: null, exercises: exList(split).map(id => draftEx(id)) };
    S.draft.exercises[0].open = true;
    save();
  }
  go('gym');
}
function draftEx(id) {
  const ex = EXMAP[id];
  const sug = suggestion(id);
  const sets = sug.sets.map(s => Object.assign({ done: false }, s));
  const on = onceFor(id); if (on && on.w != null && ex.mode === 'reps') sets.forEach(st => { st.w = on.w; });
  const mode = S.settings.leftMode;
  if (ex.extra && ex.mode === 'reps' && mode !== 'off' && sets.length) {
    const nl = mode === 'r2l4' ? 2 : 1;
    if (mode === 'r2l4' && sets.length > 2) sets.length = 2;
    for (let k = 0; k < nl; k++) {
      const src = (!sug.up && sug.prevL && sug.prevL[k]) || sets[0];
      sets.push({ w: src.w, r: src.r, l: 1, done: false });
    }
  }
  return { id, open: false, up: sug.up, first: sug.first, prevText: sug.prev ? describeSets(sug.prev, ex.mode) : '', sets };
}
function catchupBadge(ex) {
  const mode = S.settings.leftMode;
  if (ex.extra && ex.mode === 'reps' && mode !== 'off') {
    return '<span class="catchup"><b>L</b>' + (mode === 'r2l4' ? 'Left 4 sets, right 2' : 'Left one extra set') + '</span><span class="tag">One side at a time, left first</span>';
  }
  return ex.uni ? '<span class="tag">One side at a time, left first</span>' : '';
}
function setLabel(x, j) {
  const s = x.sets[j];
  if (s.l) { let m = 0; for (let k = 0; k <= j; k++) if (x.sets[k].l) m++; return 'Left +' + m; }
  let n = 0; for (let k = 0; k <= j; k++) if (!x.sets[k].l) n++;
  return 'Set ' + n;
}
function renderGym() {
  let D = S.draft;
  if (!D) { go('home'); return; }
  if (!D.editId && D.date !== today() && !D.exercises.some(x => x.sets.some(st => st.done))) {
    D = S.draft = { split: D.split, date: today(), started: Date.now(), sel: null, exercises: exList(D.split).map(id => draftEx(id)) };
    D.exercises[0].open = true; save();
  }
  D.exercises.forEach((x, k) => {
    const ex = EXMAP[x.id];
    if (!ex || !ex.extra || ex.mode !== 'reps' || x.sets.some(st => st.done)) return;
    const want = S.settings.leftMode === 'r2l4' ? 2 : S.settings.leftMode === 'plus1' ? 1 : 0;
    if (x.sets.filter(st => st.l).length !== want) { const nx = draftEx(x.id); nx.open = x.open; if (x.note) nx.note = x.note; D.exercises[k] = nx; if (D.sel && D.sel[0] === k) D.sel = null; }
  });
  const have = new Set(D.exercises.map(x => slotOf(x.id)));
  const list = exList(D.split);
  const missing = list.filter(id => !have.has(slotOf(id)));
  if (missing.length) {
    missing.forEach(id => {
      const pos = list.indexOf(id);
      const after = pos > 0 ? D.exercises.findIndex(x => slotOf(x.id) === slotOf(list[pos - 1])) : -1;
      D.exercises.splice(after + 1, 0, draftEx(id));
    });
    D.sel = null; save();
  }
  if (!D.sel) {
    const oi = D.exercises.findIndex(x => x.open);
    if (oi >= 0) { const sj = D.exercises[oi].sets.findIndex(s => !s.done); if (sj >= 0) D.sel = [oi, sj]; }
  }
  const doneEx = D.exercises.filter(x => x.sets.length && x.sets.every(s => s.done)).length;
  let html = '<div class="row"><button class="iconbtn" data-a="home" aria-label="Back">' + icon('back') + '</button><div class="grow"><h1>' + SPLIT_LABEL[D.split] + '</h1><div class="small muted">' + doneEx + ' of ' + D.exercises.length + ' done</div></div>' +
    '<div style="text-align:right"><div class="cond" id="elapsed" style="font-size:26px;line-height:1">' + (D.firstAt ? clock(Date.now() - D.firstAt) : '0:00') + '</div><div class="tiny muted">' + (D.firstAt ? 'workout time' : 'starts with set 1') + '</div></div></div>' +
    '<div id="restbar" class="restbar" hidden></div>';
  const WARM = {
    push: ['Arm circles, 20 forwards and 20 backwards', '10 push-ups against a wall or bench', '1 easy set of Incline Press with about half your weight, 12 reps'],
    pull: ['Arm circles, 20 forwards and 20 backwards', '10 hip hinges without weight, hands on your hips', '1 easy set of Two-Arm Row with about half your weight, 12 reps'],
    legs: ['2 × 15 glute bridges, no weight', '10 slow bodyweight squats', '10 leg swings per leg, forwards and sideways']
  };
  if (WARM[D.split]) html += '<div class="card" style="padding:10px 14px;gap:4px"><div class="between"><span style="font-weight:600;font-size:14px">Warm-up</span><span class="tiny muted">about 5 min, keep it light</span></div>' + WARM[D.split].map(w => '<div class="small muted">• ' + esc(w) + '</div>').join('') + '</div>';
  D.exercises.forEach((x, i) => { html += exCard(x, i); });
  if (!D.exercises.some(x => EXMAP[x.id].split === 'core')) {
    html += '<button class="btn big quiet" data-a="addcore" style="border:1.5px dashed #3A3F48;background:transparent">' + icon('plus', ' style="width:18px;height:18px"') + 'Add core finisher: abs and plank</button>';
  }
  if (D.split !== 'core') html += '<button class="btn quiet" data-a="addex" style="background:transparent;color:#C9CDD4">' + icon('plus', ' style="width:18px;height:18px"') + 'Add your own exercise to ' + SPLIT_LABEL[D.split] + '</button>';
  html += '<button class="btn big light" data-a="finish">' + (D.editId ? 'Save changes' : 'Finish session') + '</button>' +
    '<button class="btn quiet" data-a="discard" style="background:transparent;color:#8D939E">' + (D.editId ? 'Cancel editing' : 'Discard session') + '</button>' +
    '<div class="tiny muted" style="text-align:center">Saved on your phone as you go, even offline.</div>';
  view.innerHTML = html;
  tickRest();
}
/* ---------- Rest timer ---------- */
let audioCtx = null;
function unlockAudio() {
  try { if (navigator.audioSession && navigator.audioSession.type !== 'ambient') navigator.audioSession.type = 'ambient'; } catch (e) { /* not supported */ }
  try { if (!audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) audioCtx = new AC(); } if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume(); } catch (e) { audioCtx = null; }
}
const TONES = {
  tick:   { label: 'Tick',   notes: [[2000, 0, 0.04, 0.25]], type: 'square' },
  ding:   { label: 'Ding',   notes: [[1320, 0, 0.35, 0.3]], type: 'sine' },
  wood:   { label: 'Wood',   notes: [[520, 0, 0.09, 0.45]], type: 'triangle' },
  double: { label: 'Double', notes: [[880, 0, 0.16, 0.3], [880, 0.25, 0.16, 0.3]], type: 'sine' }
};
function playTone(name) {
  unlockAudio();
  if (!audioCtx) return;
  const t = TONES[name] || TONES.ding;
  try {
    t.notes.forEach(([f, start, len, vol]) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = t.type; o.frequency.value = f; o.connect(g); g.connect(audioCtx.destination);
      const at = audioCtx.currentTime + start;
      g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
      o.start(at); o.stop(at + len + 0.02);
    });
  } catch (e) { /* no sound */ }
}
function beep() {
  if (S.settings.rest.sound) playTone(S.settings.rest.tone);
  if (navigator.vibrate) navigator.vibrate(120);
}
/* Keep the screen on during a workout, so the timer and its sound keep working. */
let wakeLock = null;
async function updateWakeLock() {
  const want = route === 'gym' && S.draft && S.settings.rest.awake !== false && !document.hidden;
  try {
    if (want && !wakeLock && navigator.wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
    if (!want && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (e) { wakeLock = null; }
}
document.addEventListener('visibilitychange', updateWakeLock);
function clock(ms) { const sec = Math.max(0, Math.floor(ms / 1000)); const h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s2 = sec % 60; return (h ? h + ':' + pad(m) : m) + ':' + pad(s2); }
function markActive() { const now = Date.now(); if (!S.draft.firstAt) S.draft.firstAt = now; S.draft.lastAt = now; }
function startRest(exId) {
  unlockAudio();
  markActive();
  const sec = COMPOUND[exId] ? S.settings.rest.big : S.settings.rest.small;
  S.draft.rest = { end: Date.now() + sec * 1000, total: sec, beeped: false };
}
function tickRest() {
  const el = document.getElementById('elapsed');
  if (el && S.draft && S.draft.firstAt) el.textContent = clock(Date.now() - S.draft.firstAt);
  const bar = document.getElementById('restbar');
  if (!bar) return;
  const R = route === 'gym' && S.draft && S.draft.rest;
  if (!R) { bar.hidden = true; return; }
  const left = Math.ceil((R.end - Date.now()) / 1000);
  bar.hidden = false;
  if (left > 0) {
    const pct = Math.max(0, Math.min(100, Math.round((1 - left / R.total) * 100)));
    const html = '<div class="row" style="gap:8px"><div class="grow"><div class="small soft">Rest</div><div class="cond" style="font-size:30px;line-height:1">' + mmss(left) + '</div></div>' +
      '<button class="btn quiet" data-a="restadj" data-d="-15" style="padding:0 12px">−15 s</button><button class="btn quiet" data-a="restadj" data-d="15" style="padding:0 12px">+15 s</button><button class="btn quiet" data-a="restskip" style="padding:0 12px">Skip</button></div>' +
      '<div class="restprog"><span style="width:' + pct + '%"></span></div>';
    if (bar.dataset.mode !== 'run' || bar.dataset.left !== String(left)) { bar.innerHTML = html; bar.dataset.mode = 'run'; bar.dataset.left = String(left); }
    bar.classList.remove('over');
  } else {
    if (!R.beeped) { R.beeped = true; save(); if (!document.hidden) beep(); }
    if (bar.dataset.mode !== 'over') {
      bar.innerHTML = '<div class="row" style="gap:8px"><div class="grow" style="font-weight:700;font-size:17px">Rest over. Next set.</div><button class="btn" data-a="restskip" style="padding:0 14px">OK</button></div>';
      bar.dataset.mode = 'over';
    }
    bar.classList.add('over');
    if (left < -60) { delete S.draft.rest; save(); bar.hidden = true; }
  }
}
setInterval(tickRest, 500);
handlers.restadj = b => { const R = S.draft && S.draft.rest; if (!R) return; const d = Number(b.dataset.d) * 1000; R.end = Math.max(Date.now() + 1000, R.end + d); R.total = Math.max(R.total, Math.ceil((R.end - Date.now()) / 1000)); save(); document.getElementById('restbar').dataset.mode = ''; tickRest(); };
handlers.restskip = () => { if (S.draft) { delete S.draft.rest; save(); } tickRest(); };
function exCard(x, i) {
  const ex = EXMAP[x.id];
  const allDone = x.sets.length && x.sets.every(s => s.done);
  const time = ex.mode === 'time';
  let sub = x.first ? 'First time: set your weight' : 'Last time: ' + x.prevText;
  if (time) sub = x.first ? 'Hold for time' : 'Last time: ' + x.prevText;
  if (allDone) sub = 'Today: ' + describeSets(x.sets, ex.mode);
  let h = '<div class="ex' + (x.open ? ' active' : '') + (allDone && !x.open ? ' done' : '') + '"' + (x.open ? '' : ' data-a="toggle" data-i="' + i + '" style="cursor:pointer"') + '>' +
    '<div class="row"><button class="head grow" data-a="toggle" data-i="' + i + '"><span class="grow"><span class="name" style="display:block">' + esc(ex.name) + (allDone ? ' ✓' : '') + '</span>' + catchupBadge(ex) + '<span class="small muted" style="display:block">' + esc(sub) + '</span></span></button>';
  if (!x.first && !allDone && !onceFor(x.id)) h += '<button class="btn ' + (x.up ? 'orange' : 'ghost') + '" data-a="same" data-i="' + i + '" style="padding:0 12px;font-size:13px">' + (x.up ? 'Log ' + (x.sets[0].w) + ' kg' : '✓ Same') + '</button>';
  h += '</div>';
  if (x.up && !allDone) h += '<div class="up">' + icon('up') + '' + (REP_MAX[x.id] ? 'You hit ' + REP_MAX[x.id] + ' reps. Go a little heavier and start again at ' + (REP_MAX[x.id] - 3) + '.' : 'You hit 12 reps. Go heavier and start again at 8.') + '</div>';
  const ln = !allDone ? lastNoteFor(x.id) : null;
  const on = !allDone ? onceFor(x.id) : null;
  if (on) h += '<div class="lastnote"><span class="tiny" style="color:#F2994A;font-weight:600">Just for this time</span><span>' + esc(on.text) + '</span></div>';
  if (ln) h += '<div class="lastnote"><span class="tiny" style="color:#9DB8FF;font-weight:600">Your note from ' + short(ln.date) + '</span><span>' + esc(ln.text) + '</span></div>';
  if (x.note) h += '<button class="mynote" data-a="exnote" data-i="' + i + '"><span class="tiny muted">Note for next time</span><span>' + esc(x.note) + '</span></button>';
  else if (allDone || x.open) h += '<button class="tiny" data-a="exnote" data-i="' + i + '" style="align-self:flex-start;color:#9DB8FF;font-weight:600;min-height:36px">+ Note for next time</button>';
  if (canSwitchMode(x.id) && x.open && !x.sets.some(s => s.done)) {
    h += '<div class="seg">' + [['reps', 'Reps and kg'], ['time', 'Seconds']].map(m => '<button data-a="exmode" data-i="' + i + '" data-m="' + m[0] + '" aria-pressed="' + (ex.mode === m[0]) + '" style="font-size:13px">' + m[1] + '</button>').join('') + '</div>';
  }
  const slot = slotOf(x.id);
  if (SLOTS[slot] && x.open && !x.sets.some(s => s.done)) {
    h += '<div class="stack" style="gap:6px"><div class="tiny muted">What does this gym have? Each one keeps its own numbers.</div><div class="seg">' + SLOTS[slot].map(v => '<button data-a="variant" data-i="' + i + '" data-v="' + v + '" aria-pressed="' + (v === x.id) + '" style="font-size:13px">' + VARIANT_LABEL[v] + '</button>').join('') + '</div></div>';
  }
  if (x.open) {
    if (ex.extra && ex.mode === 'reps' && S.settings.leftMode !== 'off') {
      const nb = x.sets.filter(st => !st.l).length, nl = x.sets.filter(st => st.l).length;
      h += '<div class="catchup-box"><b>Left side catch-up</b><span>' + (nb === 1 ? 'Set 1: both arms.' : 'Sets 1 to ' + nb + ': both arms, left first.') + ' Then ' + (nl === 1 ? '1 extra set' : nl + ' extra sets') + ' for the left arm only (Left +1' + (nl > 1 ? ', Left +2' : '') + '). Same weight and reps as the right.</span></div>';
    }
    h += '<div class="cue">' + esc(ex.cue) + '</div><div class="tempo"><b>Tempo</b> ' + esc(TEMPO[x.id] || TEMPO_DEFAULT) + '</div>' + videoLinks(x.id) + '<div class="stack" style="gap:6px">';
    x.sets.forEach((s, j) => {
      const sel = S.draft.sel && S.draft.sel[0] === i && S.draft.sel[1] === j;
      if (sel) {
        h += '<div class="editor"><div class="between small soft"><span>' + setLabel(x, j) + '</span><span class="muted">' + (time ? 'seconds' : s.l ? 'extra set, left arm only' : (REP_MAX[x.id] ? (REP_MAX[x.id] - 3) + ' to ' + REP_MAX[x.id] + ' reps' : '8 to 12 reps')) + '</span></div><div class="row" style="gap:8px">' +
          (time ? stepper('s', s.s, 'sec', 5) : stepper('w', s.w, 'kg', 2.5) + stepper('r', s.r, 'reps', 1)) +
          '</div><button class="btn" data-a="setdone" data-i="' + i + '" data-j="' + j + '">Done: ' + setLabel(x, j) + '</button></div>';
      } else {
        h += '<div class="setrow' + (s.done ? ' done' : '') + '"><span class="small ' + (s.l ? '" style="color:#F7B77A;font-weight:600"' : 'muted"') + '>' + setLabel(x, j) + '</span>' +
          '<button data-a="sel" data-i="' + i + '" data-j="' + j + '" style="text-align:left;font-weight:600;min-height:44px;grid-column:span 2">' +
          (time ? (s.s || 0) + ' s' : (s.w !== '' && s.w != null ? s.w + ' kg' : '– kg') + '&nbsp;&nbsp;× ' + s.r) + '</button>' +
          '<button class="check" data-a="tick" data-i="' + i + '" data-j="' + j + '" aria-label="' + (s.done ? 'Mark ' + setLabel(x, j) + ' not done' : 'Mark ' + setLabel(x, j) + ' done') + '">' + (s.done ? icon('check') : '') + '</button></div>';
      }
    });
    h += '</div><div class="row" style="gap:8px"><button class="btn quiet grow" data-a="addset" data-i="' + i + '" style="font-size:13px">Add set</button>' +
      (x.sets.length > 1 ? '<button class="btn quiet grow" data-a="rmset" data-i="' + i + '" style="font-size:13px">Remove last set</button>' : '') + '</div>' +
      (ex.custom ? '<button class="btn quiet" data-a="rmex" data-i="' + i + '" style="background:transparent;color:#8D939E;font-size:13px">Remove ' + esc(ex.name) + ' from ' + SPLIT_LABEL[ex.split] + '</button>' : '');
  }
  return h + '</div>';
}
function videoLinks(id) {
  const own = (S.settings.videos || {})[id];
  const list = own ? [{ url: own, note: 'Your own video' }] : (VIDEOS[id] || []).map(x => ({ url: x.url || 'https://www.youtube.com/watch?v=' + x.v, note: x.note }));
  let h = '<div class="vids">';
  list.forEach((x, k) => {
    h += '<a class="vid" href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer"' + (k ? ' aria-label="Alternative video: ' + esc(x.note) + '"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>' + (k ? 'Alternative: incline bench' : 'Video') + '</a>' + (x.note && !k ? '<span class="tiny muted" style="flex-basis:100%">' + esc(x.note) + '</span>' : '');
  });
  h += '<button class="tiny" data-a="setvid" data-id="' + esc(id) + '" style="color:#8D939E;min-height:32px">' + (own ? 'Change your link' : list.length ? 'Use your own video' : 'Add a video link') + '</button></div>';
  return h;
}
handlers.setvid = b => {
  const id = b.dataset.id; const own = (S.settings.videos || {})[id] || '';
  openSheet('<h2>Video for ' + esc(EXMAP[id].name) + '</h2><div class="small muted">Paste a link, for example from YouTube. It replaces the suggested video.</div>' +
    '<label class="field">Link<input class="text" id="vidurl" value="' + esc(own) + '" placeholder="https://…" autocapitalize="off" autocorrect="off" inputmode="url"></label>' +
    '<button class="btn big" data-a="vidsave">Save</button>' + (own ? '<button class="btn quiet" data-a="vidclear">Back to the suggested video</button>' : ''), a => {
    S.settings.videos = S.settings.videos || {};
    if (a === 'vidsave') {
      const u = val('#vidurl').trim();
      if (!/^https:\/\/[^\s"'<>]+$/.test(u)) { toast('Link must start with https://'); return; }
      S.settings.videos[id] = u; save(); closeSheet(); renderGym(); toast('Video saved');
    }
    if (a === 'vidclear') { delete S.settings.videos[id]; save(); closeSheet(); renderGym(); }
  });
};
function stepper(field, value, unit, step) {
  return '<div class="stepper grow"><button data-a="step" data-f="' + field + '" data-d="-' + step + '" aria-label="Less ' + unit + '">−</button>' +
    '<span class="grow" style="display:flex;flex-direction:column;align-items:center"><input inputmode="decimal" data-f="' + field + '" value="' + esc(value == null ? '' : value) + '" placeholder="0" aria-label="' + unit + '"><span class="tiny muted">' + unit + '</span></span>' +
    '<button data-a="step" data-f="' + field + '" data-d="' + step + '" aria-label="More ' + unit + '">+</button></div>';
}
function selSet() { const D = S.draft; if (!D || !D.sel) return null; return D.exercises[D.sel[0]].sets[D.sel[1]]; }
view.addEventListener('input', e => {
  const f = e.target.dataset.f; if (!f || route !== 'gym') return;
  const s = selSet(); if (!s) return;
  s[f] = f === 'w' ? (e.target.value === '' ? '' : num(e.target.value)) : num(e.target.value);
  save();
});
handlers.home = () => go('home');
handlers.toggle = b => { const i = +b.dataset.i; const x = S.draft.exercises[i]; x.open = !x.open; if (S.draft.sel && (S.draft.sel[0] === i || x.open)) S.draft.sel = null; if (x.open) S.draft.exercises.forEach((y, k) => { if (k !== i) y.open = false; }); save(); renderGym(); };
handlers.same = b => {
  const x = S.draft.exercises[+b.dataset.i];
  x.sets.forEach(s => { s.done = true; }); x.open = false;
  startRest(x.id);
  const nx = S.draft.exercises.find(y => !y.sets.every(s => s.done)); S.draft.exercises.forEach(y => { y.open = y === nx; });
  S.draft.sel = null; save(); renderGym();
};
handlers.sel = b => { S.draft.sel = [+b.dataset.i, +b.dataset.j]; save(); renderGym(); };
handlers.tick = b => { const x = S.draft.exercises[+b.dataset.i]; const s = x.sets[+b.dataset.j]; s.done = !s.done; if (s.done) startRest(x.id); save(); renderGym(); };
handlers.step = b => {
  const s = selSet(); if (!s) return;
  const f = b.dataset.f, d = Number(b.dataset.d);
  const cur = num(s[f] === '' ? 0 : s[f]);
  s[f] = Math.max(0, Math.round((cur + d) * 10) / 10);
  save(); renderGym();
};
handlers.setdone = b => {
  const i = +b.dataset.i, j = +b.dataset.j; const x = S.draft.exercises[i];
  x.sets[j].done = true;
  startRest(x.id);
  const nj = x.sets.findIndex(s => !s.done);
  if (nj >= 0) {
    if (x.first) { x.sets[nj].w = x.sets[j].w; x.sets[nj].r = x.sets[j].r; if (x.sets[j].s) x.sets[nj].s = x.sets[j].s; }
    S.draft.sel = [i, nj];
  } else {
    S.draft.sel = null; x.open = false;
    const ni = S.draft.exercises.findIndex(y => !y.sets.every(s => s.done));
    if (ni >= 0) S.draft.exercises[ni].open = true;
  }
  save(); renderGym();
};
handlers.addset = b => {
  const x = S.draft.exercises[+b.dataset.i];
  const base = x.sets.filter(s => !s.l); const l = base[base.length - 1] || x.sets[x.sets.length - 1];
  const at = x.sets.findIndex(s => s.l);
  const ns = Object.assign({}, l, { done: false }); delete ns.l;
  if (at >= 0) x.sets.splice(at, 0, ns); else x.sets.push(ns);
  S.draft.sel = null; save(); renderGym();
};
handlers.exnote = b => {
  const i = +b.dataset.i; const x = S.draft.exercises[i];
  openSheet('<h2>Note: ' + esc(EXMAP[x.id].name) + '</h2><div class="small muted">You will see it next time you do this exercise. Tap the mic on your keyboard to dictate.</div>' +
    '<textarea class="text" id="exnotetext" maxlength="300" autofocus placeholder="e.g. Left shoulder felt tight, try 1 kg less">' + esc(x.note || '') + '</textarea>' +
    '<button class="btn big" data-a="exnotesave">Save note</button>' + (x.note ? '<button class="btn quiet" data-a="exnotedel">Delete note</button>' : ''), a => {
    if (a === 'exnotesave') { x.note = val('#exnotetext').trim().slice(0, 300); if (!x.note) delete x.note; save(); closeSheet(); renderGym(); }
    if (a === 'exnotedel') { delete x.note; save(); closeSheet(); renderGym(); }
  });
};
handlers.exmode = b => {
  const i = +b.dataset.i; const x = S.draft.exercises[i]; const m = b.dataset.m;
  if (x.sets.some(st => st.done) || EXMAP[x.id].mode === m) return;
  S.settings.exMode = S.settings.exMode || {}; S.settings.exMode[x.id] = m; rebuildExMap();
  const nx = draftEx(x.id); nx.open = true; if (x.note) nx.note = x.note; S.draft.exercises[i] = nx; S.draft.sel = null; save(); renderGym();
};
handlers.variant = b => {
  const i = +b.dataset.i, v = b.dataset.v; const x = S.draft.exercises[i];
  if (x.id === v || x.sets.some(s => s.done)) return;
  S.settings.variants = S.settings.variants || {}; S.settings.variants[slotOf(v)] = v;
  const nx = draftEx(v); nx.open = true; S.draft.exercises[i] = nx; S.draft.sel = null; save(); renderGym();
};
handlers.addex = () => {
  const sp = S.draft.split;
  openSheet('<h2>New exercise for ' + SPLIT_LABEL[sp] + '</h2><label class="field">Name<input class="text" id="exname" autofocus placeholder="e.g. Glute Bridge"></label>' +
    '<label class="field">Tip (optional)<input class="text" id="excue" placeholder="How to do it well"></label>' +
    '<div class="stack"><div class="small soft">Sets</div><div class="seg" id="exsets"><button data-a="exs" aria-pressed="true">3</button><button data-a="exs" aria-pressed="false">4</button></div></div>' +
    '<button class="btn big" data-a="exsave">Add to ' + SPLIT_LABEL[sp] + '</button><div class="tiny muted">It stays in your ' + SPLIT_LABEL[sp] + ' day from now on.</div>', (a, b) => {
    if (a === 'exs') sheet.querySelectorAll('#exsets button').forEach(y => y.setAttribute('aria-pressed', y === b ? 'true' : 'false'));
    if (a === 'exsave') {
      const name = val('#exname').trim(); if (!name) return;
      const n = Number((sheet.querySelector('#exsets [aria-pressed="true"]') || {}).textContent || 3);
      const c = { id: 'cx-' + uid(), name: name.slice(0, 40), cue: val('#excue').trim().slice(0, 200), sets: n, hidden: false };
      S.settings.customEx[sp].push(c); rebuildExMap();
      S.draft.exercises.push(draftEx(c.id)); save(); closeSheet(); renderGym(); toast(c.name + ' added to ' + SPLIT_LABEL[sp]);
    }
  });
};
handlers.rmex = b => {
  const i = +b.dataset.i; const x = S.draft.exercises[i]; const ex = EXMAP[x.id];
  const c = (S.settings.customEx[ex.split] || []).find(z => z.id === x.id); if (!c) return;
  c.hidden = true; S.draft.exercises.splice(i, 1); S.draft.sel = null; save(); renderGym();
  toast(ex.name + ' removed', 'Undo', () => { c.hidden = false; S.draft.exercises.splice(i, 0, x); save(); renderGym(); });
};
handlers.rmset = b => { const x = S.draft.exercises[+b.dataset.i]; x.sets.pop(); S.draft.sel = null; save(); renderGym(); };
handlers.addcore = () => { EX.core.forEach(e => S.draft.exercises.push(draftEx(e[0]))); save(); renderGym(); };
handlers.discard = () => {
  if (S.draft && S.draft.editId) { S.draft = null; save(); go('history'); toast('No changes saved'); return; }
  const ticked = S.draft && S.draft.exercises.some(x => x.sets.some(st => st.done));
  const doIt = () => { const old = S.draft; S.draft = null; save(); go('home'); toast('Session discarded', 'Undo', () => { S.draft = old; save(); go('gym'); }); };
  if (!ticked) { doIt(); return; }
  openSheet('<h2>Discard this session?</h2><div class="soft">All sets you ticked today will be removed.</div><button class="btn big" data-a="yes" style="background:#B3261E;color:#fff">Discard session</button><button class="btn big quiet" data-a="no">Keep training</button>', a => { closeSheet(); if (a === 'yes') doIt(); });
};
handlers.finish = () => {
  const D = S.draft;
  delete D.rest;
  const exercises = D.exercises.map(x => Object.assign({ id: x.id, sets: x.sets.filter(s => s.done).map(s => EXMAP[x.id].mode === 'time' ? { s: s.s } : Object.assign({ w: s.w === '' ? '' : num(s.w), r: num(s.r) }, s.l ? { l: 1 } : {})) }, x.note ? { note: x.note } : {})).filter(x => x.sets.length || x.note);
  if (!exercises.length) { toast('Tick at least one set first'); return; }
  if (D.editId) {
    const orig = S.entries.find(z => z.id === D.editId);
    if (orig) orig.exercises = exercises;
    S.draft = null; save(); go('history'); toast('Session updated');
    setTimeout(() => autoBackup('after'), 800);
    return;
  }
  const end = D.lastAt ? D.lastAt + 60000 : Date.now();
  const e = { id: uid(), t: Date.now(), type: 'gym', date: D.firstAt ? iso(new Date(D.firstAt)) : today(), split: D.split, exercises, min: Math.max(1, Math.round((end - (D.firstAt || D.started)) / 60000)) };
  const same = S.entries.find(z => z.type === 'gym' && z.date === e.date && z.split === e.split);
  if (same) {
    exercises.forEach(x => { const y = same.exercises.find(z => z.id === x.id); if (y) { y.sets = y.sets.concat(x.sets); if (x.note) y.note = x.note; } else same.exercises.push(x); });
    same.min = (same.min || 0) + (e.min || 0);
    exercises.forEach(x => { const o = ONCE[x.id]; if (o && x.sets.length) { S.settings.onceDone = S.settings.onceDone || {}; S.settings.onceDone[o.key] = true; } });
    S.draft = null; save(); go('home'); toast('Added to today\'s ' + SPLIT_LABEL[e.split] + ' session');
    setTimeout(() => autoBackup('after'), 800);
    return;
  }
  S.entries.push(e);
  exercises.forEach(x => { const o = ONCE[x.id]; if (o && x.sets.length) { S.settings.onceDone = S.settings.onceDone || {}; S.settings.onceDone[o.key] = true; } });
  advanceCycle(D.split);
  S.draft = null; save(); go('home'); toast(SPLIT_LABEL[e.split] + ' session saved');
  setTimeout(() => autoBackup('after'), 800);
};
function advanceCycle(kind) {
  const c = S.settings.cycle; const n = c.length;
  for (let k = 0; k < n; k++) {
    const idx = (S.settings.cycleIndex + k) % n;
    if (c[idx] === kind) { S.settings.cycleIndex = (idx + 1) % n; return; }
  }
}

/* ---------- Run ---------- */
function runTargetHtml() {
  const rt = runTarget();
  if (!rt) return '<div class="small muted">Start easy. Distance can grow once your knees are happy.</div>';
  return '<div class="hitem" style="background:#262A31;min-height:auto;padding:10px 12px;flex-direction:column;align-items:flex-start;gap:2px">' +
    '<span class="small" style="color:#F2994A;font-weight:600">' + (rt.done ? icon('check', ' style="width:14px;height:14px;vertical-align:-2px"') + ' Main run done this week: ' : 'Main run this week: ') + fmtKm(rt.target) + ' km</span>' +
    '<span class="tiny muted">' + (rt.fromLastWeek ? 'Last week\'s longest run ' + fmtKm(rt.base) + ' km + 10 %. ' : 'No run last week, so repeat ' + fmtKm(rt.base) + ' km. ') + 'Only go longer if your knees felt fine last time, otherwise repeat the distance. The second run stays short: run 1 min, walk 1 min.</span></div>';
}
function fmtKm(k) { return String(Math.round(k * 10) / 10); }
function renderRun() {
  const l = last('run');
  const km = l && l.km ? l.km : '';
  const time = l && l.sec ? mmss(l.sec) : '';
  const wk = runsThisWeek();
  const goal = S.settings.runGoal;
  const recent = S.entries.filter(e => e.type === 'run').sort((a, b) => a.date < b.date ? 1 : -1).slice(0, 4);
  let html = '<div class="row"><button class="iconbtn" data-a="home" aria-label="Back">' + icon('back') + '</button><div class="grow"><h1>Run</h1><div class="small muted">' + esc(long(today())) + '</div></div><span class="chip-icon" style="background:#F2994A;color:#0F131A">' + icon('run') + '</span></div>' +
    '<div class="card">' + (l ? '<div class="small muted">Filled in from your last run. Change what\'s different.</div>' : '') +
    '<div class="row" style="gap:10px;align-items:stretch"><label class="field grow">Distance<span class="inputbox"><input id="rkm" inputmode="decimal" value="' + esc(km) + '" placeholder="0"><span>km</span></span></label>' +
    '<label class="field grow">Time<span class="inputbox"><input id="rtime" inputmode="numeric" value="' + esc(time) + '" placeholder="mm:ss"><span>min</span></span></label></div>' +
    '<div id="pacebox"></div></div>' +
    '<label class="field">Note (optional)<input class="text" id="rnote" placeholder="How did it feel?"></label>' +
    dateField('rdate') +
    '<div class="card"><div class="between"><h2>This week</h2><span class="small muted">Goal: ' + goal + ' run' + (goal > 1 ? 's' : '') + '</span></div>' +
    '<div class="row"><div class="grow" style="height:10px;border-radius:999px;background:#262A31;overflow:hidden"><div style="height:100%;width:' + Math.min(100, Math.round(wk.count / goal * 100)) + '%;background:#F2994A;border-radius:999px"></div></div><span class="small" style="font-weight:600">' + wk.count + ' of ' + goal + '</span></div>' +
    runTargetHtml() + '</div>';
  if (recent.length) {
    html += '<div class="stack" style="gap:6px"><h2>Recent runs</h2>' + recent.map(r =>
      '<div class="hitem" style="min-height:44px"><span class="soft grow">' + short(r.date) + '</span><span style="font-weight:600">' + (r.km ? r.km + ' km' + (r.sec ? ' in ' + mmss(r.sec) : '') : (r.sec ? mmss(r.sec) + ' min' : (r.min ? r.min + ' min' : ''))) + '</span><span class="small muted">' + (r.km && r.sec ? mmss(r.sec / r.km) + ' /km' : '') + '</span></div>').join('') + '</div>';
  }
  html += '<button class="btn big orange" data-a="saverun">Save run</button>';
  html = html.replace('<div class="card">', '<div class="card" style="padding:10px 14px;gap:4px"><div class="between"><span style="font-weight:600;font-size:14px">Warm-up</span><span class="tiny muted">about 5 min</span></div><div class="small muted">• Walk briskly for 3 minutes</div><div class="small muted">• 10 leg swings per leg, 10 calf raises</div><div class="small muted">• Start the first kilometre extra slow</div></div><div class="card">');
  view.innerHTML = html;
  updatePace();
}
function updatePace() {
  const box = document.getElementById('pacebox'); if (!box) return;
  const km = num(val('#rkm')); const sec = parseTime(val('#rtime'));
  if (!km || !sec) { box.innerHTML = ''; return; }
  const pace = sec / km;
  const fast = pace < 405;
  box.innerHTML = '<div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:' + (fast ? '#2B2218' : '#262A31') + '"><div><div class="small" style="color:' + (fast ? '#F7B77A' : '#C9CDD4') + '">Pace</div><div class="cond" style="font-size:26px;line-height:1">' + mmss(pace) + '<span class="muted" style="font-size:13px;font-weight:500;font-stretch:100%"> per km</span></div></div>' +
    '<div class="small" style="text-align:right;line-height:1.35;color:' + (fast ? '#F7B77A' : '#A3A9B4') + '">' + (fast ? 'Faster than your easy pace<br>Aim for 6:45 to 7:00' : 'Nice and easy<br>Good for your knees') + '</div></div>';
}
view.addEventListener('input', e => { if (route === 'run' && (e.target.id === 'rkm' || e.target.id === 'rtime')) updatePace(); });
handlers.saverun = () => {
  const km = num(val('#rkm')); const sec = parseTime(val('#rtime'));
  if (!km && !sec) { toast('Add distance or time'); return; }
  const e = { id: uid(), t: Date.now(), type: 'run', date: val('#rdate') || today(), km: km || null, sec: sec || null, note: val('#rnote') || '' };
  S.entries.push(e);
  if (S.settings.cycle[S.settings.cycleIndex % S.settings.cycle.length] === 'run') advanceCycle('run');
  save(); go('home'); setTimeout(() => autoBackup('after'), 8000); toast('Run saved', 'Undo', () => { S.entries = S.entries.filter(x => x.id !== e.id); save(); render(); });
};

/* ---------- History ---------- */
function describe(e) {
  const a = act(e.type);
  if (e.type === 'gym') {
    const n = (e.exercises || []).length;
    const notes = (e.exercises || []).filter(x => x.note).map(x => (EXMAP[x.id] ? EXMAP[x.id].name : '') + ': ' + x.note);
    return { title: 'Gym: ' + (SPLIT_LABEL[e.split] || ''), sub: (n ? n + ' exercise' + (n > 1 ? 's' : '') + (e.min ? ', ' + e.min + ' min' : '') : 'No sets recorded') + (notes.length ? '. ' + notes.join('. ') : '') };
  }
  if (e.type === 'run') return { title: 'Run', sub: [e.km ? e.km + ' km' : '', e.sec ? mmss(e.sec) : (e.min ? e.min + ' min' : ''), e.km && e.sec ? mmss(e.sec / e.km) + ' /km' : '', e.note].filter(Boolean).join(', ') };
  if (e.type === 'yoga') return { title: 'Yoga' + (e.day ? ': day ' + e.day : ''), sub: [e.program, e.style, e.min ? e.min + ' min' : '', e.note].filter(Boolean).join(', ') };
  if (e.type === 'meditate') return { title: 'Meditate: ' + (e.slot || 'evening'), sub: (e.min || 10) + ' min' };
  return { title: a.label, sub: [e.min ? e.min + ' min' : '', e.dist ? e.dist + ' ' + (a.dist || '') : '', e.style, e.note].filter(Boolean).join(', ') };
}
function renderHistory() {
  const items = [];
  S.entries.forEach(e => items.push({ kind: 'entry', date: e.date, t: e.t || 0, e }));
  S.body.forEach(b => items.push({ kind: 'body', date: b.date, t: b.t || 0, e: b }));
  S.sleep.forEach(s => items.push({ kind: 'sleep', date: s.date, t: 0, e: s }));
  S.abstain.slips.forEach(s => items.push({ kind: 'slip', date: s.date, t: 0, e: s }));
  items.sort((a, b) => a.date === b.date ? b.t - a.t : (a.date < b.date ? 1 : -1));
  let html = '<h1>History</h1>';
  if (!items.length) html += '<div class="card"><div class="soft">Nothing logged yet. Your first entry shows up here.</div></div>';
  let cur = null;
  items.forEach(it => {
    if (it.date !== cur) { if (cur) html += '</div>'; cur = it.date; html += '<div class="hday"><div class="small muted" style="padding:6px 2px 0">' + esc(long(it.date)) + '</div>'; }
    let ic, bg, ink, title, sub;
    if (it.kind === 'entry') { const a = act(it.e.type); ic = actIcon(it.e.type); bg = a.color; ink = a.ink; const d = describe(it.e); title = d.title; sub = d.sub; }
    else if (it.kind === 'body') { ic = 'chart'; bg = '#262A31'; ink = '#F1F2F4'; title = 'Body check-in'; sub = [it.e.weight ? it.e.weight + ' kg' : '', bodyText(it.e)].filter(Boolean).join(', '); }
    else if (it.kind === 'sleep') { ic = 'sleep'; bg = '#262A31'; ink = '#F1F2F4'; title = 'Sleep'; sub = it.e.bed + ' to ' + it.e.wake + ', ' + fmtH(it.e.hours) + (it.e.energy ? ', energy ' + it.e.energy + '/5' : ''); }
    else { ic = 'shield'; bg = '#262A31'; ink = '#F1F2F4'; title = it.e.what === 'smoke' ? 'Smoked' : 'Had a drink'; sub = it.e.note || 'Counter restarted'; }
    html += '<div class="hitem"><span class="chip-icon" style="background:' + bg + ';color:' + ink + '">' + icon(ic) + '</span><div class="grow"><div style="font-weight:600">' + esc(title) + '</div>' + (sub ? '<div class="sub">' + esc(sub) + '</div>' : '') + '</div>' +
      (it.kind === 'entry' && it.e.type === 'gym' ? '<button class="btn quiet" style="padding:0 10px;min-height:36px" data-a="hedit" data-id="' + esc(it.e.id) + '" aria-label="Edit ' + esc(title) + '">Edit</button>' : '') +
      (it.kind !== 'slip' ? '<button class="btn quiet" style="padding:0 10px;min-height:36px" data-a="hdate" data-k="' + it.kind + '" data-id="' + esc(it.e.id) + '" aria-label="Change date of ' + esc(title) + '">Date</button>' : '') +
      '<button class="iconbtn" style="background:transparent" data-a="del" data-k="' + it.kind + '" data-id="' + esc(it.e.id) + '" aria-label="Delete ' + esc(title) + '">' + icon('trash') + '</button></div>';
  });
  if (cur) html += '</div>';
  view.innerHTML = html;
}
handlers.hdate = b => {
  const k = b.dataset.k, id = b.dataset.id;
  const arr = k === 'entry' ? S.entries : k === 'body' ? S.body : S.sleep;
  const it = arr.find(x => x.id === id); if (!it) return;
  openSheet('<h2>Change date</h2>' + dateField('hdd', it.date) + '<button class="btn big" data-a="hdsave">Save</button>', a => {
    if (a !== 'hdsave') return;
    const d = val('#hdd'); if (!DATE_RE.test(d) || d > today()) { toast('Pick a valid date'); return; }
    const old = it.date; it.date = d; save(); closeSheet(); render();
    toast('Moved to ' + short(d), 'Undo', () => { it.date = old; save(); render(); });
  });
};
handlers.hedit = b => {
  if (S.draft) { toast('Finish or discard your open session first'); go('gym'); return; }
  const e = S.entries.find(z => z.id === b.dataset.id); if (!e) return;
  const exs = (e.exercises || []).filter(x => EXMAP[x.id]).map(x => ({ id: x.id, open: false, up: false, first: false, prevText: '', note: x.note || '', sets: x.sets.map(st => Object.assign({ done: true }, st)) }));
  S.draft = { split: e.split, date: e.date, started: Date.now(), sel: null, editId: e.id, exercises: exs };
  if (exs[0]) exs[0].open = true;
  save(); go('gym'); toast('Editing ' + SPLIT_LABEL[e.split] + ', ' + short(e.date));
};
handlers.del = b => {
  openSheet('<h2>Delete this entry?</h2><div class="soft">You can still undo it right after.</div><button class="btn big" data-a="yes" style="background:#B3261E;color:#fff">Delete</button><button class="btn big quiet" data-a="no">Cancel</button>', a => { closeSheet(); if (a === 'yes') reallyDel(b); });
};
function reallyDel(b) {
  const k = b.dataset.k, id = b.dataset.id;
  const coll = k === 'entry' ? 'entries' : k === 'body' ? 'body' : k === 'sleep' ? 'sleep' : null;
  let removed, arr;
  if (coll) { arr = S[coll]; } else { arr = S.abstain.slips; }
  const idx = arr.findIndex(x => x.id === id); if (idx < 0) return;
  removed = arr.splice(idx, 1)[0];
  save(); renderHistory();
  toast('Deleted', 'Undo', () => { arr.splice(idx, 0, removed); save(); render(); });
};

/* ---------- Progress ---------- */
let progSel = 'yoga';
let strengthSel = null;
function renderProgress() {
  const t = today();
  const present = allKinds().filter(k => ['yoga', 'meditate', 'gym', 'run'].includes(k) || S.entries.some(e => e.type === k));
  const order = ['yoga', 'meditate', 'gym', 'run'].concat(present.filter(k => !['yoga', 'meditate', 'gym', 'run'].includes(k))).concat(['all']);
  if (!order.includes(progSel)) progSel = 'yoga';
  const sel = progSel;
  const meta = sel === 'all' ? { label: 'All', color: '#4F8EF7', ink: '#0F131A' } : act(sel);

  // per-day level
  const level = {};
  S.entries.forEach(e => {
    if (sel === 'all') level[e.date] = (level[e.date] || 0) + 1;
    else if (e.type === sel) level[e.date] = (level[e.date] || 0) + 1;
  });
  const days = Object.keys(level);
  const first = firstDate(sel === 'all' ? 'all' : sel);
  let big, bigLabel, sub, legend;
  if (sel === 'yoga' || sel === 'meditate') {
    const s = streak(sel);
    big = s; bigLabel = s === 1 ? 'day in a row' : 'days in a row';
    const span = first ? diff(t, first) + 1 : 0;
    sub = first ? days.length + ' of ' + span + ' days since you started on ' + short(first) : 'Nothing logged yet';
    if (sel === 'meditate') {
      const mornings = S.entries.filter(e => e.type === 'meditate' && e.slot === 'morning').length;
      const evenings = S.entries.filter(e => e.type === 'meditate' && (e.slot || 'evening') === 'evening').length;
      sub += '. ' + mornings + ' morning, ' + evenings + ' evening sessions';
      legend = 'Bright: morning and evening. Dim: one session. Grey: none.';
    } else legend = 'Filled square: you did yoga that day. Grey: you didn\'t.';
  } else if (sel === 'all') {
    big = days.length; bigLabel = 'active days'; sub = first ? 'Since ' + short(first) : 'Nothing logged yet'; legend = 'Brighter blue means more activities that day.';
  } else {
    const n = S.entries.filter(e => e.type === sel).length;
    big = n; bigLabel = sel === 'run' ? (n === 1 ? 'run' : 'runs') : (n === 1 ? 'session' : 'sessions');
    if (sel === 'run') { const km = S.entries.filter(e => e.type === 'run').reduce((s, r) => s + (r.km || 0), 0); sub = first ? Math.round(km * 10) / 10 + ' km since ' + short(first) : 'Nothing logged yet'; }
    else sub = first ? 'Since ' + short(first) : 'Nothing logged yet';
    legend = 'Filled square: ' + meta.label.toLowerCase() + ' that day.';
  }
  const allScale = ['#262A31', '#2C4F8C', '#4F8EF7', '#BFD5FF'];
  const colorFor = n => {
    if (sel === 'all') return allScale[Math.min(n, 3)];
    if (!n) return '#262A31';
    if (sel === 'meditate') return n >= 2 ? meta.color : meta.dim;
    return meta.color;
  };
  // months: from first data month (or this month) for at least 10 months
  const startM = (S.entries.length ? S.entries.reduce((m, e) => e.date < m ? e.date : m, t) : t).slice(0, 7);
  const months = [];
  let y = Number(startM.slice(0, 4)), m = Number(startM.slice(5, 7));
  const lastMs = S.settings.milestones.map(x => x.month).sort().pop() || '';
  while (months.length < 10 || (y + '-' + pad(m)) <= lastMs) {
    months.push(y + '-' + pad(m)); m++; if (m > 12) { m = 1; y++; }
    if (months.length > 24) break;
  }
  let grid = '';
  months.forEach(ym => {
    const [yy, mm] = ym.split('-').map(Number);
    const len = new Date(yy, mm, 0).getDate();
    let cells = '', count = 0;
    for (let d = 1; d <= len; d++) {
      const key = ym + '-' + pad(d);
      const n = level[key] || 0; if (n) count++;
      const fut = key > t;
      cells += '<span style="background:' + (fut ? '#1F232A' : colorFor(n)) + (key === t ? ';box-shadow:0 0 0 1.5px #F1F2F4' : '') + '"></span>';
    }
    const ms = S.settings.milestones.find(x => x.month === ym);
    const note = ms ? ms.label : (count ? count + (count === 1 ? ' day' : ' days') : '');
    grid += '<div class="m"><span class="ml">' + MON[mm - 1] + '</span><span class="cells">' + cells + '</span><span class="note">' + esc(note) + '</span></div>';
  });

  let html = '<h1>Progress</h1><div class="card" style="gap:12px"><div class="chiprow">' +
    order.map(k => { const a = k === 'all' ? { label: 'All', color: '#4F8EF7', ink: '#0F131A' } : act(k); return '<button data-a="psel" data-k="' + esc(k) + '" style="' + (k === sel ? 'background:' + a.color + ';color:' + a.ink : '') + '" aria-pressed="' + (k === sel) + '">' + esc(a.label) + '</button>'; }).join('') +
    '</div><div class="row" style="align-items:baseline;gap:8px"><span class="cond" style="font-size:40px;line-height:1">' + big + '</span><span class="stack" style="gap:1px"><span style="font-size:14px;font-weight:600">' + esc(bigLabel) + '</span><span class="small muted">' + esc(sub) + '</span></span></div>' +
    '<div class="yr">' + grid + '</div><div class="tiny muted">' + esc(legend) + '</div></div>';

  // Body
  const bodyW = S.body.filter(b => b.weight).sort((a, b) => a.date < b.date ? -1 : 1);
  const bodyM = S.body.filter(b => b.waist || b.arm || b.armL || b.armR).sort((a, b) => a.date < b.date ? -1 : 1);
  const lw = bodyW[bodyW.length - 1]; const lm = bodyM[bodyM.length - 1];
  html += '<div class="card"><div class="between"><h2>Body</h2><span class="small muted">' + (lw ? 'Weighed ' + (bodyW.length === 1 ? 'once, ' : bodyW.length + ' times, last ') + short(lw.date) : 'No weigh-ins yet') + '</span></div>' +
    (lw ? '<div class="row" style="align-items:baseline;gap:8px"><span class="cond" style="font-size:40px;line-height:1">' + lw.weight + '<span class="muted" style="font-size:14px;font-weight:500;font-stretch:100%"> kg</span></span><span class="small soft">No goal weight set</span></div>' : '') +
    (bodyW.length >= 2 ? lineChart(bodyW.map(b => ({ x: b.date, y: b.weight })), 'kg') : '') +
    '<div class="small muted" style="line-height:1.4">' + (lm ? 'Last check-in ' + short(lm.date) + ': ' + bodyText(lm) + '.' + (lm.armL && lm.armR ? ' Arm difference ' + Math.round(Math.abs(lm.armR - lm.armL) * 10) / 10 + ' cm' + (lm.armR > lm.armL ? ', right bigger.' : lm.armL > lm.armR ? ', left bigger.' : '.') : '') : 'While you build muscle, waist and strength say more than the scale.') + '</div>' +
    '<div class="row" style="gap:8px"><button class="btn ghost grow" data-a="weigh">Add weight</button><button class="btn ghost grow" data-a="measure">Measure</button></div></div>';

  // Strength
  const hist = {};
  S.entries.filter(e => e.type === 'gym').sort((a, b) => a.date < b.date ? -1 : 1).forEach(e => (e.exercises || []).forEach(x => {
    const ws = x.sets.map(s => num(s.w)).filter(Boolean); if (!ws.length) return;
    (hist[x.id] = hist[x.id] || []).push({ x: e.date, y: Math.max.apply(null, ws) });
  }));
  const ready = Object.keys(hist).filter(k => hist[k].length >= 2);
  html += '<div class="card"><h2>Strength</h2>';
  if (!ready.length) html += '<div class="small muted" style="line-height:1.45">Each exercise gets its own weight curve after two sessions with weights. Keep logging and it fills in.</div>';
  else {
    if (!ready.includes(strengthSel)) strengthSel = ready[0];
    html += '<select class="text" id="exsel" aria-label="Exercise">' + ready.map(k => '<option value="' + k + '"' + (k === strengthSel ? ' selected' : '') + '>' + esc(EXMAP[k] ? EXMAP[k].name : k) + '</option>').join('') + '</select>' +
      lineChart(hist[strengthSel], 'kg');
  }
  html += '</div>';
  view.innerHTML = html;
  const sel2 = document.getElementById('exsel'); if (sel2) sel2.onchange = () => { strengthSel = sel2.value; renderProgress(); };
}
function bodyText(b) {
  return [b.waist ? 'waist ' + b.waist + ' cm' : '', b.armL ? 'left arm ' + b.armL + ' cm' : '', b.armR ? 'right arm ' + b.armR + ' cm' : '', b.arm ? 'arm ' + b.arm + ' cm' : ''].filter(Boolean).join(', ');
}
function lineChart(pts, unit) {
  const W = 320, H = 130, pl = 34, pr = 10, pt = 10, pb = 22;
  const ys = pts.map(p => p.y); let mn = Math.min.apply(null, ys), mx = Math.max.apply(null, ys);
  if (mn === mx) { mn -= 1; mx += 1; }
  const X = i => pl + (pts.length === 1 ? 0 : i * (W - pl - pr) / (pts.length - 1));
  const Y = v => pt + (mx - v) * (H - pt - pb) / (mx - mn);
  const path = pts.map((p, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p.y).toFixed(1)).join(' ');
  return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Chart from ' + esc(pts[0].y) + ' to ' + esc(pts[pts.length - 1].y) + ' ' + unit + '">' +
    '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(mx) + '" y2="' + Y(mx) + '" stroke="#2E333B"/><line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(mn) + '" y2="' + Y(mn) + '" stroke="#2E333B"/>' +
    '<text x="' + (pl - 6) + '" y="' + (Y(mx) + 4) + '" fill="#A3A9B4" font-size="11" text-anchor="end">' + Math.round(mx * 10) / 10 + '</text><text x="' + (pl - 6) + '" y="' + (Y(mn) + 4) + '" fill="#A3A9B4" font-size="11" text-anchor="end">' + Math.round(mn * 10) / 10 + '</text>' +
    '<path d="' + path + '" fill="none" stroke="#4F8EF7" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
    pts.map((p, i) => '<circle cx="' + X(i) + '" cy="' + Y(p.y) + '" r="3.5" fill="#4F8EF7"/>').join('') +
    '<text x="' + pl + '" y="' + (H - 4) + '" fill="#A3A9B4" font-size="11">' + short(pts[0].x) + '</text><text x="' + (W - pr) + '" y="' + (H - 4) + '" fill="#A3A9B4" font-size="11" text-anchor="end">' + short(pts[pts.length - 1].x) + '</text></svg>';
}
handlers.psel = b => { progSel = b.dataset.k; renderProgress(); };
handlers.weigh = () => {
  openSheet('<h2>Weight</h2><label class="field">Kilograms<input class="text" id="bw" inputmode="decimal" autofocus placeholder="kg"></label>' + dateField('bwd') + '<button class="btn big" data-a="bsave">Save</button>', a => {
    if (a !== 'bsave') return; const w = num(val('#bw')); if (!w) return;
    S.body.push({ id: uid(), t: Date.now(), date: val('#bwd') || today(), weight: w }); save(); closeSheet(); render(); toast('Weight saved');
  });
};
handlers.measure = () => {
  openSheet('<h2>Monthly check-in</h2><div class="small muted">Same spot each time: waist at the navel, upper arm at the widest point, relaxed. Measure both arms.</div>' +
    '<label class="field">Waist (cm)<input class="text" id="bwa" inputmode="decimal" autofocus></label>' +
    '<div class="row"><label class="field grow">Left arm (cm)<input class="text" id="barl" inputmode="decimal"></label><label class="field grow">Right arm (cm)<input class="text" id="barr" inputmode="decimal"></label></div>' +
    dateField('bmd') + '<button class="btn big" data-a="msave">Save</button>', a => {
    if (a !== 'msave') return; const wa = num(val('#bwa')), al = num(val('#barl')), ar = num(val('#barr')); if (!wa && !al && !ar) return;
    S.body.push({ id: uid(), t: Date.now(), date: val('#bmd') || today(), waist: wa || null, armL: al || null, armR: ar || null }); save(); closeSheet(); render(); toast('Check-in saved');
  });
};

/* ---------- Settings ---------- */
function renderSettings() {
  const st = S.settings; const b = st.backup;
  let html = '<div class="row"><button class="iconbtn" data-a="home" aria-label="Back">' + icon('back') + '</button><h1 class="grow">Settings</h1></div>';
  html += '<div class="card"><h2>Backup</h2><div class="small muted" style="line-height:1.45">Your data lives only on this phone. ' + (b.lastExport || b.lastAuto ? 'Last backup: ' + short((b.lastAuto && (!b.lastExport || b.lastAuto > b.lastExport)) ? b.lastAuto : b.lastExport) + '.' : 'No backup yet.') + '</div>' +
    '<div class="stack"><div class="small soft">Back up every</div><div class="seg">' + [1, 7, 14].map(n => '<button data-a="bevery" data-n="' + n + '" aria-pressed="' + (b.every === n) + '">' + (n === 1 ? 'Day' : n + ' days') + '</button>').join('') + '</div><div class="tiny muted">With GitHub backup on, the app also saves a copy after every workout and run.</div></div>' +
    '<button class="btn big" data-a="export">Export backup file</button><div class="tiny muted">On iPhone choose "Save to Files", then Google Drive.</div>' +
    '<label class="btn big quiet" style="cursor:pointer">Import backup file<input type="file" id="importfile" accept="application/json,.json" hidden></label>' +
    '<details open><summary class="small soft" style="min-height:44px;display:flex;align-items:center">Automatic backup to a private GitHub repo</summary><div class="stack">' +
    '<div class="tiny muted" style="line-height:1.45">When you open the app with internet and a backup is due, it saves a copy to your private repo by itself. Use a fine-grained token that can only write to that one repo.</div>' +
    '<label class="field">Repo (owner/name)<input class="text" id="ghrepo" value="' + esc(b.repo) + '" placeholder="owner/name" autocapitalize="off" autocorrect="off"></label>' +
    '<label class="field">Token<input class="text" id="ghtoken" type="password" value="' + esc(b.token) + '" placeholder="github_pat_…" autocapitalize="off" autocorrect="off"></label>' +
    '<div class="row" style="gap:8px"><button class="btn quiet grow" data-a="ghsave">Save</button><button class="btn grow" data-a="ghnow">Back up now</button></div></div></details></div>';
  html += '<div class="card"><h2>Buttons on Today</h2><div class="small muted">Switch on what you do where you are right now. Everything else stays under More.</div>' +
    allKinds().map(k => '<div class="toggle-row"><span class="chip-icon" style="background:' + act(k).color + ';color:' + act(k).ink + '">' + icon(actIcon(k)) + '</span><span class="grow">' + esc(act(k).label) + '</span><button class="switch" role="switch" aria-checked="' + st.pinned.includes(k) + '" aria-label="' + esc(act(k).label) + ' on Today" data-a="pin" data-k="' + esc(k) + '"></button></div>').join('') + '</div>';
  html += '<div class="card"><h2>Left side catch-up</h2><div class="small muted" style="line-height:1.45">More sets for your left side on One-Arm Row, Reverse Flyes, Curls, Hammer Curls, Lateral Raises, Skull Crushers and Kickbacks. Same weight and reps on both sides.</div>' +
    '<div class="seg">' + [['off', 'Off'], ['plus1', '+1 left'], ['r2l4', 'Right 2, left 4']].map(o => '<button data-a="leftmode" data-m="' + o[0] + '" aria-pressed="' + (st.leftMode === o[0]) + '">' + o[1] + '</button>').join('') + '</div></div>';
  html += '<div class="card"><h2>Rest between sets</h2><div class="small muted" style="line-height:1.45">Starts by itself when you finish a set.</div>' +
    '<div class="stack"><div class="small soft">Big exercises (presses, rows, squats, deadlifts)</div><div class="seg">' + [90, 120, 180].map(n => '<button data-a="restset" data-k="big" data-n="' + n + '" aria-pressed="' + (st.rest.big === n) + '">' + mmss(n) + '</button>').join('') + '</div></div>' +
    '<div class="stack"><div class="small soft">Small exercises (curls, raises, machines)</div><div class="seg">' + [60, 90, 120].map(n => '<button data-a="restset" data-k="small" data-n="' + n + '" aria-pressed="' + (st.rest.small === n) + '">' + mmss(n) + '</button>').join('') + '</div></div>' +
    '<div class="toggle-row"><span class="grow">Sound when the rest is over</span><button class="switch" role="switch" aria-checked="' + (st.rest.sound !== false) + '" aria-label="Sound when the rest is over" data-a="restsound"></button></div>' +
    (st.rest.sound !== false ? '<div class="stack"><div class="small soft">Sound (tap to hear it)</div><div class="seg">' + Object.keys(TONES).map(k => '<button data-a="tone" data-t="' + k + '" aria-pressed="' + (st.rest.tone === k) + '">' + TONES[k].label + '</button>').join('') + '</div></div>' : '') +
    '<div class="toggle-row"><span class="grow">Keep the screen on during workouts</span><button class="switch" role="switch" aria-checked="' + (st.rest.awake !== false) + '" aria-label="Keep the screen on during workouts" data-a="restawake"></button></div>' +
    '<div class="tiny muted" style="line-height:1.45">Your music keeps playing. The sound and timer only work while the app is on screen, so keeping the screen on helps.</div></div>';
  html += '<div class="card"><h2>Runs per week</h2><div class="seg">' + [1, 2, 3].map(n => '<button data-a="rgoal" data-n="' + n + '" aria-pressed="' + (st.runGoal === n) + '">' + n + '</button>').join('') + '</div></div>';
  html += '<div class="card"><h2>Sleep</h2><div class="row"><label class="field grow">Bedtime<input class="text" type="time" id="setbed" value="' + esc(st.bed) + '"></label><label class="field grow">Wake up<input class="text" type="time" id="setwake" value="' + esc(st.wake) + '"></label></div></div>';
  html += '<div class="card"><h2>Gym cycle</h2><div class="small muted">Tap the session that comes next. The cycle continues from there.</div><div class="seg" style="grid-auto-flow:row;grid-template-columns:repeat(3,1fr)">' + st.cycle.map((c, i) => '<button data-a="setnext" data-i="' + i + '" aria-pressed="' + (i === st.cycleIndex % st.cycle.length) + '">' + (i + 1) + '. ' + SPLIT_LABEL[c] + (i === extraRunAt() ? ' + run' : '') + '</button>').join('') + '</div>' + (extraRunAt() >= 0 ? '<div class="tiny muted">With 2 runs a week, the second easy run comes with the session marked + run.</div>' : '') + '</div>';
  html += '<div class="tiny muted" style="text-align:center">Training Log, works offline. Version ' + VERSION + '</div>';
  view.innerHTML = html;
  ['setbed', 'setwake'].forEach(id => { document.getElementById(id).onchange = e => { st[id === 'setbed' ? 'bed' : 'wake'] = e.target.value; save(); }; });
  document.getElementById('importfile').onchange = e => { const f = e.target.files[0]; if (f) importFile(f); };
}
handlers.pin = b => { const k = b.dataset.k; const p = S.settings.pinned; const i = p.indexOf(k); if (i >= 0) p.splice(i, 1); else p.push(k); save(); renderSettings(); };
handlers.leftmode = b => { S.settings.leftMode = b.dataset.m; save(); renderSettings(); toast(b.dataset.m === 'off' ? 'Same sets on both sides' : b.dataset.m === 'plus1' ? 'One extra set for the left' : 'Right 2 sets, left 4'); };
handlers.restset = b => { S.settings.rest[b.dataset.k] = +b.dataset.n; save(); renderSettings(); };
handlers.tone = b => { S.settings.rest.tone = b.dataset.t; save(); playTone(b.dataset.t); renderSettings(); };
handlers.restawake = () => { S.settings.rest.awake = S.settings.rest.awake === false; save(); renderSettings(); };
handlers.restsound = () => { S.settings.rest.sound = S.settings.rest.sound === false; save(); renderSettings(); };
handlers.rgoal = b => { S.settings.runGoal = +b.dataset.n; save(); renderSettings(); };
handlers.bevery = b => { S.settings.backup.every = +b.dataset.n; save(); renderSettings(); };
handlers.setnext = b => { const i = +b.dataset.i; S.settings.cycleIndex = i; save(); renderSettings(); const c = S.settings.cycle; toast('Next: ' + [0, 1, 2].map(k => SPLIT_LABEL[c[(i + k) % c.length]]).join(', ')); };
handlers.ghsave = () => { S.settings.backup.repo = val('#ghrepo').trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, ''); S.settings.backup.token = val('#ghtoken').replace(/\s+/g, ''); save(); toast('Saved'); };
handlers.ghnow = async () => { handlers.ghsave(); const ok = await autoBackup(true); if (ok) renderSettings(); };

/* ---------- Backup ---------- */
function snapshot() {
  const copy = JSON.parse(JSON.stringify(S));
  copy.settings.backup.token = '';
  copy.draft = null;
  return { app: 'training-log', version: 1, exportedAt: new Date().toISOString(), data: copy };
}
function backupDue() {
  const b = S.settings.backup;
  const lastB = [b.lastExport, b.lastAuto].filter(Boolean).sort().pop();
  if (!S.entries.length) return '';
  if (!lastB) return 'No backup yet. Save a copy to your Drive.';
  const d = diff(today(), lastB.slice(0, 10));
  if (d >= b.every) return 'Last backup ' + (d === 1 ? 'yesterday.' : d + ' days ago.');
  return '';
}
async function exportBackup() {
  const json = JSON.stringify(snapshot(), null, 1);
  const name = 'training-log-backup-' + today() + '.json';
  const file = new File([json], name, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: name });
    } else {
      const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    }
    S.settings.backup.lastExport = today(); save(); render(); toast('Backup created');
  } catch (e) { if (e && e.name !== 'AbortError') toast('Export failed. Try again.'); }
}
function importFile(f) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const obj = JSON.parse(r.result);
      if (!obj || obj.app !== 'training-log' || !obj.data) throw new Error('format');
      if (obj.data.settings && obj.data.settings.customEx) {
        const inc = cleanCustomEx(obj.data.settings.customEx);
        Object.keys(inc).forEach(sp => inc[sp].forEach(c => { if (!S.settings.customEx[sp].some(z => z.id === c.id)) S.settings.customEx[sp].push(c); }));
        rebuildExMap();
      }
      const res = merge(sanitize(obj.data)); save(); render();
      toast('Imported: ' + res + ' new entries');
    } catch (e) { toast('This file is not a Training Log backup.'); }
  };
  r.readAsText(f);
}
function merge(D) {
  const fresh = !S.entries.length && !S.body.length;
  let added = 0;
  ['entries', 'body', 'sleep'].forEach(k => {
    const ids = new Set(S[k].map(x => x.id));
    (D[k] || []).forEach(x => { if (!ids.has(x.id)) { S[k].push(x); added++; } });
  });
  const sl = new Set(S.abstain.slips.map(x => x.id));
  ((D.abstain && D.abstain.slips) || []).forEach(x => { if (!sl.has(x.id)) S.abstain.slips.push(x); });
  if (D.abstain) ['smoke', 'alcohol'].forEach(w => { const v = D.abstain[w]; if (v && (!S.abstain[w] || v > S.abstain[w])) S.abstain[w] = v; });
  if (D.abstain && D.abstain.start && (!S.abstain.start || D.abstain.start < S.abstain.start)) S.abstain.start = D.abstain.start;
  if (fresh && D.settings) {
    const keepBackup = S.settings.backup;
    S.settings = Object.assign({}, S.settings, D.settings);
    S.settings.backup = Object.assign({}, keepBackup, { every: (D.settings.backup || {}).every || keepBackup.every });
  }
  return added;
}
function b64(str) { const bytes = new TextEncoder().encode(str); let bin = ''; bytes.forEach(b => { bin += String.fromCharCode(b); }); return btoa(bin); }
async function ghPut(repo, token, path, content, message) {
  const url = 'https://api.github.com/repos/' + repo + '/contents/' + path;
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
  let sha;
  const g = await fetch(url, { headers });
  if (g.ok) sha = (await g.json()).sha;
  else if (g.status !== 404) throw new Error('get ' + g.status);
  const body = { message, content: b64(content) }; if (sha) body.sha = sha;
  const p = await fetch(url, { method: 'PUT', headers, body: JSON.stringify(body) });
  if (!p.ok) throw new Error('put ' + p.status);
}
async function autoBackup(force) {
  const b = S.settings.backup;
  const after = force === 'after';
  if (after) { if (!b.repo || !b.token || !navigator.onLine) return false; force = false; }
  if (!b.repo || !b.token) { if (force) toast(!b.repo && !b.token ? 'Type the repo name and paste the token first' : !b.repo ? 'Type the repo name first, e.g. yourname/training-log-data' : 'Paste the token first'); return false; }
  if (!/^[\w.-]+\/[\w.-]+$/.test(b.repo)) { if (force) toast('Repo must look like owner/name'); return false; }
  if (!navigator.onLine) { if (force) toast('No internet right now'); return false; }
  if (!force && !after && b.lastAuto && diff(today(), b.lastAuto.slice(0, 10)) < b.every) return false;
  try {
    const json = JSON.stringify(snapshot(), null, 1);
    await ghPut(b.repo, b.token, 'backups/latest.json', json, 'Backup ' + today());
    await ghPut(b.repo, b.token, 'backups/' + today() + '.json', json, 'Backup ' + today());
    b.lastAuto = today(); save(); if (!after) toast('Backed up to GitHub'); if (route === 'home') render();
    return true;
  } catch (e) {
    toast(String(e.message).includes('401') || String(e.message).includes('403') ? 'GitHub backup failed: check your token.' : 'GitHub backup failed. Will try again next time.');
    return false;
  }
}

/* ---------- Boot ---------- */
const VERSION = '1.4.2';
load();
if (navigator.storage && navigator.storage.persist) { navigator.storage.persist().catch(() => {}); }
route = location.hash.slice(1) || 'home';
render();
setTimeout(() => autoBackup(false), 1500);
document.addEventListener('visibilitychange', () => { if (!document.hidden && route === 'home') render(); });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !reloading && !S.draft) { reloading = true; location.reload(); }
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
}
})();

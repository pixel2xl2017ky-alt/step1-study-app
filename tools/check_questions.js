// Checks the question files for mistakes. Run from the repository folder:
//   node tools/check_questions.js
// Prints every problem it finds and exits with an error if there are any.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const box = { window: {} };
vm.createContext(box);
const bankFiles = fs.readdirSync(path.join(root, 'questions')).filter(f => /^bank-\d+\.js$/.test(f)).sort().map(f => 'questions/' + f);
for (const f of ['questions-original.js', ...bankFiles, 'questions-medmcqa.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), box, { filename: f });
}
const own = box.window.ORIGINAL_QUESTIONS || [];
// Files the service worker saves for offline use.
const swFiles = new Set((fs.readFileSync(path.join(root, 'sw.js'), 'utf8').match(/'\.\/[^']*'/g) || []).map(x => x.slice(1, -1)));
// Every photo and sound file should be used by a question (unused files waste offline space).
const usedMedia = new Set();
const mm = box.window.MEDMCQA || [];

const SYSTEMS = ['Cardiovascular', 'Renal', 'Respiratory', 'Gastrointestinal', 'Endocrine', 'Reproductive',
  'Neurology', 'Psychiatry', 'Musculoskeletal', 'Heme & onc', 'Immunology', 'Biochem & genetics', 'Biostats & ethics',
  'Infectious disease', 'General principles', 'Skin', 'Multisystem', 'Ethics & communication',
  'Biostatistics & epidemiology'];
const DISCIPLINES = ['Anatomy', 'Behavioral science', 'Biochemistry', 'Biostatistics', 'Ethics', 'Genetics',
  'Histology', 'Immunology', 'Microbiology', 'Pathology', 'Pharmacology', 'Physiology'];

const RHYTHMS = ['sinus', 'afib', 'flutter', 'av1', 'mobitz1', 'mobitz2', 'av3', 'vtach', 'vfib', 'torsades',
  'stemi', 'peakedT', 'wpw', 'longqt', 'lbbb'];
const problems = [];
const bad = (id, msg) => problems.push(`${id}: ${msg}`);
const seenId = new Set();
const seenStem = new Map();
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

for (const q of [...own, ...mm]) {
  const id = q.id || '(no id)';
  const mine = !q.src;
  if (!q.id) bad(id, 'missing id');
  if (seenId.has(q.id)) bad(id, 'duplicate id');
  seenId.add(q.id);
  if (!SYSTEMS.includes(q.s)) bad(id, `unknown system "${q.s}"`);
  if (!DISCIPLINES.includes(q.d)) bad(id, `unknown discipline "${q.d}"`);
  if (!q.q || q.q.length < 20) bad(id, 'case text missing or too short');
  const stem = norm(q.q);
  if (seenStem.has(stem)) bad(id, `same case text as ${seenStem.get(stem)}`);
  seenStem.set(stem, id);
  if (!Array.isArray(q.c) || q.c.length < (mine ? 5 : 4)) bad(id, `needs at least ${mine ? 5 : 4} answer choices`);
  else {
    const texts = q.c.map(c => norm(c[0]));
    if (new Set(texts).size !== texts.length) bad(id, 'two answer choices are the same');
    if (mine) q.c.forEach((c, i) => { if (!c[1] || c[1].length < 8) bad(id, `choice ${i + 1} has no explanation`) });
    if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.c.length) bad(id, 'answer position "a" is out of range');
  }
  if (q.df != null && !['easy', 'medium', 'hard'].includes(q.df)) bad(id, 'difficulty "df" must be easy, medium or hard');
  if (!q.k || q.k.length < 20) bad(id, 'educational objective "k" missing or too short');
  if (q.labs && !(Array.isArray(q.labs) && q.labs.every(r => Array.isArray(r) && r.length === 2 && r[0] && r[1])))
    bad(id, 'labs must be a list of [test, result] pairs');
  for (const e of q.ex || []) {
    if (!['table', 'record', 'line', 'bar', 'ecg', 'pedigree', 'img', 'audio'].includes(e.t)) bad(id, `unknown exhibit type "${e.t}"`);
    if (e.t === 'line' && !(e.x && e.y && e.series && e.series.every(s => s.pts.every(p => p.length === 2)))) bad(id, 'line graph needs x, y and series of [x, y] points');
    if (e.t === 'bar' && !(e.cats && e.y && e.series.every(s => s.vals.length === e.cats.length))) bad(id, 'bar graph needs one value per category in every series');
    if (e.t === 'ecg' && !RHYTHMS.includes(e.rhythm)) bad(id, `unknown EKG rhythm "${e.rhythm}"`);
    if (e.t === 'pedigree') {
      const ids = new Set((e.people || []).map(p => p.id));
      if (!ids.size || (e.people || []).some(p => !p.id || !p.g || !p.x || !['m', 'f', 'u'].includes(p.sex))) bad(id, 'pedigree people need id, g, x and sex m/f/u');
      for (const c of e.couples || []) for (const k of [c.m, c.f, ...(c.kids || [])]) if (!ids.has(k)) bad(id, `pedigree refers to unknown person "${k}"`);
    }
    if (e.t === 'img' && !(e.src && e.alt && e.credit)) bad(id, 'images need src, alt text and a credit line with the licence');
    if (e.t === 'audio' && !(e.src && e.credit)) bad(id, 'sounds need src and a credit line');
    if (e.t === 'img' || e.t === 'audio') {
      usedMedia.add('./' + e.src);
      if (e.src && !fs.existsSync(path.join(root, e.src))) bad(id, `file not found: ${e.src}`);
      else if (e.src && !swFiles.has('./' + e.src)) bad(id, `${e.src} is not in the offline list in sw.js`);
      if (e.src && fs.existsSync(path.join(root, e.src)) && fs.statSync(path.join(root, e.src)).size > 250 * 1024) bad(id, `${e.src} is over 250 KB; make it smaller`);
    }
  }
  if (mine && Array.isArray(q.c)) {
    // Exam wording rules: no negative questions, no "all/none of the above", no absolute words in choices.
    if (/\b(EXCEPT|NOT|LEAST)\b/.test((q.ask || '') + ' ' + q.q)) bad(id, 'negative wording (EXCEPT, NOT or LEAST); ask for the best answer instead');
    if (q.c.length > 8) bad(id, 'more than 8 answer choices');
    q.c.forEach(([t], i) => {
      if (/\b(all|none|both|neither) of the (above|choices)\b/i.test(t)) bad(id, `choice ${i + 1} uses "all/none of the above"`);
      if (/\b(always|never)\b/i.test(t)) bad(id, `choice ${i + 1} uses an absolute word (always or never)`);
    });
  }
  if (mine && /\b(choice|option|answer) [A-F]\b|(?<!Rh)\([A-F]\)/.test((q.x || '') + q.k + q.c.map(c => c[1]).join(' ')))
    bad(id, 'refers to a choice by letter, but letters change when choices are shuffled');
}

for (const f of swFiles) if (/^\.\/(images|audio)\//.test(f) && !usedMedia.has(f)) bad('sw.js', `${f} is listed for offline use but no question uses it`);
for (const dir of ['images', 'audio']) for (const f of fs.existsSync(path.join(root, dir)) ? fs.readdirSync(path.join(root, dir)) : [])
  if (/\.(jpg|png|mp3)$/.test(f) && !usedMedia.has(`./${dir}/${f}`)) bad(dir, `${f} is not used by any question`);
console.log(`${own.length} questions written for this app, ${mm.length} from MedMCQA.`);

// Estimated difficulty by system, using the same rule as the app (stats.js), to help keep blocks balanced.
const sbox = { window: { STEP1_SHARED: {}, addEventListener() {} }, localStorage: { getItem: () => null, setItem() {} }, setTimeout: () => 0, navigator: {} };
sbox.addEventListener = () => {};
vm.createContext(sbox);
vm.runInContext(fs.readFileSync(path.join(root, 'stats.js'), 'utf8'), sbox, { filename: 'stats.js' });
const level = q => sbox.window.Stats.diff(q).level;
const bySys = {};
for (const q of own) { const r = bySys[q.s] || (bySys[q.s] = { easy: 0, medium: 0, hard: 0 }); r[level(q)]++; }
const tot = { easy: 0, medium: 0, hard: 0 };
console.log('\nEstimated difficulty of the questions written for this app (easy / medium / hard):');
for (const [s, r] of Object.entries(bySys).sort()) { console.log(`  ${s.padEnd(30)} ${r.easy} / ${r.medium} / ${r.hard}`); for (const k in r) tot[k] += r[k]; }
console.log(`  ${'All'.padEnd(30)} ${tot.easy} / ${tot.medium} / ${tot.hard}`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  problems.forEach(p => console.log('  ' + p));
  process.exit(1);
}
console.log('No problems found.');

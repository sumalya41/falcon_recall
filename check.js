// Checks every card. Needs Node.js only. Run: node check.js   (add an id to print samples: node check.js g-cos)
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8').replace(/^if\(typeof module.*$/m, '');
const { TOPICS, F, Q, G, SOL, make, EXAM, SAMPLE, USE, PRAC, SKILLS, EX, explain, results } = new Function(['cards.js', 'gen.js', 'fin.js', 'sol.js', 'code.js', 'exam.js', 'use.js', 'explain.js', 'run.js', 'logic.js'].map(read).join('\n') + '\nreturn {TOPICS,F,Q,G,SOL,make,EXAM,SAMPLE,USE,PRAC,SKILLS,EX,explain,results}')();
const katex = require('./vendor/katex/katex.min.js'), bad = [], SEEDS = 2500;
const four = (id, o) => { if (o.length !== 4 || new Set(o).size !== 4) bad.push(`${id}: needs 4 different options, got ${JSON.stringify(o)}`); };

const ids = [...F.map(f => 'f-' + f[1]), ...Q.map(q => q[1]), ...G.map(g => g[1])], seen = new Set();
for (const id of ids) { if (seen.has(id)) bad.push(`${id}: id used twice`); seen.add(id); }
for (const c of [...F, ...Q, ...G]) if (!TOPICS[c[0]]) bad.push(`${c[1]}: unknown topic ${c[0]}`);
for (const f of F) {
  four(f[1], [f[3], ...f[5]]);
  for (const t of [f[3], ...f[5]]) try { katex.renderToString(t, { throwOnError: true }); } catch (e) { bad.push(`${f[1]}: ${e.message}`); }
}
for (const f of F) if (!USE[f[1]] || USE[f[1]].some(x => !x)) bad.push(`${f[1]}: the example, the code or its output is missing in use.js`);
const typeset = (id, t) => { try { katex.renderToString(t, { throwOnError: true, strict: 'ignore' }); } catch (e) { bad.push(`${id}: ${e.message}`); } };
const worked = (id, fx, st) => {   // every question needs a formula or rule, and steps
  if (!fx || !st || !st.length) return bad.push(`${id}: the formula or the steps are missing`);
  if (!fx.startsWith('rule:')) typeset(id, fx);
  for (const l of st) if (l.includes('::')) typeset(id, l.slice(l.indexOf('::') + 2));
};
for (const q of Q) { four(q[1], [q[4], ...q[5]]); worked(q[1], SOL[q[1]]?.[0], SOL[q[1]]?.slice(1)); }
for (const [, id] of G) for (let s = 1; s <= SEEDS; s++) {
  let o; try { o = make(id, s * 7919); } catch (e) { bad.push(`${id}: seed ${s * 7919} failed, ${e.message}`); break; }
  const n = bad.length; four(id, o.opts);
  if (o.ans < 0) bad.push(`${id}: the answer is missing from the options`);
  if (s <= 60) worked(id, o.fx, o.st);
  if (/NaN|undefined|Infinity|\$\{/.test(JSON.stringify(o))) bad.push(`${id}: bad number with seed ${s * 7919}`);
  if (bad.length > n) break;
}
const listed = new Set(SAMPLE.split(' '));
for (const [, l] of EXAM) for (const [, , x] of l) if (!x.t) x.split(' ').forEach(i => listed.add(i));
for (const i of listed) if (!seen.has(i)) bad.push(`exam.js names ${i}, which does not exist`);
const progTopics = new Set(EXAM.find(g => g[0] === 'Programming')[1].map(t => t[0]));
for (const [l, fin] of [[Q, 7], [G, 4]]) for (const c of l) if (c[0] === 'prog' && !c[fin]) {
  const p = PRAC[c[1]];
  if (!p || !SKILLS[p[0]] || !p[2]) bad.push(`${c[1]}: no skill or clue in code.js`);
  if (c[1].startsWith('c-') && !(p[1] && p[1].split(' ').every(t => progTopics.has(t)))) bad.push(`${c[1]}: no valid exam topic in code.js`);
  if (p && p[1]) listed.add(c[1]);
}
for (const [p, l] of [['f-', F.filter(f => !f[6])], ['', Q.filter(q => !q[7])], ['', G.filter(g => !g[4])]])
  for (const c of l) if (['prog', 'ml'].includes(c[0]) && !listed.has(p + c[1])) bad.push(`${p + c[1]}: not under any exam topic in exam.js`);
// every programming question: what it does, three points on how to start, and a meaning for every line of code
for (const id of Object.keys(PRAC)) {
  if (!EX[id] || !EX[id][0] || EX[id][1].length !== 3) bad.push(`${id}: the explanation in logic.js is missing or not complete`);
  const gen = G.some(g => g[1] === id), q = Q.find(q => q[1] === id);
  for (let s = 1; s <= (gen ? 300 : 1); s++) {
    const text = gen ? make(id, s * 7919).q : q[3], code = text.split(/```\n?([\s\S]*?)\n?```/).filter((_, i) => i % 2);
    const gap = code.flatMap(explain.lines).find(([, m]) => !m || /undefined|NaN/.test(m));
    const part = code[0] && results(text, code[0]), o = gen ? make(id, s * 7919) : { opts: [q[4]], ans: 0 };
    const want = o.opts[o.ans].replace(/`/g, '').trim();
    if (code[0] && (!part || part.rows.some((r, i) => !r && !/^#/.test(explain.lines(code[0])[i][0].trim())) || /undefined|NaN|\[object/.test(part.rows.join('') + part.call))) { bad.push(`${id}: run.js cannot show the result of every line`); break; }
    if (part && part.r.out && !part.r.err && /^What (is|does this) print/.test(text) && part.r.out.trim() !== want) { bad.push(`${id}: run.js prints ${part.r.out.trim()}, the answer says ${want}`); break; }
    if (gap) { bad.push(`${id}: explain.js has no meaning for the line "${gap[0].trim()}"`); break; }
  }
}
for (const id of Object.keys(EX)) if (!PRAC[id]) bad.push(`logic.js explains ${id}, which does not exist`);
const show = process.argv[2];
if (show) for (const s of [1, 2, 3]) { const o = make(show, s * 104729); console.log(`\n${o.q}\n${o.opts.map((x, i) => (i === o.ans ? ' * ' : '   ') + x).join('\n')}\n${o.fx}\n${o.st.map((l, i) => `${i + 1}. ${l}`).join('\n')}\n${o.s}`); }
console.log(`\n${F.length} formulas, ${Q.length} fixed questions, ${G.length} generators x ${SEEDS} versions: ${bad.length ? bad.length + ' problems' : 'all good'}`);
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }

// Fails the build on script syntax errors, uneven maps or broken references in content.
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
const files = ['src/content/core.js', ...readdirSync('src/content').filter(f => f !== 'core.js').sort().map(f => 'src/content/' + f)];
for (const f of [...files, 'src/js/game.js', 'src/sw.js']) new vm.Script(readFileSync(f, 'utf8'), { filename: f });
const ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
for (const f of files) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
const B = vm.runInContext('OSTOJA.build()', ctx);
const errs = [];
for (const [id, m] of Object.entries(B.maps)) {
  const w = new Set(m.rows.map(r => r.length)); if (w.size > 1) errs.push(`map ${id}: uneven rows ${[...w]}`);
  for (const e of m.exits || []) if (!B.maps[e.to]) errs.push(`map ${id}: exit to unknown map ${e.to}`);
}
for (const [id, n] of Object.entries(B.npcs)) { if (!B.maps[n.map]) errs.push(`npc ${id}: unknown map ${n.map}`); if (!B.looks[n.look]) errs.push(`npc ${id}: unknown look ${n.look}`); }
const acts = [];
for (const [id, q] of Object.entries(B.quests)) for (const s of q.steps) { acts.push(...(s.do || []).map(a => [id, a])); if (s.on?.talk && !B.npcs[s.on.talk]) errs.push(`quest ${id}: talk to unknown npc ${s.on.talk}`); if (s.on?.use && !B.maps[s.on.use[0]]) errs.push(`quest ${id}: use on unknown map`); }
for (const [, n] of Object.entries(B.npcs)) for (const t of n.talk || []) acts.push(...(t.do || []).map(a => ['npc', a]));
for (const [, m] of Object.entries(B.maps)) for (const e of m.ents || []) acts.push(...(e.touch || []).map(a => ['ent', a]));
for (const [src, [k, a, b]] of acts) {
  if (k === 'riddle' && !B.riddles[a]) errs.push(`${src}: unknown riddle ${a}`);
  if ((k === 'give' || k === 'take') && !B.items[a]) errs.push(`${src}: unknown item ${a}`);
  if ((k === 'battle' || k === 'join') && !B.species[a]) errs.push(`${src}: unknown species ${a}`);
}
for (const [id, s] of Object.entries(B.species)) for (const m of s.moves) if (!B.moves[m]) errs.push(`species ${id}: unknown move ${m}`);
for (const [id, r] of Object.entries(B.riddles)) { if (!r.answers?.length || (r.hints || []).length !== 3) errs.push(`riddle ${id}: needs answers and 3 hints`); if (r.type === 'choice' && !r.answers.every(a => r.choices.includes(a))) errs.push(`riddle ${id}: answer not among choices`); }
for (const [id, j] of Object.entries(B.jobs || {})) {
  if (j.t === 'bring' && !B.items[j.item]) errs.push(`job ${id}: unknown item ${j.item}`);
  if (j.t === 'hunt' && j.sp !== '*' && !B.species[j.sp]) errs.push(`job ${id}: unknown species ${j.sp}`);
  if (j.t === 'riddle' && !B.riddles[j.riddle]) errs.push(`job ${id}: unknown riddle ${j.riddle}`);
  if (j.give && !B.items[j.give[0]]) errs.push(`job ${id}: unknown reward item ${j.give[0]}`);
  if (!['bring', 'hunt', 'riddle'].includes(j.t)) errs.push(`job ${id}: unknown type ${j.t}`);
}
for (const [m, l] of Object.entries(B.forage || {})) { if (!B.maps[m]) errs.push(`forage: unknown map ${m}`); for (const f of l) if (!B.items[f.item]) errs.push(`forage ${m}: unknown item ${f.item}`); }
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`OK: ${files.length} content files, ${Object.keys(B.maps).length} maps, ${Object.keys(B.quests).length} quests, ${Object.keys(B.riddles).length} riddles, ${Object.keys(B.species).length} creatures`);

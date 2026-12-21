// Fails the build if the game's script has a syntax error or a map is malformed.
import { readFileSync } from 'node:fs';
const html = readFileSync('src/index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!scripts.length) throw new Error('No inline script found');
for (const s of scripts) new Function(s); // throws on syntax errors
const rowsBlocks = [...html.matchAll(/rows:\[([\s\S]*?)\]/g)];
let bad = 0;
for (const [, block] of rowsBlocks) {
  const rows = [...block.matchAll(/"([^"]*)"/g)].map(m => m[1]);
  const w = new Set(rows.map(r => r.length));
  if (w.size > 1) { bad++; console.error('Map with uneven rows:', rows[0]); }
}
if (bad) process.exit(1);
console.log(`OK: ${scripts.length} script(s), ${rowsBlocks.length} map(s) checked`);

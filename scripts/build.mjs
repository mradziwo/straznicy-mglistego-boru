// Copies src/ to dist/, stamps the version and builds the offline file list.
import { readFileSync, writeFileSync, mkdirSync, cpSync, readdirSync, statSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const run = process.env.GITHUB_RUN_NUMBER;
const sha = (process.env.GITHUB_SHA || '').slice(0, 7);
const version = pkg.version + (run ? ` (build ${run}${sha ? ', ' + sha : ''})` : '-local');
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('src', 'dist', { recursive: true });
const stamp = (file, extra = s => s) => {
  const t = readFileSync(file, 'utf8');
  if (!t.includes("'__VERSION__'")) throw new Error('Version placeholder missing in ' + file);
  writeFileSync(file, extra(t.replace("'__VERSION__'", JSON.stringify(version))));
};
writeFileSync('dist/version.json', JSON.stringify({ version }, null, 1));
const walk = d => readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]);
const files = ['./', ...walk('dist').map(f => './' + relative('dist', f).replaceAll('\\', '/')).filter(f => f !== './sw.js')];
stamp('dist/js/game.js');
stamp('dist/sw.js', t => t.replace('__FILES__', JSON.stringify(files)));
console.log('Built version', version, 'with', files.length, 'offline files');

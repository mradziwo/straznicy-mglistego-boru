// Copies src/ to dist/ and stamps the version into the game.
import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const run = process.env.GITHUB_RUN_NUMBER;
const sha = (process.env.GITHUB_SHA || '').slice(0, 7);
const version = pkg.version + (run ? ` (build ${run}${sha ? ', ' + sha : ''})` : '-local');
mkdirSync('dist', { recursive: true });
cpSync('src', 'dist', { recursive: true });
const html = readFileSync('dist/index.html', 'utf8');
if (!html.includes('__VERSION__')) throw new Error('Version placeholder missing in src/index.html');
writeFileSync('dist/index.html', html.replace("'__VERSION__'", JSON.stringify(version)));
writeFileSync('dist/version.json', JSON.stringify({ version }, null, 1));
console.log('Built version', version);

import fs from 'node:fs';
import path from 'node:path';
import { topics, topicOrder } from '../src/lib/data/flows.js';

const build = 'build';
const required = ['index.html'];
for (const key of topicOrder) for (const s of topics[key].steps) required.push(`${key}/${s.slug}/index.html`);
let ok = true;
for (const p of required) {
  if (!fs.existsSync(path.join(build,p))) { console.error('MISSING',p); ok=false; }
}
const assetsDir = path.join(build,'_app','immutable','assets');
const css = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir).filter(f=>f.endsWith('.css')) : [];
if (!css.length) { console.error('NO_CSS'); ok=false; }
else {
  const size = fs.statSync(path.join(assetsDir,css[0])).size;
  if (size < 300) { console.error('CSS_TOO_SMALL',size); ok=false; }
}
const html = fs.existsSync(path.join(build,'index.html')) ? fs.readFileSync(path.join(build,'index.html'),'utf8') : '';
if (!html.includes('rel="stylesheet"')) { console.error('NO_STYLESHEET_LINK'); ok=false; }
if (!ok) process.exit(1);
console.log('BUILD_OK');

import { access, readFile } from 'node:fs/promises';

const base = process.env.SITE_BASE || '/';
for (const file of ['dist/index.html', 'dist/404.html', 'dist/en/catalog/index.html', 'dist/zh/catalog/index.html']) await access(file);
const home = await readFile('dist/index.html', 'utf8');
if (!home.includes('id="root"') || home.includes('<!--app-html-->')) throw new Error('Home page was not prerendered.');
if (!home.includes('page-data')) throw new Error('Missing hydration page data.');
if (!home.includes(`href="${base}assets/`) && !home.includes(`src="${base}assets/`)) throw new Error('Asset URLs do not use SITE_BASE.');
console.log('Build check passed.');

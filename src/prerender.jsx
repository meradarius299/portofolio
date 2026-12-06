import { readFile, writeFile } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';

const output = new URL('../dist/index.html', import.meta.url);
const template = await readFile(output, 'utf8');
const placeholder = '<div id="root"></div>';

if (!template.includes(placeholder)) {
  throw new Error('Vite output must contain an empty React root.');
}

await writeFile(output, template.replace(placeholder, () => `<div id="root">${renderToString(<App />)}</div>`));

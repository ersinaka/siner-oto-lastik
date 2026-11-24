import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import React from 'react';
import { renderToString } from 'react-dom/server';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

async function prerender() {
  console.log('Starting static HTML pre-rendering...');

  const indexPath = path.join(rootDir, 'dist', 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error('dist/index.html not found! Run vite build first.');
  }

  // Load the SSR bundle
  const ssrModulePath = path.join(rootDir, 'dist-ssr', 'App.js');
  const mod = await import(`file://${ssrModulePath}`);
  const App = mod.default || mod.App;

  // Render App to static HTML string
  const appHtml = renderToString(React.createElement(App));

  // Read template and inject appHtml into <div id="root"></div>
  let template = fs.readFileSync(indexPath, 'utf-8');
  template = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  fs.writeFileSync(indexPath, template, 'utf-8');
  console.log(`Successfully pre-rendered static HTML into dist/index.html (${template.length} bytes)`);

  // Clean up dist-ssr temporary directory
  fs.rmSync(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});

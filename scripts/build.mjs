import {cpSync} from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
for (const [script, cwd] of [['frontend/node_modules/vite/bin/vite.js', 'frontend'], ['node_modules/next/dist/bin/next', '.']]) {
  const args = script.includes('vite') ? ['build'] : ['build', '--webpack'];
  const result = spawnSync(process.execPath, [fileURLToPath(new URL('../' + script, import.meta.url)), ...args], { cwd: fileURLToPath(new URL('../' + cwd + '/', import.meta.url)), stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status || 1);
}

// Include the Vite terminal in the public artifact served by Vercel's CDN.
cpSync(new URL('../frontend/dist/',import.meta.url),new URL('../out/myx-chart/',import.meta.url),{recursive:true});

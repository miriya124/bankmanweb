import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const children = [];
let stopping = false;
function stop(code = 0) { if (stopping) return; stopping = true; for (const child of children) { if (child.exitCode !== null || !child.pid) continue; if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' }); else child.kill(); } setTimeout(() => process.exit(code), 500); }
const commands = [
  { file: 'backend/server.js', args: [], cwd: root, env: { PORT: '4000', SERVE_SITE: 'false' } },
  { file: 'frontend/node_modules/vite/bin/vite.js', args: ['--host','127.0.0.1','--port','5173','--strictPort'], cwd: fileURLToPath(new URL('../frontend/', import.meta.url)), env: {} },
  { file: 'node_modules/next/dist/bin/next', args: ['dev','--hostname','127.0.0.1'], cwd: root, env: {} },
];
for (const command of commands) {
 const child = spawn(process.execPath, [fileURLToPath(new URL('../' + command.file, import.meta.url)), ...command.args], { cwd: command.cwd, stdio: 'inherit', env: { ...process.env, ...command.env } });
 children.push(child); child.on('error', error => { console.error(error.message); stop(1); }); child.on('exit', code => { if (!stopping) stop(code || 0); });
}
process.once('SIGINT', () => stop()); process.once('SIGTERM', () => stop());

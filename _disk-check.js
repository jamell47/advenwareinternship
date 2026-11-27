import { execSync } from 'child_process';
import { mkdtempSync, rmSync, writeFileSync, existsSync, readdirSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

function sh(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();
  } catch (e) {
    return '[CMD ERROR] ' + (e.stderr ? String(e.stderr).trim() : e.message);
  }
}

function sizeOf(dir) {
  if (!existsSync(dir)) return 'missing';
  try {
    let total = 0;
    const walk = (p, depth) => {
      if (depth > 3) return;
      const entries = readdirSync(p, { withFileTypes: true });
      for (const e of entries) {
        const q = join(p, e.name);
        try {
          const s = fsStat(q);
          if (e.isDirectory() && depth < 3) walk(q, depth + 1);
          total += s;
        } catch {}
      }
    };
    const fsStat = (q) => {
      try { return require('fs').statSync(q).size; } catch { return 0; }
    };
    walk(dir, 0);
    const gb = (v) => (v / 1073741824).toFixed(2) + ' GB';
    return gb(total);
  } catch {
    return 'unreadable';
  }
}

const npmCache = join(process.env.USERPROFILE, 'AppData', 'Local', 'npm-cache');
const temp = tmpdir();

console.log('before cache size approx:', sizeOf(npmCache));
console.log('before temp size approx:', sizeOf(temp));

console.log('\n--- npm cache clean --force ---');
console.log(sh('npm cache clean --force'));

console.log('\n--- temp dir sample entries ---');
try {
  console.log(readdirSync(temp).slice(0, 8).join(', '));
} catch {
  console.log('unable to list temp');
}

console.log('\n--- small install probe ---');
const probeDir = mkdtempSync(join(temp, 'npm-probe-'));
console.log('probe dir:', probeDir);
writeFileSync(join(probeDir, 'package.json'), JSON.stringify({ name: 'probe', version: '0.0.0' }, null, 2));
const probeOut = sh('npm install --prefix ' + probeDir + ' --no-audit --no-fund lodash@4.17.21');
console.log(probeOut);
console.log('probe node_modules exists:', existsSync(join(probeDir, 'node_modules')));

console.log('\n--- after cache size approx ---');
console.log(sizeOf(npmCache));
console.log('--- after temp size approx ---');
console.log(sizeOf(temp));

rmSync(probeDir, { recursive: true, force: true });
console.log('\nDone.');

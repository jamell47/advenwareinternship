const fs = require('fs');
const cp = require('child_process');
const os = require('os');
const path = require('path');

function run(cmd, cwd) {
  try {
    const out = cp.execSync(cmd, {
      cwd,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
      timeout: 60000,
    });
    return { ok: true, out: out.trim() };
  } catch (e) {
    const stderr = e.stderr ? e.stderr.toString().trim() : '';
    const stdout = e.stdout ? e.stdout.toString().trim() : '';
    return { ok: false, out: stdout + '\n' + stderr };
  }
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'npm-probe-'));
console.log('temp dir:', tmp);

// 1) npm version
const npmVer = run('npm --version');
console.log('npm version:', npmVer.ok ? npmVer.out : 'FAILED');

// 2) trivial install
fs.writeFileSync(tmp + '/package.json', JSON.stringify({ name: 'probe', version: '0.0.0' }, null, 2));
const install = run('npm install --ignore-scripts', tmp);
console.log('install ok:', install.ok);
console.log('install out:', install.out.slice(0, 500));

// 3) lockfile?
console.log('lockfile present:', fs.existsSync(tmp + '/package-lock.json'));

// 4) node_modules present?
console.log('node_modules present:', fs.existsSync(tmp + '/node_modules'));

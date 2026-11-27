const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const ROOT = 'c:/Users/user/Desktop/AdvenwareACL/internship';

function log(...args) {
  console.log('[rerun2]', ...args);
}

function killMatching(imageName) {
  let pids = [];
  try {
    const out = cp.execSync('tasklist /FI "IMAGENAME eq ' + imageName + '" /NH /FO CSV', { encoding: 'utf8', stdio: ['pipe','pipe','pipe'] });
    const re = /"([^"]+)"[,\s]+(\d+)[,\s]+/g;
    let m;
    while ((m = re.exec(out))) {
      if (m[1].trim().toLowerCase() === imageName.toLowerCase()) {
        const pid = parseInt(m[2], 10);
        if (!isNaN(pid)) pids.push(pid);
      }
    }
  } catch (e) {}
  for (const pid of pids) {
    try { cp.execSync('taskkill /F /PID ' + pid, { stdio: 'ignore' }); log('killed', imageName, pid); } catch (e) {}
  }
  return pids.length;
}

function run(cmd, opts = {}) {
  try {
    cp.execSync(cmd, {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['pipe','pipe','pipe'],
      timeout: 600000,
      maxBuffer: 100 * 1024 * 1024,
      ...opts,
    });
    return true;
  } catch (e) {
    return false;
  }
}

function removeDirRecursive(dir) {
  if (!fs.existsSync(dir)) return true;
  try {
    fs.rmSync(dir, { recursive: true, force: true });
    return true;
  } catch (e) {
    log('rmSync failed', dir, e.code, e.message);
    try {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, entry.name);
        if (entry.isDirectory()) removeDirRecursive(p);
        else { try { fs.unlinkSync(p); } catch (e2) {} }
      }
      try { fs.rmdirSync(dir); } catch (e2) {}
    } catch (e2) {}
    return false;
  }
}

function main() {
  log('workspace', ROOT);

  log('killing npm/node...');
  log('killed npm.exe:', killMatching('npm.exe'));
  log('killed npm.cmd:', killMatching('npm.cmd'));
  log('killed node.exe:', killMatching('node.exe'));

  try { cp.execSync('ssh-keygen -R localhost -f "%USERPROFILE%\\.ssh\\known_hosts" >nul 2>&1', { stdio: 'ignore' }); } catch (e) {}

  log('cleaning node_modules...');
  removeDirRecursive(path.join(ROOT, 'node_modules'));
  log('cleaned node_modules');

  try {
    fs.unlinkSync(path.join(ROOT, 'package-lock.json'));
    log('removed lockfile');
  } catch (e) {
    log('lockfile unlink skipped', e.message);
  }

  log('npm install...');
  const ok = run('npm install --no-audit --no-fund');
  log('install exit ok:', ok);
  log('node_modules now:', fs.existsSync(path.join(ROOT, 'node_modules')));
  log('lockfile now:', fs.existsSync(path.join(ROOT, 'package-lock.json')));

  if (ok) {
    log('verify ajv-keywords...');
    const v1 = run('node -e "require(\'ajv-keywords\'); console.log(\'ajv-keywords OK\')"');
    log('ajv-keywords ok:', v1);

    log('verify ajv codegen...');
    log('ajv codegen exists:', fs.existsSync(path.join(ROOT, 'node_modules', 'ajv/dist/compile/codegen.js')));

    log('verify expo-router plugin...');
    log('expo-router plugin exists:', fs.existsSync(path.join(ROOT, 'node_modules', 'expo-router/plugin/build/index.js')));
  }

  log('done');
}

main();

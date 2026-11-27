const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const ROOT = 'c:/Users/user/Desktop/AdvenwareACL/internship';

function log(...args) {
  console.log('[kill+reinstall]', ...args);
}

function execKill(cmd) {
  try {
    const out = cp.execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
    return out;
  } catch (e) {
    return (e.stdout || '').toString().trim() + '\n' + (e.stderr || '').toString().trim();
  }
}

function killMatching(imageName) {
  const out = execKill(
    'tasklist /FI "IMAGENAME eq ' + imageName + '" /NH /FO CSV'
  );
  const pids = [];
  const re = /"([^"]+)"[,\s]+(\d+)[,\s]+/g;
  let m;
  while ((m = re.exec(out))) {
    const name = m[1].trim().toLowerCase();
    if (name === imageName.toLowerCase()) {
      const pid = parseInt(m[2], 10);
      if (!isNaN(pid)) pids.push(pid);
    }
  }
  for (const pid of pids) {
    try {
      cp.execSync('taskkill /F /PID ' + pid, { stdio: 'ignore' });
      log('killed', imageName, pid);
    } catch (e) {}
  }
  return pids.length;
}

function removeDirRecursive(dir) {
  if (!fs.existsSync(dir)) return true;
  try {
    fs.rmSync(dir, { recursive: true, force: true });
    return true;
  } catch (e) {
    log('rmSync failed', dir, e.code, e.message);
    try {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const p = path.join(dir, entry.name);
        if (entry.isDirectory()) removeDirRecursive(p);
        else {
          try { fs.unlinkSync(p); } catch (e2) {}
        }
      }
      try { fs.rmdirSync(dir); } catch (e2) {}
    } catch (e2) {}
    return false;
  }
}

function execInstall(cmd, opts = {}) {
  try {
    const out = cp.execSync(cmd, {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
      timeout: 600000,
      maxBuffer: 100 * 1024 * 1024,
      ...opts,
    });
    return { ok: true, stdout: out.trim(), stderr: '' };
  } catch (e) {
    return {
      ok: false,
      stdout: (e.stdout || '').toString().trim(),
      stderr: (e.stderr || '').toString().trim(),
      signal: e.signal,
      status: e.status,
    };
  }
}

function main() {
  log('workspace', ROOT);

  log('killing npm/node attached processes...');
  const counts = {
    npm: killMatching('npm.exe'),
    npmCmd: killMatching('npm.cmd'),
    node: killMatching('node.exe'),
  };
  log('killed counts', counts);

  log('cleaning node_modules...');
  removeDirRecursive(path.join(ROOT, 'node_modules'));
  log('node_modules cleaned');

  try {
    fs.unlinkSync(path.join(ROOT, 'package-lock.json'));
    log('lockfile removed');
  } catch (e) {
    log('lockfile unlink skipped', e.message);
  }

  log('npm install...');
  const install = execInstall('npm install --no-audit --no-fund');
  log('install ok:', install.ok, 'status:', install.status, 'signal:', install.signal);
  if (!install.ok) {
    log('stdout tail:', install.stdout.slice(-3000));
    log('stderr tail:', install.stderr.slice(-8000));
  }

  const nmPath = path.join(ROOT, 'node_modules');
  log('node_modules after:', fs.existsSync(nmPath));
  log('lockfile after:', fs.existsSync(path.join(ROOT, 'package-lock.json')));

  if (install.ok) {
    log('verify ajv-keywords...');
    const v1 = execInstall('node -e "require(\'ajv-keywords\'); console.log(\'ajv-keywords OK\')"');
    log('ajv-keywords ok:', v1.ok);
    if (!v1.ok) {
      log('v1 stdout:', v1.stdout);
      log('v1 stderr:', v1.stderr.slice(0, 3000));
    }

    log('verify ajv codegen...');
    log('ajv codegen exists:', fs.existsSync(path.join(nmPath, 'ajv/dist/compile/codegen.js')));

    log('verify expo-router plugin...');
    log('expo-router plugin exists:', fs.existsSync(path.join(nmPath, 'expo-router/plugin/build/index.js')));
  }

  log('done');
}

main();

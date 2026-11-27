const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const ROOT = 'c:/Users/user/Desktop/AdvenwareACL/internship';

function log(...args) {
  console.log('[ajv-fix]', ...args);
}

function exec(cmd, opts = {}) {
  try {
    const out = cp.execSync(cmd, {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
      timeout: 300000,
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
      message: e.message,
    };
  }
}

function main() {
  const codegen = path.join(ROOT, 'node_modules/ajv/dist/compile/codegen.js');
  log('codegen exists before:', fs.existsSync(codegen));

  log('npm install ajv...');
  const res = exec('npm install ajv --no-audit --no-fund');
  log('install ok:', res.ok);
  if (!res.ok) {
    log('status:', res.status);
    log('signal:', res.signal);
    log('stdout:', res.stdout.slice(0, 2000));
    log('stderr:', res.stderr.slice(0, 4000));
  } else {
    log('stdout tail:', res.stdout.slice(-1500));
  }

  log('codegen exists after:', fs.existsSync(codegen));

  log('verify ajv-keywords require...');
  const verify = exec('node -e "require(\'ajv-keywords\'); console.log(\'ajv-keywords OK\')"');
  log('verify ok:', verify.ok);
  if (!verify.ok) {
    log('verify stdout:', verify.stdout);
    log('verify stderr:', verify.stderr.slice(0, 2000));
  }

  log('done');
}

main();

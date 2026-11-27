import { execSync } from 'child_process';
import { rmSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = __dirname;

function sh(cmd) {
  try {
    return execSync(cmd, { cwd: root, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();
  } catch (e) {
    const stderr = e.stderr ? String(e.stderr).trim() : '';
    const stdout = e.stdout ? String(e.stdout).trim() : '';
    return '[CMD ERROR]\n' + stdout + '\n' + stderr;
  }
}

console.log('Cleaning partial tree...');
try { rmSync(join(root, 'node_modules'), { recursive: true, force: true }); } catch {}
try { rmSync(join(root, 'package-lock.json'), { force: true }); } catch {}

console.log('npm cache clean...');
console.log(sh('npm cache clean --force'));

console.log('\nInstalling dependencies...\n');
console.log(sh('npm install --no-audit --no-fund'));

console.log('\nResult files:');
console.log('node_modules exists:', existsSync(join(root, 'node_modules')));
console.log('package-lock.json exists:', existsSync(join(root, 'package-lock.json')));

console.log('\nModule probes:');
try { require(join(root, 'node_modules', 'expo')); console.log('expo: ok'); } catch (e) { console.log('expo: MISSING (' + (e.code || e.message) + ')'); }
try { require(join(root, 'node_modules', 'expo-router')); console.log('expo-router: ok'); } catch (e) { console.log('expo-router: MISSING (' + (e.code || e.message) + ')'); }
try { require(join(root, 'node_modules', 'react-native')); console.log('react-native: ok'); } catch (e) { console.log('react-native: MISSING (' + (e.code || e.message) + ')'); }

console.log('\nDone.');

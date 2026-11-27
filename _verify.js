const fs = require('fs');
const cp = require('child_process');
const root = 'c:/Users/user/Desktop/AdvenwareACL/internship';

function sh(cmd) {
  try {
    return cp.execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();
  } catch (e) {
    return 'ERROR: ' + (e.stderr ? e.stderr.toString().trim() : e.message);
  }
}

const lines = [];
lines.push('PWD=' + sh('cd /d ' + root + ' && cd'));
lines.push('node=' + process.version);

const haveModules = fs.existsSync(root + '/node_modules');
lines.push('node_modules=' + (haveModules ? 'exists' : 'missing'));
if (haveModules) {
  try {
    lines.push('node_modules entry count=' + fs.readdirSync(root + '/node_modules').length);
  } catch (e) {
    lines.push('node_modules entry count=unreadable');
  }

  try {
    const expoPkg = JSON.parse(fs.readFileSync(root + '/node_modules/expo/package.json', 'utf8'));
    lines.push('expo version=' + expoPkg.version);
  } catch (e) {
    lines.push('expo package.error=' + e.message);
  }
  try {
    const rnPkg = JSON.parse(fs.readFileSync(root + '/node_modules/react-native/package.json', 'utf8'));
    lines.push('react-native version=' + rnPkg.version);
  } catch (e) {
    lines.push('react-native package.error=' + e.message);
  }
  try {
    const routerPkg = JSON.parse(fs.readFileSync(root + '/node_modules/expo-router/package.json', 'utf8'));
    lines.push('expo-router version=' + routerPkg.version);
  } catch (e) {
    lines.push('expo-router package.error=' + e.message);
  }

  try {
    require(root + '/node_modules/ajv-keywords');
    lines.push('ajv-keywords require=OK');
  } catch (e) {
    lines.push('ajv-keywords require=ERR: ' + (e.code || e.message));
  }

  try {
    require(root + '/node_modules/expo-router');
    lines.push('expo-router require=OK');
  } catch (e) {
    lines.push('expo-router require=ERR: ' + (e.code || e.message));
  }
}

lines.push('package-lock.json=' + (fs.existsSync(root + '/package-lock.json') ? 'exists' : 'missing'));
lines.push('npx expo-doctor=' + sh('cd /d ' + root + ' && npx expo-doctor --verbose 2>&1'));

console.log(lines.join('\n'));

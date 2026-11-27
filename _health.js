const fs = require('fs');
const root = 'c:/Users/user/Desktop/AdvenwareACL/internship';
const ns = root + '/node_modules';

const wanted = [
  'expo',
  'expo-router',
  'react-native',
  'react',
  'ajv',
  'ajv-keywords',
  'schema-utils',
  'expo-dev-client',
  'metro',
  '@expo/config',
  'expo-modules-core',
  'react-native-community/netinfo',
  'expo-image',
];

function pkgVersion(name){
  try{
    return JSON.parse(fs.readFileSync(ns+'/'+name+'/package.json','utf8')).version;
  }catch(e){
    return null;
  }
}

console.log('node_modules exists:', fs.existsSync(ns));
console.log('package-lock.json exists:', fs.existsSync(root+'/package-lock.json'));

const results = wanted.map(name => {
  const exists = fs.existsSync(ns+'/'+name);
  const ver = exists ? pkgVersion(name) : null;
  return name + ': ' + (exists?('installed v'+ver):'MISSING');
});

console.log('--- core packages ---');
console.log(results.join('\n'));

console.log('--- key files ---');
console.log('expo-router/plugin/build/index.js exists:', fs.existsSync(ns+'/expo-router/plugin/build/index.js'));
console.log('expo-dev-client package.json exists:', fs.existsSync(ns+'/expo-dev-client/package.json'));
console.log('metro package.json exists:', fs.existsSync(ns+'/metro/package.json'));
console.log('react-native local-cli exists:', fs.existsSync(ns+'/react-native/local-cli'));
console.log('react-native/ReactCommon exists:', fs.existsSync(ns+'/react-native/ReactCommon'));
console.log('expo/modules küresel muhasebe dosyası:', fs.existsSync(ns+'/expo-modules-core/package.json'));

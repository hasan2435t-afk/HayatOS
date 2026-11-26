const esbuild = require('esbuild-wasm');

esbuild.build({
  entryPoints: ['src/firebase-bundle.js'],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: 'es2020',
  outfile: 'public/firebase-bundle.js'
}).then(() => {
  console.log('FIREBASE BUNDLE BASARIYLA OLUSTURULDU');
}).catch(error => {
  console.error('DERLEME HATASI:', error);
  process.exit(1);
});

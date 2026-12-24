// The Ant Web worker expects its cores served at ./builds/ beside the page.
// Copy only the Shapes cores (both builds) from the installed npm package so
// `npm run build` can be re-run after a dependency update: `npm run assets`.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcBase = join(root, 'node_modules', '@desert-ant-labs', 'ant-web', 'builds');
if (!existsSync(srcBase)) {
  console.error('ant-web builds not found — run `npm install` first.');
  process.exit(1);
}
for (const build of ['simd128', 'relaxed']) {
  const dest = join(root, 'public', 'builds', build);
  mkdirSync(dest, { recursive: true });
  for (const file of ['shapes.js', 'shapes.wasm', 'antpar.wasm', 'bridge-shapes.js', 'runtime-shapes.js']) {
    copyFileSync(join(srcBase, build, file), join(dest, file));
    console.log(`public/builds/${build}/${file}`);
  }
}
mkdirSync(join(root, 'public', 'builds'), { recursive: true });
copyFileSync(join(srcBase, 'cores.js'), join(root, 'public', 'builds', 'cores.js'));
console.log('public/builds/cores.js');

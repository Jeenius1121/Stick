// Assemble le jeu en un seul index.html (CSS + JS inlinés) dans dist/.
// --release : produit aussi release/bundle-<version>.zip + release/update.json (mise à jour OTA).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const pkg = JSON.parse(rd('package.json'));
const release = process.argv.includes('--release');
const repo = process.env.GITHUB_REPOSITORY || 'Jeenius1121/Stick';
const dist = path.join(root, 'dist');
const out = path.join(root, 'release');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'fonts'), { recursive: true });

const changelog = JSON.parse(rd('src/changelog.json'));
const css = rd('src/css/app.css');
const jsFiles = fs.readdirSync(path.join(root, 'src/js')).filter((f) => f.endsWith('.js')).sort();
const js = jsFiles.map((f) => `// ---------- ${f}\n` + rd('src/js/' + f)).join('\n');
const consts =
  `const APP_VERSION=${JSON.stringify(pkg.version)},NATIVE_VERSION=${Number(pkg.nativeVersion) || 1},` +
  `BUILD_DATE=${JSON.stringify(new Date().toISOString().slice(0, 10))},REPO=${JSON.stringify(repo)},` +
  `RELEASES_URL='https://github.com/'+REPO+'/releases',UPDATE_URL=RELEASES_URL+'/latest/download/update.json',` +
  `CHANGELOG=${JSON.stringify(changelog)};\n`;

if (js.includes('</script')) throw new Error('le JS contient </script>');
const html = rd('src/shell.html')
  .replace('/*CSS*/', () => css)
  .replace('/*JS*/', () => consts + js)
  .replaceAll('%VERSION%', pkg.version);
fs.writeFileSync(path.join(dist, 'index.html'), html);

// polices embarquées (fonctionnent hors ligne dans l'APK)
const fonts = [
  ['@fontsource/bungee', 'bungee', [400]],
  ['@fontsource/rubik', 'rubik', [500, 600, 700, 800]],
];
for (const [mod, name, weights] of fonts)
  for (const w of weights)
    for (const sub of ['latin', 'latin-ext']) {
      const f = `${name}-${sub}-${w}-normal.woff2`;
      fs.copyFileSync(path.join(root, 'node_modules', mod, 'files', f), path.join(dist, 'fonts', f));
    }
for (const f of fs.readdirSync(path.join(root, 'src/assets')))
  fs.copyFileSync(path.join(root, 'src/assets', f), path.join(dist, f));

const kb = (fs.statSync(path.join(dist, 'index.html')).size / 1024).toFixed(0);
console.log(`dist/index.html  v${pkg.version}  ${jsFiles.length} modules  ${kb} Ko`);

if (release) {
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  const zipName = `bundle-${pkg.version}.zip`;
  execFileSync('zip', ['-q', '-r', '-X', path.join(out, zipName), '.'], { cwd: dist });
  const buf = fs.readFileSync(path.join(out, zipName));
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  const entry = changelog.find((c) => c.version === pkg.version) || { notes: [] };
  const base = `https://github.com/${repo}/releases/download/v${pkg.version}`;
  const update = {
    version: pkg.version,
    minNative: Number(pkg.nativeVersion) || 1,
    date: new Date().toISOString(),
    title: entry.title || '',
    notes: entry.notes || [],
    bundle: { url: `${base}/${zipName}`, checksum: sha, size: buf.length },
    apk: { url: `${base}/BastonInfinie-${pkg.version}.apk` },
  };
  fs.writeFileSync(path.join(out, 'update.json'), JSON.stringify(update, null, 2));
  const md = [`## ${entry.title || 'Baston Infinie ' + pkg.version}`, '', ...(entry.notes || []).map((n) => `- ${n}`)].join('\n');
  fs.writeFileSync(path.join(out, 'notes.md'), md + '\n');
  console.log(`release/${zipName}  ${(buf.length / 1024).toFixed(0)} Ko  sha256 ${sha.slice(0, 12)}…`);
}

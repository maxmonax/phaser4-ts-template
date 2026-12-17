// Turns a fresh copy of the template into a new game:
//
//   npm run init -- my-game "My Game"
//
// Sets the package name and version, the page title, the save key and the title on
// the menu screen, keeps both template READMEs for reference and removes itself.
// See "Replacing the demo" in docs/GUIDE.md to replace the example round.
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const force = args.includes('--force');
const [name, title = name] = args.filter((arg) => !arg.startsWith('--'));

function fail(message) {
  console.error(`✗ ${message}`);
  process.exit(1);
}

const read = (file) => readFileSync(join(root, file), 'utf8');
const write = (file, text) => writeFileSync(join(root, file), text);

/** Replaces the first match of `pattern`; a file that does not match is a reason to stop. */
function replaceIn(file, pattern, replacement) {
  const text = read(file);
  if (!pattern.test(text)) fail(`${file}: nothing matches ${pattern}, the file is not changed.`);
  write(
    file,
    text.replace(pattern, () => replacement)
  );
  console.log(`✓ ${file}`);
}

/** A TypeScript string literal the way Prettier would write it. */
function quote(text) {
  const escaped = text.replaceAll('\\', '\\\\');
  if (text.includes("'") && !text.includes('"')) return `"${escaped}"`;
  return `'${escaped.replaceAll("'", "\\'")}'`;
}

if (!name || !/^[a-z0-9][a-z0-9._-]*$/.test(name)) {
  fail(
    'Usage: npm run init -- <package-name> ["Game Title"]\n' +
      '  package-name: lower-case letters, digits, "-", "." and "_", e.g. my-game'
  );
}

const pkg = JSON.parse(read('package.json'));
if (!/^phaser\d(-ts)?-template$/.test(pkg.name) && !force) {
  fail(`The project is already named "${pkg.name}". Pass --force to rename it again.`);
}

// Check both copies before changing the project or overwriting a previous guide.
const readmes = [
  ['README.md', 'TEMPLATE.md'],
  ['README.ru.md', 'TEMPLATE.ru.md'],
];
for (const [source, target] of readmes) {
  if (!existsSync(join(root, source))) fail(`Missing template file: ${source}`);
  if (existsSync(join(root, target))) fail(`Cannot save ${source}: ${target} already exists.`);
}

// package.json and the lock file
pkg.name = name;
pkg.version = '0.1.0';
pkg.description = title;
delete pkg.scripts.init;
write('package.json', `${JSON.stringify(pkg, null, 2)}\n`);
console.log('✓ package.json');

const hasLock = existsSync(join(root, 'package-lock.json'));
if (hasLock) {
  const lock = JSON.parse(read('package-lock.json'));
  lock.name = name;
  lock.version = pkg.version;
  if (lock.packages?.['']) {
    lock.packages[''].name = name;
    lock.packages[''].version = pkg.version;
  }
  write('package-lock.json', `${JSON.stringify(lock, null, 2)}\n`);
  console.log('✓ package-lock.json');
}

// The page title, the save key and the title on the menu screen
const htmlTitle = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
replaceIn('index.html', /<title>[^<]*<\/title>/, `<title>${htmlTitle}</title>`);
replaceIn('src/data/Config.ts', /KEY: '[^']*'/, `KEY: '${name}'`);
// One file per language: en.ts, ru.ts, ja.ts...
const locales = readdirSync(join(root, 'src/locale')).filter((file) => /^[a-z]{2}\.ts$/.test(file));
for (const locale of locales) {
  replaceIn(`src/locale/${locale}`, /menu_title: (['"]).*\1,/, `menu_title: ${quote(title)},`);
}

// Keep the language switcher local to the template guides. Leave external URLs alone.
for (const [source, target] of readmes) {
  const text = read(source).replace(
    /(\]\(|href=["'])(?:\.\/)?README(\.ru)?\.md(?=[?#)"'])/g,
    '$1TEMPLATE$2.md'
  );
  renameSync(join(root, source), join(root, target));
  write(target, text);
  console.log(`✓ ${target}`);
}

write(
  'README.md',
  [
    `# ${title}`,
    '',
    'Built with Phaser, TypeScript and Vite. Requires Node.js 22.12 or newer.',
    '',
    '[Developer guide](docs/GUIDE.md) · [Replace the demo](docs/GUIDE.md#replacing-the-demo) · [Yandex release checklist](docs/YANDEX_RELEASE_CHECKLIST.md)',
    '',
    '```sh',
    hasLock ? 'npm ci' : 'npm install',
    'npm run dev        # http://localhost:9100',
    'npm run check      # types, lint, formatting, unit tests',
    'npm run build:all  # dist/<platform>',
    '```',
    '',
    'Template documentation · [English](TEMPLATE.md) · [Русский](TEMPLATE.ru.md)',
    '',
  ].join('\n')
);
console.log('✓ README.md');

rmSync(fileURLToPath(import.meta.url));

console.log(`
"${title}" is ready. Next:
  - replace the icons in public/assets/icons/
  - set the game size and orientation in src/data/Config.ts
  - translate the title in src/locale/ if it differs between languages
  - see "Replacing the demo" in docs/GUIDE.md for the rest`);

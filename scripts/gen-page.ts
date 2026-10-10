/**
 * Scaffold a new page from example-page.
 *   pnpm gen:page <plural-kebab> [singular-kebab]
 *   pnpm gen:page orders          -> singular "order"
 *   pnpm gen:page categories category
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';

const [plural, singularArg] = process.argv.slice(2);
if (!plural || !/^[a-z][a-z0-9-]*$/.test(plural)) {
  console.error('Usage: pnpm gen:page <plural-kebab> [singular-kebab]');
  process.exit(1);
}
const singular = singularArg ?? plural.replace(/ies$/, 'y').replace(/s$/, '');

const camel = (s: string) => s.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
const pascal = (s: string) => camel(s).replace(/^./, (c) => c.toUpperCase());

const root = path.resolve(import.meta.dirname, '..');
const source = path.join(root, 'src/routes/_dashboard/example-page');
const target = path.join(root, 'src/routes/_dashboard', plural);
if (existsSync(target)) {
  console.error(`Already exists: ${target}`);
  process.exit(1);
}

// Words that look like the example's noun but belong to shared code; never renamed.
const protectedTokens = ['SelectItem', 'DropdownMenuItem', 'data.items', 'DataTable'];

// Most specific patterns first. Identifiers use camel/Pascal; paths, files and URLs use kebab.
const rules: [RegExp, string][] = [
  [/example-page/g, plural],
  [/navigation:items/g, `navigation:${camel(plural)}`],
  [/'items:/g, `'${camel(plural)}:`],
  [/'items'/g, `'${camel(plural)}'`],
  [/\/items/g, `/${plural}`],
  [/-items([-.])/g, `-${plural}$1`],
  [/-item([-.])/g, `-${singular}$1`],
  [/(['"/.])item-/g, `$1${singular}-`],
  [/\/item\./g, `/${singular}.`],
  [/Items/g, pascal(plural)],
  [/Item/g, pascal(singular)],
  [/\bitems\b/g, camel(plural)],
  [/\bitem\b/g, camel(singular)],
  [/\bitem(?=[A-Z.])/g, camel(singular)],
];

function transform(text: string) {
  const stash = protectedTokens.map((token, index) => [token, `\u0000${index}\u0000`] as const);
  let out = stash.reduce((acc, [token, mark]) => acc.split(token).join(mark), text);
  out = rules.reduce((acc, [pattern, replacement]) => acc.replace(pattern, replacement), out);
  return stash.reduce((acc, [token, mark]) => acc.split(mark).join(token), out);
}

function walk(dir: string, visit: (file: string) => void) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, visit);
    else visit(full);
  }
}

cpSync(source, target, { recursive: true });
// The example's tests assert example data; start the new page with an empty tests folder.
rmSync(path.join(target, '-tests'), { recursive: true });
mkdirSync(path.join(target, '-tests'));
writeFileSync(path.join(target, '-tests', '.gitkeep'), '');

// Rewrite content and file names.
walk(target, (file) => {
  writeFileSync(file, transform(readFileSync(file, 'utf8')));
  const base = path.basename(file);
  const renamed = base
    .replace(/^\$itemId/, `$${camel(singular)}Id`)
    .replace(/(^|[-.])items(?=[-.])/g, `$1${plural}`)
    .replace(/(^|[-.])item(?=[-.])/g, `$1${singular}`);
  if (renamed !== base) renameSync(file, path.join(path.dirname(file), renamed));
});

// Translations live in shared/i18n/locales/<lang>/<namespace>.json
const localesDir = path.join(root, 'src/shared/i18n/locales');
for (const lang of readdirSync(localesDir)) {
  const from = path.join(localesDir, lang, 'items.json');
  if (existsSync(from)) cpSync(from, path.join(localesDir, lang, `${camel(plural)}.json`));
}

console.log(`Created src/routes/_dashboard/${plural}`);
console.log(
  'Next: run "pnpm typecheck" (regenerates the route tree), edit types/services/translations, update the mock handler.',
);

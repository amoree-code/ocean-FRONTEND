/**
 * Turn a fresh copy of the template into a new project.
 *   pnpm init:project <package-name> "<App name>" ["<اسم التطبيق>"]
 *   pnpm init:project acme-admin "Acme Admin" "لوحة أكمي"
 *
 * Renames the package, resets version and CHANGELOG.md, and sets the app name
 * (en, optionally ar) in the translations and in index.html. Safe to run once.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [name, appName, appNameAr] = process.argv.slice(2);
if (!name || !/^[a-z][a-z0-9-]*$/.test(name) || !appName) {
  console.error('Usage: pnpm init:project <package-name-kebab> "<App name>" ["<Arabic app name>"]');
  process.exit(1);
}

const root = path.resolve(import.meta.dirname, '..');
const file = (rel: string) => path.join(root, rel);

function edit(rel: string, change: (text: string) => string) {
  const text = readFileSync(file(rel), 'utf8');
  const next = change(text);
  if (next === text) console.warn(`No change in ${rel}`);
  writeFileSync(file(rel), next);
}

const json = (value: string) => JSON.stringify(value);
const setAppName = (value: string) => (text: string) =>
  text.replace(/"appName": ".*"/, `"appName": ${json(value)}`);

edit('package.json', (text) =>
  text
    .replace(/"name": ".*"/, `"name": ${json(name)}`)
    .replace(/"version": ".*"/, '"version": "0.1.0"'),
);
writeFileSync(file('CHANGELOG.md'), `# ${name}\n`);
edit('src/shared/i18n/locales/en/common.json', setAppName(appName));
if (appNameAr) edit('src/shared/i18n/locales/ar/common.json', setAppName(appNameAr));
edit('index.html', (text) => text.replace(/<title>.*<\/title>/, `<title>${appName}</title>`));

console.log(
  `Initialised "${name}" (${appName}). Next: replace the brand icon in app-sidebar.tsx, set roles, run pnpm gen:page.`,
);

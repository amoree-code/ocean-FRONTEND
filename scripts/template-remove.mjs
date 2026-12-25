// Removes a demo part of the template: `pnpm template:remove <example|home|login|all>`.
// It deletes the part's files, its sidebar, query-key and translation entries, and then the
// ui components and packages nothing else imports. Undo it with git.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BLANK_HOME = `import { createFileRoute } from '@tanstack/react-router';
import { PageHeader } from '@/components/common/PageHeader';
import { useLocale } from '@/provider/locale-provider';

export const Route = createFileRoute('/_dashboard/')({
  component: HomePage,
});

function HomePage() {
  const { t } = useLocale();
  return <PageHeader title={t('nav.home')} />;
}
`;

const PARTS = {
  example: {
    paths: ['src/routes/_dashboard/example'],
    // Whole lines dropped from a file.
    lines: {
      'src/components/sidebar/sidebarData.ts': /to: '\/example'/,
      'src/shared/helpers/keys.ts': /^\s*ListExample:/,
    },
    translations: /^(example\.|nav\.example$)/,
    ui: ['alert-dialog'],
    packages: [],
  },
  login: {
    paths: ['src/routes/_auth'],
    translations: /^login\./,
    ui: [],
    packages: [],
  },
  home: {
    paths: ['src/routes/_dashboard/-home'],
    write: { 'src/routes/_dashboard/index.tsx': BLANK_HOME },
    ui: ['chart', 'drawer', 'tabs', 'toggle-group', 'toggle', 'checkbox'],
    packages: [
      '@dnd-kit/core',
      '@dnd-kit/modifiers',
      '@dnd-kit/sortable',
      '@dnd-kit/utilities',
      'recharts',
      'vaul',
    ],
  },
};

const run = (command, args) => execFileSync(command, args, { stdio: 'inherit' });

const sourceFiles = () =>
  readdirSync('src', { recursive: true })
    .map((file) => join('src', file))
    .filter((file) => /\.(tsx?|css)$/.test(file));

const isImported = (specifier) =>
  sourceFiles().some((file) => {
    const source = readFileSync(file, 'utf8');
    return source.includes(`'${specifier}'`) || source.includes(`"${specifier}"`);
  });

function removePart(name) {
  const part = PARTS[name];
  if (!part.paths.some((path) => existsSync(path))) {
    console.log(`${name}: already removed`);
    return;
  }

  for (const path of part.paths) rmSync(path, { recursive: true });
  for (const [file, content] of Object.entries(part.write ?? {})) writeFileSync(file, content);
  for (const [file, pattern] of Object.entries(part.lines ?? {})) {
    const lines = readFileSync(file, 'utf8').split('\n');
    writeFileSync(file, lines.filter((line) => !pattern.test(line)).join('\n'));
  }
  if (part.translations) {
    for (const file of readdirSync('src/locales')) {
      const path = join('src/locales', file);
      const entries = Object.entries(JSON.parse(readFileSync(path, 'utf8')));
      const kept = entries.filter(([key]) => !part.translations.test(key));
      writeFileSync(path, `${JSON.stringify(Object.fromEntries(kept), null, 2)}\n`);
    }
  }

  // In this order: a ui component may be the last thing importing another one, or a package.
  for (const ui of part.ui) {
    const path = `src/components/ui/${ui}.tsx`;
    if (existsSync(path) && !isImported(`@/components/ui/${ui}`)) rmSync(path);
  }
  const { dependencies } = JSON.parse(readFileSync('package.json', 'utf8'));
  const unused = part.packages.filter((name) => name in dependencies && !isImported(name));
  if (unused.length > 0) run('pnpm', ['remove', ...unused]);
  console.log(`${name}: removed`);
}

const [target] = process.argv.slice(2);
if (target !== 'all' && !Object.hasOwn(PARTS, target ?? '')) {
  console.error(`Usage: pnpm template:remove <${[...Object.keys(PARTS), 'all'].join('|')}>`);
  process.exit(1);
}
// Files are deleted for good, so whatever is not committed yet would be lost.
if (execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim()) {
  console.error('Commit or stash your changes first, so this can be undone with git.');
  process.exit(1);
}

for (const name of target === 'all' ? Object.keys(PARTS) : [target]) removePart(name);
// Drops the imports the removed lines used, then refreshes the route tree and checks the types.
run('pnpm', ['exec', 'biome', 'check', '--write', '--unsafe', 'src']);
run('pnpm', ['typecheck']);

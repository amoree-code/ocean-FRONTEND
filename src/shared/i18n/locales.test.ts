import { localeCodes } from './locale-config';

const files = import.meta.glob<Record<string, unknown>>('./locales/*/*.json', {
  eager: true,
  import: 'default',
});

/** namespace -> language -> every dotted key path in that file. */
function keysByNamespace() {
  const result: Record<string, Record<string, string[]>> = {};
  const collect = (value: unknown, prefix: string): string[] =>
    value && typeof value === 'object'
      ? Object.entries(value).flatMap(([key, child]) =>
          collect(child, prefix ? `${prefix}.${key}` : key),
        )
      : [prefix];
  for (const [path, content] of Object.entries(files)) {
    const [, lang, namespace] = path.match(/locales\/([^/]+)\/([^/]+)\.json$/) ?? [];
    if (!lang || !namespace) continue;
    result[namespace] ??= {};
    result[namespace][lang] = collect(content, '').sort();
  }
  return result;
}

describe('translation files', () => {
  const byNamespace = keysByNamespace();

  it.each(Object.keys(byNamespace))('%s has the same keys in every language', (namespace) => {
    const languages = byNamespace[namespace] ?? {};
    expect(Object.keys(languages).sort()).toEqual([...localeCodes].sort());
    const [first, ...rest] = localeCodes;
    for (const lang of rest) expect(languages[lang]).toEqual(languages[first as string]);
  });

  it('has no empty values', () => {
    for (const content of Object.values(files)) {
      expect(JSON.stringify(content)).not.toContain('""');
    }
  });
});

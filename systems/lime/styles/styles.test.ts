import { globSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { cn } from '../lib/cn.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Every system's folder name under `systems/`, this one included. */
const systemNames = readdirSync(join(root, '..'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const nameGlobs = [
  'styles/**/*.css',
  'components/**/*.tsx',
  'scope/**/*',
  'lib/**/*',
  'lab/**/*.{ts,tsx,mjs,html,css}',
  'color/brands.ts',
];

/** The files the globs match, relative to the system, without build output. A glob's top folder must exist. */
function filesIn(globs: string[]): string[] {
  for (const glob of globs) statSync(join(root, glob.split('/')[0] as string));
  return globSync(globs, {
    cwd: root,
    exclude: ['**/dist/**'],
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(root, join(entry.parentPath, entry.name)))
    .sort();
}

// Each pattern captures the identifier; the key is the kind of identifier.
const namePatterns: [kind: string, pattern: RegExp][] = [
  ['custom property', /(--[a-z0-9-]+)/g],
  [
    'utility, keyframes or property',
    /@(?:utility|keyframes|property)\s+(?:--)?([\w-]+)/g,
  ],
  ['slot', /data-slot=["'{`]([^"'`}]+)/g],
];

/** The identifiers a source text defines or uses, each with its kind. Prose and CSS keywords are not identifiers. */
function namesIn(text: string): Map<string, string> {
  const names = new Map<string, string>();
  for (const [kind, pattern] of namePatterns) {
    for (const [, name] of text.matchAll(pattern)) {
      names.set(name as string, kind);
    }
  }
  return names;
}

/** Every identifier in the files the globs match, plus story titles and brand names, each with its file. */
function definedNames(globs: string[]): Map<string, string> {
  const names = new Map<string, string>();
  for (const file of filesIn(globs)) {
    const text = readFileSync(join(root, file), 'utf8');
    const found = [...namesIn(text).keys()];
    if (file.endsWith('.stories.tsx')) {
      found.push(
        ...[...text.matchAll(/title:\s*['"]([^'"]+)/g)].map(
          (m) => m[1] as string
        )
      );
    }
    if (file === 'color/brands.ts') {
      found.push(
        ...[...text.matchAll(/name:\s*'([^']+)'/g)].map((m) => m[1] as string)
      );
    }
    for (const name of found) names.set(name, file);
  }
  return names;
}

function sourceFiles(folders: string[], extensions: string[]): string[] {
  return folders
    .flatMap((folder) =>
      readdirSync(join(root, folder), {
        recursive: true,
        encoding: 'utf8',
      }).map((file) => join(root, folder, file))
    )
    .filter((path) => extensions.some((extension) => path.endsWith(extension)))
    .filter((path) => !/\.(test|stories)\.tsx?$/.test(path));
}

const styleFiles = () => sourceFiles(['styles'], ['.css']);
const sourceAndStyleFiles = () =>
  sourceFiles(['styles', 'components', 'scope'], ['.css', '.ts', '.tsx']);

function matches(files: string[], pattern: RegExp, group = 1): Set<string> {
  const found = new Set<string>();
  for (const file of files) {
    for (const match of readFileSync(file, 'utf8').matchAll(pattern)) {
      found.add(match[group] as string);
    }
  }
  return found;
}

describe('Lime styles', () => {
  it('every referenced variable is declared', () => {
    const files = sourceAndStyleFiles();
    // Declared as `--nx-x:` in CSS, `[--nx-x:` in a class string, or `'--nx-x':` in the scope's style object.
    const declared = matches(files, /(--nx-[a-z0-9-]+)['"]?\s*:/g);
    const referenced = matches(files, /var\((--nx-[a-z0-9-]+)/g);
    expect([...referenced].filter((name) => !declared.has(name))).toEqual([]);
  });

  it('flags a system name in an identifier and ignores it in prose', () => {
    const sample = `/* the current step */ .x { color: currentColor; --nx-current-fill: red; }
    <li aria-current="step" data-slot="lesson">Current</li> @keyframes nx-lime-spin {}`;
    expect(
      [...namesIn(sample).keys()].filter((name) => /current|lime/i.test(name))
    ).toEqual(['--nx-current-fill', 'nx-lime-spin']);
  });

  it('no defined name carries a system name', () => {
    expect(systemNames).toContain(basename(root));
    const names = definedNames(nameGlobs);
    expect(names.size, 'identifiers scanned').toBeGreaterThan(50);
    const pattern = new RegExp(systemNames.join('|'), 'i');
    expect([...names].filter(([name]) => pattern.test(name))).toEqual([]);
  });

  it('registers every Lime utility with cn', () => {
    const names = matches(styleFiles(), /@utility\s+([\w-]+)/g);
    expect(names.size).toBeGreaterThan(0);
    for (const name of names) {
      expect(cn(`nx:${name}`, `nx:${name}`)).toBe(`nx:${name}`);
    }
  });
});

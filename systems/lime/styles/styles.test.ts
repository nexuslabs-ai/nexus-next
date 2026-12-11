import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { cn } from '../lib/cn.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function walk(dir: string): string[] {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return [];
  }
  return entries.flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function sourceFiles(folders: string[], extensions: string[]): string[] {
  return folders
    .flatMap((folder) => walk(join(root, folder)))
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

  it('no style, token, utility or keyframe name carries the system name', () => {
    const files = [
      ...sourceAndStyleFiles(),
      ...sourceFiles(['lib'], ['.ts', '.tsx']),
    ];
    const offenders = files
      .filter((file) => /lime/i.test(readFileSync(file, 'utf8')))
      .map((file) => relative(root, file));
    expect(offenders).toEqual([]);
  });

  it('prefixes every keyframe with nx-', () => {
    const names = matches(styleFiles(), /@keyframes\s+([\w-]+)/g);
    expect([...names].filter((name) => !name.startsWith('nx-'))).toEqual([]);
  });

  it('registers every Lime utility with cn', () => {
    const names = matches(styleFiles(), /@utility\s+([\w-]+)/g);
    expect(names.size).toBeGreaterThan(0);
    for (const name of names) {
      expect(cn(`nx:${name}`, `nx:${name}`)).toBe(`nx:${name}`);
    }
  });
});

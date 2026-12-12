import { globSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { cn } from '../lib/cn.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Every system's folder name under `systems/`, this one included. */
const systemNames = readdirSync(join(root, '..'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

/** The files the globs match, relative to the system. A missing folder matches nothing. */
function filesIn(globs: string[]): string[] {
  return globSync(globs, { cwd: root, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(root, join(entry.parentPath, entry.name)))
    .sort();
}

/** The matched files that ship: no tests or stories, so a story cannot declare a component's variable. */
function sourceFilesIn(globs: string[]): string[] {
  return filesIn(globs).filter((file) => !/\.(test|stories)\.tsx?$/.test(file));
}

function namesIn(files: string[], pattern: RegExp): Set<string> {
  const names = new Set<string>();
  for (const file of files) {
    for (const [, name] of readFileSync(join(root, file), 'utf8').matchAll(
      pattern
    )) {
      names.add(name as string);
    }
  }
  return names;
}

// Declared as `--nx-x:` in CSS, `[--nx-x:` in a class string, or `'--nx-x':` in the scope's style object.
const declaredVariables = (globs: string[]) =>
  namesIn(sourceFilesIn(globs), /(--nx-[a-z0-9-]+)['"]?\s*:/g);
const referencedVariables = (globs: string[]) =>
  namesIn(sourceFilesIn(globs), /var\(\s*(--nx-[a-z0-9-]+)/g);
const utilityNames = (globs: string[]) =>
  namesIn(filesIn(globs), /@utility\s+([\w-]+)/g);
const keyframeNames = (globs: string[]) =>
  namesIn(filesIn(globs), /@keyframes\s+([\w-]+)/g);

function filesMatching(pattern: RegExp, globs: string[]): string[] {
  return filesIn(globs).filter((file) =>
    pattern.test(readFileSync(join(root, file), 'utf8'))
  );
}

describe('styles', () => {
  it('every referenced variable is declared', () => {
    const globs = ['styles/*.css', 'components/**/*.{ts,tsx}', 'scope/**/*'];
    const declared = declaredVariables(globs);
    expect(
      [...referencedVariables(globs)].filter((name) => !declared.has(name))
    ).toEqual([]);
  });

  it('no style, token, utility or keyframe name carries a system name', () => {
    expect(systemNames).toContain(basename(root));
    expect(
      filesMatching(new RegExp(systemNames.join('|'), 'i'), [
        'styles/**/*.css',
        'components/**/*.tsx',
        'scope/**/*',
        'lib/**/*',
      ])
    ).toEqual([]);
  });

  it('prefixes every keyframe with nx-', () => {
    const names = [...keyframeNames(['styles/*.css'])];
    expect(names.length).toBeGreaterThan(0);
    expect(names.filter((name) => !name.startsWith('nx-'))).toEqual([]);
  });

  it('registers every utility with cn', () => {
    const names = utilityNames(['styles/*.css']);
    expect(names.size).toBeGreaterThan(0);
    for (const name of names) {
      expect(cn(`nx:${name}`, `nx:${name}`)).toBe(`nx:${name}`);
    }
  });

  it('keeps state guards in the style blocks', () => {
    expect(
      filesMatching(/data-force|:not\(:disabled/, ['components/**/*.tsx'])
    ).toEqual([]);
  });
});

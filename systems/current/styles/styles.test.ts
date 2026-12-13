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
  'lib/**/*',
  'scope/**/*',
  'components/**/*.{ts,tsx}',
  'lab/**/*.{ts,tsx,mjs,html,css}',
  '.storybook/*.{ts,tsx,css}',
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

/** The matched files that ship: no tests or stories, so a story cannot declare a component's variable. */
function sourceFilesIn(globs: string[]): string[] {
  return filesIn(globs).filter((file) => !/\.(test|stories)\.tsx?$/.test(file));
}

function patternMatchesIn(files: string[], pattern: RegExp): Set<string> {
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
  patternMatchesIn(sourceFilesIn(globs), /(--nx-[a-z0-9-]+)['"]?\s*:/g);
const referencedVariables = (globs: string[]) =>
  patternMatchesIn(sourceFilesIn(globs), /var\(\s*(--nx-[a-z0-9-]+)/g);
const utilityNames = (globs: string[]) =>
  patternMatchesIn(filesIn(globs), /@utility\s+([\w-]+)/g);

function filesMatching(pattern: RegExp, globs: string[]): string[] {
  return filesIn(globs).filter((file) =>
    pattern.test(readFileSync(join(root, file), 'utf8'))
  );
}

describe('styles', () => {
  it('every referenced variable is declared', () => {
    const globs = [
      'styles/*.css',
      'lib/**/*',
      'scope/**/*',
      'components/**/*.{ts,tsx}',
      'lab/**/*.{ts,tsx}',
      '.storybook/*.{ts,tsx}',
    ];
    const declared = declaredVariables(globs);
    const referenced = referencedVariables(globs);
    expect(referenced.size, 'referenced variables').toBeGreaterThan(0);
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

  it('registers every utility with cn', () => {
    const names = utilityNames(['styles/*.css']);
    expect(names.size).toBeGreaterThan(0);
    for (const name of names) {
      expect(cn(`nx:${name}`, `nx:${name}`)).toBe(`nx:${name}`);
    }
  });

  it('gives every Button and Card variant a line in its prop description', () => {
    const files = ['components/button/button.tsx', 'components/card/card.tsx'];
    for (const file of files) {
      const text = readFileSync(join(root, file), 'utf8');
      const map = /^ {6}variant: \{\n([\s\S]*?)\n {6}\},/m.exec(text)?.[1];
      const variants = [...(map ?? '').matchAll(/^ {8}'?([\w-]+)'?:/gm)].map(
        ([, name]) => name as string
      );
      // The JSDoc block right before `variant?:`, with no `*/` inside it.
      const doc =
        /\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*variant\?:/.exec(text)?.[1] ?? '';
      expect(variants.length, `variants in ${file}`).toBeGreaterThan(1);
      expect(
        variants.filter(
          (name) => !new RegExp(`^\\s*\\* - \`${name}\`: \\S`, 'm').test(doc)
        ),
        `${file}: of ${variants.length} variants, these have no line`
      ).toEqual([]);
    }
  });

  it('writes the focus outline once, in a style block', () => {
    const globs = [
      'styles/*.css',
      'components/**/*.tsx',
      'lab/**/*.tsx',
      '.storybook/*.{ts,tsx}',
    ];
    const files = sourceFilesIn(globs);
    expect(files.length, 'files scanned').toBeGreaterThan(10);
    const outline = /var\(--nx-borderwidth-focus\)[\s_]+solid/g;
    const found = files.flatMap((file) =>
      [...readFileSync(join(root, file), 'utf8').matchAll(outline)].map(
        () => file
      )
    );
    expect(found, `${files.length} files scanned`).toEqual([
      'styles/button.css',
    ]);
  });

  it('keeps state guards in the style blocks', () => {
    const globs = ['lib/**/*', 'components/**/*.tsx'];
    expect(filesIn(globs).length, 'files scanned').toBeGreaterThan(0);
    expect(filesMatching(/data-force|:not\(:disabled/, globs)).toEqual([]);
  });
});

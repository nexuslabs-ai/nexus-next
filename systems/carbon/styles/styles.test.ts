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

/**
 * The files the globs match, relative to the system, without build output. A
 * missing folder matches nothing, but the globs together must match a file, so
 * a scan never passes on nothing.
 */
function filesIn(globs: string[]): string[] {
  const files = globSync(globs, {
    cwd: root,
    exclude: ['**/dist/**'],
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(root, join(entry.parentPath, entry.name)))
    .sort();
  if (files.length === 0) {
    throw new Error(`No file matches ${globs.join(', ')}`);
  }
  return files;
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
const declaredVariables = (files: string[]) =>
  namesIn(files, /(--nx-[a-z0-9-]+)['"]?\s*:/g);
const referencedVariables = (files: string[]) =>
  namesIn(files, /var\(\s*(--nx-[a-z0-9-]+)/g);
const utilityNames = (files: string[]) =>
  namesIn(files, /@utility\s+([\w-]+)/g);

function filesMatching(pattern: RegExp, files: string[]): string[] {
  return files.filter((file) =>
    pattern.test(readFileSync(join(root, file), 'utf8'))
  );
}

const SPACING_PROPERTY = String.raw`(?:gap|row-gap|column-gap|padding(?:-[a-z]+)*|margin(?:-[a-z]+)*|inset(?:-[a-z]+)*)`;
// `padding: 4px` in a style block. The lookbehind skips variable names such as `--nx-control-gap`.
const CSS_SPACING = new RegExp(
  String.raw`(?<![\w-])(${SPACING_PROPERTY})\s*:\s*([^;{}]+)`,
  'g'
);
// `nx:[padding:4px_0]` or `nx:hover:[gap:8px]` in a class string.
const CLASS_SPACING = new RegExp(
  String.raw`\[(${SPACING_PROPERTY}):([^\]\s'"\`]+)\]`,
  'g'
);
// `nx:p-[4px]`, `nx:-mt-[4px]`, `nx:gap-x-[8px]` or `nx:inset-x-[4px]` in a class string.
const CLASS_SPACING_VALUE =
  /nx:(?:[^\s'"`]*:)?(-?(?:p[xytrblse]?|m[xytrblse]?|gap(?:-[xy])?|inset(?:-[xy])?))-\[([^\]\s'"`]+)\]/g;

interface SpacingLiteral {
  file: string;
  property: string;
  px: string;
}

/** Every px literal in a gap, padding, margin or inset value, in CSS and in `nx:` classes. */
function spacingLiterals(files: string[]): SpacingLiteral[] {
  const literals: SpacingLiteral[] = [];
  for (const file of files) {
    const source = readFileSync(join(root, file), 'utf8').replace(
      /\/\*[\s\S]*?\*\//g,
      ''
    );
    const patterns = file.endsWith('.css')
      ? [CSS_SPACING]
      : [CLASS_SPACING, CLASS_SPACING_VALUE];
    for (const pattern of patterns) {
      for (const [, property, value] of source.matchAll(pattern)) {
        for (const [, px] of (value as string).matchAll(/(\d*\.?\d+)px/g)) {
          literals.push({
            file,
            property: property as string,
            px: px as string,
          });
        }
      }
    }
  }
  return literals;
}

// Each scan's files are listed when the tests are collected, so every title
// gives its count. A scan whose globs match no file fails the whole file.
describe('styles', () => {
  const variableFiles = sourceFilesIn([
    'styles/*.css',
    'components/**/*.{ts,tsx}',
    'scope/**/*',
  ]);
  const nameFiles = filesIn([
    'styles/**/*.css',
    'components/**/*.tsx',
    'scope/**/*',
    'lib/**/*',
    'lab/**/*.{ts,tsx,mjs,html,css}',
  ]);
  const styleFiles = filesIn(['styles/*.css']);
  const utilities = utilityNames(styleFiles);
  const spacingFiles = filesIn([
    'styles/*.css',
    'components/**/*.tsx',
    'lab/**/*.tsx',
  ]);
  const literals = spacingLiterals(spacingFiles);

  it(`every referenced variable is declared (${variableFiles.length} files)`, () => {
    expect(variableFiles.length).toBeGreaterThan(0);
    const declared = declaredVariables(variableFiles);
    expect(
      [...referencedVariables(variableFiles)].filter(
        (name) => !declared.has(name)
      )
    ).toEqual([]);
  });

  it(`no style, token, utility or keyframe name carries a system name (${nameFiles.length} files)`, () => {
    expect(nameFiles.length).toBeGreaterThan(0);
    expect(systemNames).toContain(basename(root));
    expect(
      filesMatching(new RegExp(systemNames.join('|'), 'i'), nameFiles)
    ).toEqual([]);
  });

  it(`registers every utility with cn (${utilities.size} utilities)`, () => {
    expect(utilities.size).toBeGreaterThan(0);
    for (const name of utilities) {
      expect(cn(`nx:${name}`, `nx:${name}`)).toBe(`nx:${name}`);
    }
  });

  it(`keeps spacing literals on the recipe scale (${spacingFiles.length} files, ${literals.length} px literals)`, () => {
    const allowed = new Set([
      '0',
      '1',
      '2',
      '4',
      '8',
      '12',
      '16',
      '24',
      '32',
      '48',
      '64',
    ]);
    expect(spacingFiles.length).toBeGreaterThan(0);
    expect(literals.filter(({ px }) => !allowed.has(px))).toEqual([]);
  });

  it(`draws focus with outline, never only a box-shadow (${styleFiles.length} files)`, () => {
    expect(styleFiles.length).toBeGreaterThan(0);
    expect(
      filesMatching(/focus[^{]*\{[^}]*box-shadow[^}]*\}/, styleFiles)
    ).toEqual([]);
  });
});

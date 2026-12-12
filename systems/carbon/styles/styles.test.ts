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

const nameGlobs = [
  'styles/**/*.css',
  'components/**/*.tsx',
  'scope/**/*',
  'lib/**/*',
  'lab/**/*.{ts,tsx,mjs,html,css}',
  'color/brands.ts',
];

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
const declaredVariables = (files: string[]) =>
  patternMatchesIn(files, /(--nx-[a-z0-9-]+)['"]?\s*:/g);
const referencedVariables = (files: string[]) =>
  patternMatchesIn(files, /var\(\s*(--nx-[a-z0-9-]+)/g);
const utilityNames = (files: string[]) =>
  patternMatchesIn(files, /@utility\s+([\w-]+)/g);

// A pseudo-class state in a class string: `nx:focus-visible:[outline:…]`,
// `nx:md:hover:bg-…` or `nx:[&:hover]:…`. Structural variants such as
// `nx:last:` and data-attribute variants are not states of this kind.
const STATE = String.raw`(?:hover|active|focus(?:-visible|-within)?|disabled|enabled|checked|invalid|read-only|autofill)`;
const STATE_VARIANT = new RegExp(
  String.raw`nx:(?:[\w-]+:)*${STATE}:|\[&:${STATE}\b`
);

function filesMatching(pattern: RegExp, files: string[]): string[] {
  return files.filter((file) =>
    pattern.test(readFileSync(join(root, file), 'utf8'))
  );
}

const SPACING_PROPERTY = String.raw`(?:gap|row-gap|column-gap|padding(?:-[a-z]+)*|margin(?:-[a-z]+)*|inset(?:-[a-z]+)*|top|right|bottom|left|scroll-(?:margin|padding)(?:-[a-z]+)*)`;
// Tailwind's spacing utilities, such as `p`, `-mt`, `gap-x`, `inset-y`, `top`,
// `space-x` and `scroll-mb`.
const SPACING_UTILITY = String.raw`-?(?:(?:scroll-)?[pm][xytrblse]?|gap(?:-[xy])?|inset(?:-[xy])?|top|right|bottom|left|start|end|space-[xy])`;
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
// `nx:p-[4px]`, `nx:-mt-[4px]` or `nx:top-[4px]` in a class string.
const CLASS_SPACING_VALUE = new RegExp(
  String.raw`nx:(?:[^\s'"\`]*:)?(${SPACING_UTILITY})-\[([^\]\s'"\`]+)\]`,
  'g'
);
// `nx:gap-1.5`, `nx:px-2.5` or `nx:p-px` in a class string: a step of 4px, or 1px.
const CLASS_SPACING_STEP = new RegExp(
  String.raw`nx:(?:[^\s'"\`]*:)?(${SPACING_UTILITY})-(\d+(?:\.\d+)?|px)(?![\w./[-])`,
  'g'
);

const pxLiterals = (value: string) =>
  [...value.matchAll(/(\d*\.?\d+)px/g)].map(([, px]) => px as string);
const stepPx = (step: string) => [
  step === 'px' ? '1' : String(Number(step) * 4),
];

interface SpacingLiteral {
  file: string;
  property: string;
  px: string;
}

/** Every px length in a gap, padding, margin, inset or scroll spacing value, in CSS and in `nx:` classes. */
function spacingLiterals(files: string[]): SpacingLiteral[] {
  const literals: SpacingLiteral[] = [];
  for (const file of files) {
    const source = readFileSync(join(root, file), 'utf8').replace(
      /\/\*[\s\S]*?\*\//g,
      ''
    );
    const patterns: [RegExp, (value: string) => string[]][] = file.endsWith(
      '.css'
    )
      ? [[CSS_SPACING, pxLiterals]]
      : [
          [CLASS_SPACING, pxLiterals],
          [CLASS_SPACING_VALUE, pxLiterals],
          [CLASS_SPACING_STEP, stepPx],
        ];
    for (const [pattern, toPx] of patterns) {
      for (const [, property, value] of source.matchAll(pattern)) {
        for (const px of toPx(value as string)) {
          literals.push({ file, property: property as string, px });
        }
      }
    }
  }
  return literals;
}

/** Splits a list on commas outside parentheses. */
function topLevelParts(list: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const char of list) {
    if (char === '(') depth += 1;
    if (char === ')') depth -= 1;
    if (char === ',' && depth === 0) {
      parts.push(current.trim());
      current = '';
      continue;
    }
    current += char;
  }
  parts.push(current.trim());
  return parts;
}

/** Every shadow in every `box-shadow` value, comments removed. */
function boxShadows(files: string[]): { file: string; shadow: string }[] {
  const shadows: { file: string; shadow: string }[] = [];
  for (const file of files) {
    const source = readFileSync(join(root, file), 'utf8').replace(
      /\/\*[\s\S]*?\*\//g,
      ''
    );
    for (const [, value] of source.matchAll(
      /(?<![\w-])box-shadow\s*:\s*([^;{}]+)/g
    )) {
      for (const shadow of topLevelParts(value as string)) {
        shadows.push({ file, shadow });
      }
    }
  }
  return shadows;
}

// Each scan's files are listed when the tests are collected, so every title
// gives its count. A scan whose globs match no file fails the whole file.
describe('styles', () => {
  const variableFiles = sourceFilesIn([
    'styles/*.css',
    'components/**/*.{ts,tsx}',
    'scope/**/*',
  ]);
  const nameFiles = filesIn(nameGlobs);
  const definedNameMap = definedNames(nameGlobs);
  const styleFiles = filesIn(['styles/*.css']);
  const utilities = utilityNames(styleFiles);
  const spacingFiles = filesIn([
    'styles/*.css',
    'components/**/*.tsx',
    'lab/**/*.tsx',
  ]);
  const literals = spacingLiterals(spacingFiles);
  const shadows = boxShadows(styleFiles);
  const componentFiles = filesIn(['components/**/*.tsx']);
  const componentSources = sourceFilesIn(['components/**/*.tsx']);

  it(`every referenced variable is declared (${variableFiles.length} files)`, () => {
    expect(variableFiles.length).toBeGreaterThan(0);
    const declared = declaredVariables(variableFiles);
    expect(
      [...referencedVariables(variableFiles)].filter(
        (name) => !declared.has(name)
      )
    ).toEqual([]);
  });

  it('flags a system name in an identifier and ignores it in prose', () => {
    // Two made-up systems. One is hidden in the keyword `transparent`.
    const fixtureSystems = new RegExp(['parent', 'zeta'].join('|'), 'i');
    const sample = `/* the parent step */ .x { color: transparent; --nx-parent-fill: red; }
    <li aria-label="parent" data-slot="lesson">Zeta</li> @keyframes nx-zeta-spin {}`;
    expect(
      [...namesIn(sample).keys()].filter((name) => fixtureSystems.test(name))
    ).toEqual(['--nx-parent-fill', 'nx-zeta-spin']);
  });

  it(`no defined name carries a system name (${definedNameMap.size} identifiers in ${nameFiles.length} files)`, () => {
    expect(nameFiles.length).toBeGreaterThan(0);
    expect(systemNames).toContain(basename(root));
    expect(definedNameMap.size, 'identifiers scanned').toBeGreaterThan(50);
    const pattern = new RegExp(systemNames.join('|'), 'i');
    expect([...definedNameMap].filter(([name]) => pattern.test(name))).toEqual(
      []
    );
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

  it(`draws every box-shadow inset or none, so no halo exists (${shadows.length} shadows in ${styleFiles.length} files)`, () => {
    expect(styleFiles.length).toBeGreaterThan(0);
    expect(
      shadows.filter(({ shadow }) => !/^(?:none$|inset\b)/.test(shadow))
    ).toEqual([]);
  });

  it(`keeps state guards in the style blocks (${componentFiles.length} component files)`, () => {
    expect(componentFiles.length).toBeGreaterThan(0);
    expect(filesMatching(/data-force|:not\(:disabled/, componentFiles)).toEqual(
      []
    );
  });

  it('flags a pseudo-class state variant and ignores structural variants', () => {
    expect(
      [
        "'nx:focus-visible:[outline:none]'",
        "'nx:md:hover:bg-x'",
        "'nx:[&:active]:opacity-0'",
        "'nx:last:[border:0]'",
        "'nx:group-data-[loading]/button:opacity-0'",
        "'nx:[[data-slot=x]>&]:[grid-row:2]'",
      ].map((sample) => STATE_VARIANT.test(sample))
    ).toEqual([true, true, true, false, false, false]);
  });

  it(`writes each state in a style block, not in component classes (${componentSources.length} component source files)`, () => {
    expect(componentSources.length).toBeGreaterThan(0);
    expect(filesMatching(STATE_VARIANT, componentSources)).toEqual([]);
  });
});

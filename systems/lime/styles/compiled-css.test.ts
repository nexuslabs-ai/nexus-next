// @vitest-environment node
import { compile } from '@tailwindcss/node';
import { readdirSync, readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vitest';

// Lime sits inside apps it does not own, so its compiled CSS may only style
// nx: classes and set --nx-* variables on its scope hooks. Tailwind's own
// internals are allowed by name.

const stylesDir = dirname(fileURLToPath(import.meta.url));
const CANDIDATE_SOURCES = ['components', 'scope', 'lab'].map((folder) =>
  join(stylesDir, '..', folder)
);
const limeRoot = realpathSync(join(stylesDir, '..'));
const tailwindRoot = dirname(
  realpathSync(
    createRequire(import.meta.url).resolve('tailwindcss/package.json')
  )
);
const NX_CLASS = /^\.nx\\:/;
const HOOK = String.raw`(?:\[data-nx-(?:scope|portal)\]|\.dark|\[data-(?:reduce-motion|pointer-cursors|font-smoothing)='(?:true|false)'\])`;
const SCOPE_HOOKS = new RegExp(`^${HOOK}+(?: ${HOOK}+)*$`);
// A preference rule reaches elements inside a scope, and only through a
// preference variable, so it changes nothing until the user turns it on.
const PREFERENCE_RULE = /^:where\(\[data-nx-scope\][,)]/;
const PREFERENCE_DECLARATION =
  /^[a-z-]+: var\( ?--nx-preference-[a-z-]+, revert-layer ?\)(?: !important)?$/;
// Tailwind's theme variables, and its registered-property fallbacks.
const TAILWIND_THEME = /^:(?:root|host)$/;
const TAILWIND_PROPERTIES_RULE = '*, ::before, ::after, ::backdrop';
const TAILWIND_KEYFRAMES = new Set(['spin', 'ping', 'pulse', 'bounce']);

interface Rule {
  selector: string;
  declarations: string[];
}

let css = '';
let rules: Rule[] = [];
let reached: string[] = [];

function isInside(path: string, folder: string): boolean {
  const from = relative(folder, path);
  return !from.startsWith('..') && !from.startsWith('/');
}

function isOwned(path: string): boolean {
  return isInside(path, limeRoot) || isInside(path, tailwindRoot);
}

function limeCandidates(): string[] {
  const candidates = new Set<string>();
  for (const root of CANDIDATE_SOURCES) {
    for (const file of readdirSync(root, {
      recursive: true,
      encoding: 'utf8',
    })) {
      if (!/\.tsx?$/.test(file)) continue;
      const source = readFileSync(join(root, file), 'utf8');
      for (const [candidate] of source.matchAll(/nx:[^\s'"`{}]+/g)) {
        candidates.add(candidate);
      }
    }
  }
  return [...candidates];
}

// Splits a selector list on commas that are neither escaped (`\,` inside a
// class name) nor inside brackets.
function selectorsIn(list: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (let index = 0; index < list.length; index += 1) {
    const char = list[index];
    if (char === '\\') {
      current += char + (list[index + 1] ?? '');
      index += 1;
      continue;
    }
    if (char === '(' || char === '[') depth += 1;
    if (char === ')' || char === ']') depth -= 1;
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

function declarationsIn(text: string): string[] {
  return text
    .split(';')
    .map((declaration) => declaration.trim())
    .filter(Boolean);
}

// Every selector rule with its own declarations. At-rules such as @font-face
// are skipped, and so are the frames inside @keyframes and the rules nested
// in an nx: class, which belong to that keyframe or utility.
function rulesOf(stylesheet: string): Rule[] {
  const found: Rule[] = [];
  const stack: Rule[] = [];
  let text = '';
  for (const char of stylesheet.replace(/\/\*[\s\S]*?\*\//g, '')) {
    if (char === '{') {
      const split = text.lastIndexOf(';') + 1;
      stack[stack.length - 1]?.declarations.push(
        ...declarationsIn(text.slice(0, split))
      );
      stack.push({ selector: text.slice(split).trim(), declarations: [] });
      text = '';
    } else if (char === '}') {
      const rule = stack.pop();
      if (rule) {
        rule.declarations.push(...declarationsIn(text));
        const nested = stack.some(
          ({ selector }) =>
            selector.startsWith('@keyframes') || NX_CLASS.test(selector)
        );
        if (!rule.selector.startsWith('@') && !nested) found.push(rule);
      }
      text = '';
    } else {
      text += char;
    }
  }
  return found;
}

function isPreferenceRule(selector: string): boolean {
  return selectorsIn(selector).every((part) => PREFERENCE_RULE.test(part));
}

beforeAll(async () => {
  const entry = readFileSync(join(stylesDir, 'index.css'), 'utf8');
  const dependencies: string[] = [];
  const compiler = await compile(entry, {
    base: stylesDir,
    onDependency: (path) => dependencies.push(realpathSync(path)),
  });
  reached = [
    ...dependencies,
    ...compiler.sources.map(({ base, pattern }) => resolve(base, pattern)),
  ];
  css = compiler.build(limeCandidates());
  rules = rulesOf(css);
}, 60_000);

describe('compiled Lime CSS', () => {
  it('imports and scans only Lime and Tailwind files', () => {
    expect(reached.length).toBeGreaterThan(0);
    expect(reached.filter((path) => !isOwned(path))).toEqual([]);
  });

  it('selects only nx: classes, scope hooks and Tailwind internals', () => {
    expect(rules.length).toBeGreaterThan(0);
    for (const { selector } of rules) {
      if (selector === TAILWIND_PROPERTIES_RULE) continue;
      if (isPreferenceRule(selector)) continue;
      for (const part of selectorsIn(selector)) {
        if (NX_CLASS.test(part) || TAILWIND_THEME.test(part)) continue;
        expect(part, selector).toMatch(SCOPE_HOOKS);
      }
    }
  });

  it('sets only --nx-* variables outside nx: classes', () => {
    for (const { selector, declarations } of rules) {
      if (NX_CLASS.test(selector)) continue;
      for (const declaration of declarations) {
        if (isPreferenceRule(selector)) {
          expect(declaration, selector).toMatch(PREFERENCE_DECLARATION);
          continue;
        }
        const allowed =
          selector === TAILWIND_PROPERTIES_RULE ? /^--tw-/ : /^--nx-/;
        expect(declaration, selector).toMatch(allowed);
      }
    }
  });

  it('prefixes every Lime keyframe with nx-', () => {
    const names = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(
      ([, name]) => name ?? ''
    );
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      if (TAILWIND_KEYFRAMES.has(name)) continue;
      expect(name).toMatch(/^nx-/);
    }
  });

  it('registers only Tailwind --tw-* properties', () => {
    for (const [, name] of css.matchAll(/@property\s+([\w-]+)/g)) {
      expect(name).toMatch(/^--tw-/);
    }
  });
});

// @vitest-environment node
import { compile } from '@tailwindcss/node';
import { existsSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vitest';

// The system sits inside apps it does not own, so its compiled CSS may only
// style nx: classes and set --nx-* variables on its scope hooks. Tailwind's own
// internals are allowed by name.

const stylesDir = dirname(fileURLToPath(import.meta.url));
const CANDIDATE_SOURCES = ['components', 'scope', 'lab'].map((folder) =>
  join(stylesDir, '..', folder)
);
const systemRoot = realpathSync(join(stylesDir, '..'));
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
// Group and peer markers emit no rule of their own. A variant on another class
// selects them.
const MARKER = /^nx:(?:group|peer)(?:\/[\w-]+)?$/;

interface Rule {
  selector: string;
  declarations: string[];
}

const usedClasses = sourceClasses();
let css = '';
let rules: Rule[] = [];
let reached: string[] = [];

function isInside(path: string, folder: string): boolean {
  const from = relative(folder, path);
  return !from.startsWith('..') && !from.startsWith('/');
}

function isOwned(path: string): boolean {
  return isInside(path, systemRoot) || isInside(path, tailwindRoot);
}

// Every nx: class the system's source uses, plus every style-block utility,
// so the blocks are checked before a component applies them.
function sourceClasses(): string[] {
  const found = new Set<string>();
  for (const root of CANDIDATE_SOURCES.filter((folder) => existsSync(folder))) {
    for (const file of readdirSync(root, {
      recursive: true,
      encoding: 'utf8',
    })) {
      if (!/\.tsx?$/.test(file)) continue;
      const source = readFileSync(join(root, file), 'utf8');
      for (const [candidate] of source.matchAll(/nx:[^\s'"`{}]+/g)) {
        found.add(candidate);
      }
    }
  }
  for (const file of readdirSync(stylesDir)) {
    if (!file.endsWith('.css')) continue;
    const source = readFileSync(join(stylesDir, file), 'utf8');
    for (const [, name] of source.matchAll(/@utility\s+([\w-]+)/g)) {
      found.add(`nx:${name}`);
    }
  }
  return [...found];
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
// and @property are skipped, and so are the frames inside @keyframes and the
// rules nested in an nx: class, which belong to that keyframe or utility.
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

// Every class the compiled CSS selects, unescaped: `.nx\:hover\:x:hover`
// gives `nx:hover:x`.
function compiledClasses(stylesheet: string): Set<string> {
  const names = new Set<string>();
  for (const [, escaped] of stylesheet.matchAll(/\.((?:\\.|[\w-])+)/g)) {
    names.add((escaped as string).replace(/\\(.)/g, '$1'));
  }
  return names;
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
  css = compiler.build(usedClasses);
  rules = rulesOf(css);
}, 60_000);

describe('compiled CSS', () => {
  it('imports and scans only its own and Tailwind files', () => {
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
    // Tailwind's properties rule gives every registered property a fallback.
    const registered = new Set(
      [...css.matchAll(/@property\s+(--nx-[\w-]+)/g)].map(([, name]) => name)
    );
    for (const { selector, declarations } of rules) {
      if (NX_CLASS.test(selector)) continue;
      for (const declaration of declarations) {
        if (isPreferenceRule(selector)) {
          expect(declaration, selector).toMatch(PREFERENCE_DECLARATION);
          continue;
        }
        if (selector === TAILWIND_PROPERTIES_RULE) {
          const name = declaration.slice(0, declaration.indexOf(':'));
          expect(
            name.startsWith('--tw-') || registered.has(name),
            `${selector}: ${declaration}`
          ).toBe(true);
          continue;
        }
        expect(declaration, selector).toMatch(/^--nx-/);
      }
    }
  });

  it('prefixes every keyframe with nx-', () => {
    const names = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(
      ([, name]) => name ?? ''
    );
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      if (TAILWIND_KEYFRAMES.has(name)) continue;
      expect(name).toMatch(/^nx-/);
    }
  });

  it('registers only Tailwind --tw-* and nxds --nx-* properties', () => {
    for (const [, name] of css.matchAll(/@property\s+([\w-]+)/g)) {
      expect(name).toMatch(/^--(?:tw|nx)-/);
    }
  });

  it(`every nx: class in components, scope and lab compiles to a rule (${usedClasses.length} classes)`, () => {
    expect(usedClasses.length).toBeGreaterThan(0);
    const compiled = compiledClasses(css);
    expect(
      usedClasses.filter((name) => !MARKER.test(name) && !compiled.has(name))
    ).toEqual([]);
  });
});

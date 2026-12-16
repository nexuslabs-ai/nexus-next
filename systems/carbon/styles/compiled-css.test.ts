// @vitest-environment node
import { compile, optimize } from '@tailwindcss/node';
import { existsSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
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

const sourceFiles = sourceFilesIn(CANDIDATE_SOURCES);
const sourceClasses = classesIn(sourceFiles);
const utilityClasses = [...utilityNames()].map((name) => `nx:${name}`);
const usedClasses = [...new Set([...sourceClasses, ...utilityClasses])];
const zeroSpecificityDefaults = whereDefaults();
let compiler: Awaited<ReturnType<typeof compile>>;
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

// The .ts and .tsx files under the folders that exist.
function sourceFilesIn(folders: string[]): string[] {
  return folders
    .filter((folder) => existsSync(folder))
    .flatMap((folder) =>
      readdirSync(folder, { recursive: true, encoding: 'utf8' })
        .filter((file) => /\.tsx?$/.test(file))
        .map((file) => join(folder, file))
    );
}

// The text of every string and template literal in a file, escapes resolved.
// Comments and JSX text are not literals, so their prose is never read.
function stringLiterals(file: string): string[] {
  const source = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    false,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  );
  const texts: string[] = [];
  const visit = (node: ts.Node): void => {
    if (ts.isStringLiteralLike(node) || ts.isTemplateLiteralToken(node)) {
      texts.push(node.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return texts;
}

// Every nx: class token in the files' string literals. A token keeps its
// quotes and brackets whole, and loses only trailing sentence punctuation.
function classesIn(files: string[]): string[] {
  const found = new Set<string>();
  for (const file of files) {
    for (const text of stringLiterals(file)) {
      for (const token of text.split(/\s+/)) {
        if (token.startsWith('nx:')) found.add(token.replace(/[.,;:]+$/, ''));
      }
    }
  }
  return [...found];
}

function styleBlocks(): string[] {
  return readdirSync(stylesDir)
    .filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(join(stylesDir, file), 'utf8'));
}

function utilityNames(): Set<string> {
  const names = new Set<string>();
  for (const source of styleBlocks()) {
    for (const [, name] of source.matchAll(/@utility\s+([\w-]+)/g)) {
      names.add(name as string);
    }
  }
  return names;
}

// Each declaration a utility makes in the `:where(&)` block that opens it.
function whereDefaults(): { utility: string; property: string }[] {
  const defaults: { utility: string; property: string }[] = [];
  for (const source of styleBlocks()) {
    for (const [, utility, body] of source.matchAll(
      /@utility\s+([\w-]+)\s*\{\s*:where\(&\)\s*\{([^}]*)\}/g
    )) {
      for (const declaration of declarationsIn(body as string)) {
        defaults.push({
          utility: utility as string,
          property: declaration.slice(0, declaration.indexOf(':')).trim(),
        });
      }
    }
  }
  return defaults;
}

// Roughly how many classes, attributes and pseudo-classes a selector counts.
// `:where()` counts nothing. Exact for a default and a variant class.
function classSpecificity(selector: string): number {
  const bare = selector.replace(
    /:where\((?:\\.|[^()\\]|\((?:\\.|[^()\\])*\))*\)/g,
    ''
  );
  const classes = bare.match(/\.(?:\\.|[\w-])+/g) ?? [];
  const rest = bare.replace(/\.(?:\\.|[\w-])+/g, '');
  const attributes = rest.match(/\[[^\]]*\]/g) ?? [];
  const pseudoClasses =
    rest.replace(/\[[^\]]*\]/g, '').match(/(?<!:):[\w-]+/g) ?? [];
  return classes.length + attributes.length + pseudoClasses.length;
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
  compiler = await compile(entry, {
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

  it(`every nx: class in components, scope and lab compiles to a rule (${sourceClasses.length} from ${sourceFiles.length} source files + ${utilityClasses.length} utilities)`, () => {
    expect(utilityClasses.length).toBeGreaterThan(0);
    expect(
      sourceFiles.length === 0 || sourceClasses.length > 0,
      'source files exist but hold no nx: class'
    ).toBe(true);
    const compiled = compiledClasses(css);
    expect(
      usedClasses.filter((name) => !MARKER.test(name) && !compiled.has(name))
    ).toEqual([]);
  });

  it(`puts each default under :where(), so a variant class beats it in any order (${zeroSpecificityDefaults.length} defaults)`, () => {
    expect(zeroSpecificityDefaults.length).toBeGreaterThan(0);
    // The link Button's `nx:underline` must beat the cleared underline.
    expect(zeroSpecificityDefaults).toContainEqual({
      utility: 'button-base',
      property: 'text-decoration-line',
    });
    const overrides = zeroSpecificityDefaults.map(
      ({ property }) => `nx:[${property}:inherit]`
    );
    const flat = rulesOf(optimize(compiler.build(overrides)).code);
    const setters = (property: string) =>
      flat.filter(({ declarations }) =>
        declarations.some((declaration) =>
          declaration.startsWith(`${property}:`)
        )
      );
    // A custom property on a utility's own class would tie with a variant.
    expect(
      flat.flatMap(({ selector, declarations }) =>
        selectorsIn(selector).some((part) =>
          utilityClasses.includes(part.replace(/\\(.)/g, '$1').slice(1))
        )
          ? declarations
              .filter((declaration) => declaration.startsWith('--'))
              .map((declaration) => `${selector} ${declaration}`)
          : []
      )
    ).toEqual([]);
    for (const { utility, property } of zeroSpecificityDefaults) {
      const label = `${utility} ${property}`;
      const ownClass = new RegExp(`\\.nx:${utility}(?![\\w-])`);
      const own = setters(property).flatMap(({ selector }) =>
        selectorsIn(selector).filter((part) =>
          ownClass.test(part.replace(/\\(.)/g, '$1'))
        )
      );
      const variant = setters(property).flatMap(({ selector }) =>
        selectorsIn(selector).filter(
          (part) => part.replace(/\\(.)/g, '$1') === `.nx:[${property}:inherit]`
        )
      );
      expect(own, label).toContain(`:where(.nx\\:${utility})`);
      expect(variant, label).toHaveLength(1);
      expect(classSpecificity(variant[0] ?? ''), label).toBeGreaterThan(
        classSpecificity(`:where(.nx\\:${utility})`)
      );
      // No rule of the utility sets the property at a variant's specificity.
      expect(
        own.filter((part) => classSpecificity(part) === 1),
        label
      ).toEqual([]);
    }
  });
});

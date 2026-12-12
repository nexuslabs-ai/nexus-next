import { compile } from '@tailwindcss/node';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import postcss from 'postcss';
import { describe, expect, it } from 'vitest';

import { bareLook } from './bare';

const read = (path: string) =>
  readFileSync(resolve(process.cwd(), path), 'utf8');
const foundationCss = read('packages/tailwind/looks/sodium.css');
const appendix =
  read('systems/sodium/spec/SODIUM.md')
    .split('## Appendix A —')[1]
    ?.split('## Appendix B —')[0] ?? '';
const rows = [
  ...appendix.matchAll(/^\| `(--[^`]+)` \| `([^`]+)` \| `([^`]+)` \|$/gm),
];
const sodiumFoundations: Record<'light' | 'dark', Record<string, string>> = {
  light: Object.fromEntries(rows.map((row) => [row[1] ?? '', row[2] ?? ''])),
  dark: Object.fromEntries(rows.map((row) => [row[1] ?? '', row[3] ?? ''])),
};
const scopeVariables = (selector: string) => {
  const vars = new Map<string, string>();
  postcss.parse(foundationCss).walkRules(selector, (rule) => {
    rule.walkDecls((decl) => {
      vars.set(decl.prop, decl.value);
    });
  });
  return vars;
};
const namespace = (value: string) =>
  value.replace(/--([\w-]+)/g, '--nx-sodium-$1');
const references = (value: string) =>
  [...value.matchAll(/var\((--nx-[\w-]+)/g)].map((match) => match[1] ?? '');

describe('authored foundation and implemented recipe coverage', () => {
  it('emits every specification value inside each mode scope, without root selectors or fallback values', () => {
    expect(rows).toHaveLength(164);
    expect(foundationCss).not.toMatch(
      /:root|:host|data-density|data-radius|data-shadow|data-borderwidth|data-slot/
    );
    for (const mode of ['light', 'dark'] as const) {
      const vars = scopeVariables(
        `[data-look="sodium"]${mode === 'dark' ? '.dark' : ''}`
      );
      for (const [key, value] of Object.entries(sodiumFoundations[mode])) {
        expect(vars.get(namespace(key)), `${mode} ${key}`).toBe(
          namespace(value)
        );
      }
    }
  });
  it('compiles actual static samples for all four families and resolves every emitted nx variable locally', async () => {
    // Scan authored sources, including future component recipes, rather than a
    // hand-maintained list of token reads. Never scan the inherited components.
    const roots = [
      'packages/react/src/looks',
      ...['button', 'input', 'input-group', 'card', 'dialog'].map(
        (name) => `packages/react/src/components/${name}`
      ),
    ];
    const candidates = [
      ...new Set(
        roots.flatMap((root) =>
          readdirSync(resolve(process.cwd(), root), {
            recursive: true,
            encoding: 'utf8',
          })
            .filter(
              (file) => /\.tsx?$/.test(file) && !/\.(test|stories)\./.test(file)
            )
            .filter(
              (file) =>
                root.endsWith('/looks') ||
                file.includes('recipe') ||
                file.startsWith('looks/')
            )
            .flatMap((file) =>
              [...read(`${root}/${file}`).matchAll(/nx:[^\s'"`{}]+/g)].map(
                (match) => match[0]
              )
            )
        )
      ),
    ];
    const compiler = await compile(
      "@import './nxds.css'; @import '../react/src/components/button/looks/sodium.css'; @import '../react/src/components/dialog/looks/sodium.css';",
      {
        base: resolve(process.cwd(), 'packages/tailwind'),
        onDependency() {},
      }
    );
    const emitted = postcss.parse(compiler.build(candidates));
    const reads = new Set<string>();
    const locals = new Map<string, Set<string>>();
    const found = new Set<string>();
    emitted.walkRules((rule) => {
      const candidate = rule.selector.slice(1).replace(/\\(.)/g, '$1');
      if (!candidates.includes(candidate)) return;
      found.add(candidate);
      rule.walkDecls((decl) => {
        references(decl.value).forEach((ref) => reads.add(ref));
        if (decl.prop.startsWith('--nx-field-')) {
          const values = locals.get(decl.prop) ?? new Set<string>();
          values.add(decl.value);
          locals.set(decl.prop, values);
        }
      });
    });
    // Group markers carry selector state; they intentionally emit no declaration.
    expect([...found].sort()).toEqual(
      candidates
        .filter(
          (candidate) =>
            !['nx:group/button', 'nx:group/field'].includes(candidate)
        )
        .sort()
    );
    expect(reads.size).toBeGreaterThan(40);
    for (const mode of ['light', 'dark'] as const) {
      const vars = scopeVariables(
        `[data-look="sodium"]${mode === 'dark' ? '.dark' : ''}`
      );
      // LookScope always supplies these sanitized preference scales on both hosts.
      vars.set('--nx-ui-scale', '1');
      vars.set('--nx-code-scale', '1');
      vars.set('--nx-preference-animation-play-state', 'running');
      // The component-owned interpolation property has an explicit initial value.
      emitted.walkAtRules('property', (rule) => {
        rule.walkDecls('initial-value', (decl) => {
          vars.set(rule.params, decl.value);
        });
      });
      function check(ref: string, chain: string[] = []) {
        expect(chain, `cycle at ${ref}`).not.toContain(ref);
        const localValues = locals.get(ref);
        if (localValues) {
          for (const local of localValues) {
            for (const dependency of references(local))
              check(dependency, [...chain, ref]);
          }
          return;
        }
        const value = vars.get(ref);
        expect(
          value,
          `${mode}: missing ${[...chain, ref].join(' -> ')}`
        ).toBeDefined();
        for (const dependency of references(value ?? ''))
          check(dependency, [...chain, ref]);
      }
      reads.forEach((ref) => check(ref));
    }
  });
  it('keeps bare visuals empty with every supported key represented', () => {
    expect(Object.keys(bareLook.button.sizes)).toHaveLength(6);
    expect(Object.keys(bareLook.button.variants)).toHaveLength(8);
    for (const recipe of Object.values(bareLook)) {
      for (const group of Object.values(recipe)) {
        for (const visual of Object.values(group)) expect(visual).toBe('');
      }
    }
  });
});

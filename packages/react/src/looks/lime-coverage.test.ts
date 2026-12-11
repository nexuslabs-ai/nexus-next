import { compile } from '@tailwindcss/node';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import postcss from 'postcss';
import { describe, expect, it } from 'vitest';

import { activeLook } from './active-look';

const read = (path: string) =>
  readFileSync(resolve(process.cwd(), path), 'utf8');
const refs = (value: string) =>
  [...value.matchAll(/var\((--nx-[\w-]+)/g)].map((match) => match[1] ?? '');
const flatten = (value: unknown): string[] =>
  typeof value === 'string'
    ? [value]
    : Object.values(value as Record<string, unknown>).flatMap(flatten);

describe('Lime emitted recipe coverage', () => {
  it('selects complete Lime recipes and resolves all emitted variable dependencies in both modes', async () => {
    expect(activeLook.id).toBe('lime');
    const candidates = [
      ...new Set(
        flatten(activeLook)
          .flatMap((text) => text.split(/\s+/))
          .filter((text) => text.startsWith('nx:'))
      ),
    ];
    const compiler = await compile(
      "@import './nxds.css'; @import '../react/src/components/button/looks/lime.css'; @import '../react/src/components/input/looks/lime.css'; @import '../react/src/components/dialog/looks/lime.css';",
      { base: resolve(process.cwd(), 'packages/tailwind'), onDependency() {} }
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
        refs(decl.value).forEach((ref) => reads.add(ref));
        if (decl.prop.startsWith('--nx-lime-')) {
          const values = locals.get(decl.prop) ?? new Set<string>();
          values.add(decl.value);
          locals.set(decl.prop, values);
        }
      });
    });
    expect([...found].sort()).toEqual(
      candidates.filter((candidate) => candidate !== 'nx:group/button').sort()
    );
    expect(reads.size).toBeGreaterThan(40);
    const css = read('packages/tailwind/looks/lime.css');
    expect(css).not.toMatch(/:root|:host|data-density|data-slot/);
    for (const mode of ['light', 'dark']) {
      const vars = new Map<string, string>();
      postcss
        .parse(css)
        .walkRules(
          `[data-look="lime"]${mode === 'dark' ? '.dark' : ''}`,
          (rule) =>
            rule.walkDecls((decl) => {
              vars.set(decl.prop, decl.value);
            })
        );
      vars.set('--nx-ui-scale', '1');
      vars.set('--nx-code-scale', '1');
      vars.set('--nx-preference-animation-play-state', 'running');
      function check(ref: string, chain: string[] = []) {
        expect(chain, `cycle: ${ref}`).not.toContain(ref);
        const values = locals.get(ref) ?? new Set([vars.get(ref)]);
        for (const value of values) {
          expect(
            value,
            `${mode}: missing ${[...chain, ref].join(' → ')}`
          ).toBeDefined();
          for (const dependency of refs(value ?? ''))
            check(dependency, [...chain, ref]);
        }
      }
      reads.forEach((ref) => check(ref));
    }
  });
});

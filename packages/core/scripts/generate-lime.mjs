import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { limeSemanticBindings } from '../src/looks/lime/bindings.ts';

const root = new URL('../../../', import.meta.url);
const spec = readFileSync(new URL('systems/lime/spec/LIME.md', root), 'utf8');
const rows = [
  ...spec
    .split('## Appendix A')[1]
    .matchAll(/^\| `(--[^`]+)` \| `([^`]+)` \| `([^`]+)` \|$/gm),
];
if (rows.length < 100) throw new Error('Incomplete Lime appendix');
const namespace = (value) => value.replace(/--([\w-]+)/g, '--nx-lime-$1');
const values = Object.fromEntries(
  ['light', 'dark'].map((mode, index) => [
    mode,
    Object.fromEntries(rows.map((row) => [row[1], row[index + 2]])),
  ])
);
const css = ['/* Generated from LIME.md Appendix A; pnpm lime:generate. */'];
for (const mode of ['light', 'dark']) {
  const vars = Object.fromEntries(
    Object.entries(values[mode]).map(([k, v]) => [namespace(k), namespace(v)])
  );
  for (const [target, source] of Object.entries(limeSemanticBindings))
    vars[target] = `var(${namespace(source)})`;
  vars['--nx-lime-font-body'] =
    '400 calc(var(--nx-lime-text-sm) * var(--nx-ui-scale))/var(--nx-lime-leading-normal) var(--nx-lime-font-sans)';
  css.push(
    `[data-look="lime"]${mode === 'dark' ? '.dark' : ''} {\n${Object.entries(
      vars
    )
      .map(([k, v]) => `  ${k}: ${v};`)
      .join('\n')}\n}`
  );
}
// Identity values remain exact above. Explicit preferences are a separate override.
css.push(
  '[data-look="lime"][data-reduce-motion="true"] { --nx-lime-scale-press: 1; --nx-lime-scale-enter: 1; }'
);
const files = {
  'packages/tailwind/looks/lime.css': css.join('\n\n') + '\n',
  'packages/core/src/looks/lime/foundations.ts': `// Generated exact source values.\nexport const limeFoundations = ${JSON.stringify(values, null, 2)} as const;\n`,
};
// Acknowledgement is deliberately separate from producing buildable foundations.
if (process.argv.includes('--acknowledge'))
  files['packages/core/src/looks/lime/spec-hash.ts'] =
    `// Reviewed evidence is in docs/phase-6; this hash detects drift only.\nexport const limeSpecHash = '${createHash('sha256').update(spec).digest('hex')}';\n`;
for (const [path, content] of Object.entries(files)) {
  const url = new URL(path, root);
  if (process.argv.includes('--check')) {
    if (readFileSync(url, 'utf8') !== content)
      throw new Error(`Stale: ${path}`);
  } else writeFileSync(url, content);
}
console.log(`Lime: ${rows.length} exact source values in both modes`);

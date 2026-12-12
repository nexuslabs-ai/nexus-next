import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import {
  sodiumSemanticBindings,
  sodiumTypeRoles,
} from '../src/looks/sodium/bindings.ts';

const root = new URL('../../../', import.meta.url);
const spec = readFileSync(
  new URL('systems/sodium/spec/SODIUM.md', root),
  'utf8'
);
const appendix = spec.split('## Appendix A —')[1].split('## Appendix B —')[0];
const rows = [
  ...appendix.matchAll(/^\| `(--[^`]+)` \| `([^`]+)` \| `([^`]+)` \|$/gm),
];
if (rows.length !== 164)
  throw new Error(`Expected 164 source values, found ${rows.length}`);
const values = Object.fromEntries(
  ['light', 'dark'].map((mode, index) => [
    mode,
    Object.fromEntries(rows.map((row) => [row[1], row[index + 2]])),
  ])
);
const namespace = (value) => value.replace(/--([\w-]+)/g, '--nx-sodium-$1');
const declarations = (mode) => {
  const raw = values[mode];
  const result = Object.fromEntries(
    Object.entries(raw).map(([key, value]) => [
      namespace(key),
      namespace(value),
    ])
  );
  for (const [target, source] of Object.entries(sodiumSemanticBindings))
    result[target] = `var(${namespace(source)})`;
  for (const [role, { source, tracking, casing, scale }] of Object.entries(
    sodiumTypeRoles
  )) {
    const match = raw[source].match(
      /^(\d+) (\d+)px\/([\d.]+)(px)? var\((--[^)]+)\)$/
    );
    if (!match) throw new Error(`Invalid type role ${source}`);
    const [, weight, size, height, unit, family] = match;
    const line = unit ? `calc(${height}px * var(--nx-${scale}-scale))` : height;
    result[`--nx-sodium-font-${role}`] =
      `${weight} calc(${size}px * var(--nx-${scale}-scale))/${line} var(${namespace(family)})`;
    result[`--nx-sodium-tracking-${role}-role`] = `var(${namespace(tracking)})`;
    result[`--nx-sodium-case-${role}`] = casing;
  }
  for (const [size, token] of Object.entries({
    sm: '--control-sm',
    default: '--control',
    lg: '--control-lg',
  })) {
    result[`--nx-sodium-height-${size}`] =
      `max(var(${namespace(token)}), calc(1lh + var(--nx-sodium-space-2)))`;
  }
  return result;
};
const block = (selector, vars) =>
  `${selector} {\n${Object.entries(vars)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n')}\n}`;
const css = `/* Generated from SODIUM.md Appendix A. Run pnpm sodium:generate. */\n${block('[data-look="sodium"]', declarations('light'))}\n\n${block('[data-look="sodium"].dark', declarations('dark'))}\n`;
const files = {
  'packages/core/src/looks/sodium/foundations.ts': `// Generated from SODIUM.md Appendix A; preserves exact source names and aliases.\nexport const sodiumFoundations = ${JSON.stringify(values, null, 2)} as const;\n`,
  'packages/core/src/looks/sodium/spec-hash.ts': `// Acknowledges the reviewed specification, not proof of complete recipe coverage.\nexport const sodiumSpecHash = '${createHash('sha256').update(spec).digest('hex')}';\n`,
  'packages/tailwind/looks/sodium.css': css,
};
for (const [path, contents] of Object.entries(files)) {
  const url = new URL(path, root);
  if (process.argv.includes('--check')) {
    if (readFileSync(url, 'utf8') !== contents)
      throw new Error(`Stale generated file: ${path}`);
  } else writeFileSync(url, contents);
}
console.log(
  `Sodium: ${rows.length} exact tokens in both modes; ${Object.keys(sodiumSemanticBindings).length} semantic mappings. ${fileURLToPath(root)}`
);

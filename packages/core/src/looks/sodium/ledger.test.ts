import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { sodiumSemanticBindings } from './bindings';
import { sodiumFoundations } from './foundations';
import { sodiumSpecHash } from './spec-hash';

const read = (path: string) =>
  readFileSync(resolve(process.cwd(), path), 'utf8');
const spec = read('systems/sodium/spec/SODIUM.md');
const appendix =
  spec.split('## Appendix A —')[1]?.split('## Appendix B —')[0] ?? '';
const rows = [
  ...appendix.matchAll(/^\| `(--[^`]+)` \| `([^`]+)` \| `([^`]+)` \|$/gm),
];

describe('Sodium source ledger', () => {
  it('acknowledges the complete reviewed spec, including prose', () => {
    expect(createHash('sha256').update(spec).digest('hex')).toBe(
      sodiumSpecHash
    );
  });
  it('preserves all 164 exact values and aliases from Appendix A in both modes', () => {
    expect(rows).toHaveLength(164);
    for (const [mode, column] of [
      ['light', 2],
      ['dark', 3],
    ] as const) {
      const values: Record<string, string> = sodiumFoundations[mode];
      expect(Object.keys(values)).toHaveLength(rows.length);
      for (const row of rows)
        expect(values[row[1] ?? ''], `${mode} ${row[1]}`).toBe(row[column]);
    }
  });
  it('agrees with the pinned source evidence, including inherited dark values', () => {
    const evidence = JSON.parse(
      read('systems/sodium/spec/sources/foundations.json')
    );
    for (const mode of ['light', 'dark'] as const) {
      for (const [key, value] of Object.entries(sodiumFoundations[mode])) {
        expect(
          evidence[mode === 'dark' ? 'darkEffective' : 'light'][key],
          `${mode} ${key}`
        ).toBe(value);
      }
    }
  });
  it('maps field and panel to distinct authored roles', () => {
    expect(sodiumSemanticBindings['--nx-color-control-background']).toBe(
      '--field-bg'
    );
    expect(sodiumSemanticBindings['--nx-color-container']).toBe('--panel');
    for (const mode of ['light', 'dark'] as const) {
      expect(sodiumFoundations[mode]['--field-bg']).not.toBe(
        sodiumFoundations[mode]['--panel']
      );
    }
  });
});

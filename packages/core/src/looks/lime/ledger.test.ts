import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { limeFoundations } from './foundations';
import { limeSpecHash } from './spec-hash';

const read = (path: string) =>
  readFileSync(resolve(process.cwd(), path), 'utf8');
const source = JSON.parse(read('systems/lime/spec/sources/theme.json')) as {
  files: { path: string; content: string }[];
};
const tokens = source.files.find((file) =>
  file.path.endsWith('/tokens.css')
)?.content;
if (!tokens) throw new Error('Pinned Lime tokens missing');
const blocks = [
  ...tokens.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/[^{}]+\{([^{}]+)\}/g),
];
const declarations = (text: string) =>
  Object.fromEntries(
    [...text.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((match) => [
      match[1],
      match[2],
    ])
  );
const light = declarations(blocks[0]?.[1] ?? '');
const dark = { ...light, ...declarations(blocks[1]?.[1] ?? '') };

describe('Lime source ledger', () => {
  it('requires renewed review when the authored specification changes', () => {
    expect(
      createHash('sha256')
        .update(read('systems/lime/spec/LIME.md'))
        .digest('hex')
    ).toBe(limeSpecHash);
  });
  it('preserves every pinned light and effective dark declaration', () => {
    expect(Object.keys(light).length).toBeGreaterThan(100);
    for (const mode of ['light', 'dark'] as const) {
      const expected = mode === 'light' ? light : dark;
      for (const [name, value] of Object.entries(expected)) {
        expect(
          (limeFoundations[mode] as Record<string, string>)[name],
          `${mode}: ${name}`
        ).toBe(value);
      }
    }
  });
  it('retains the source bytes recorded in its manifest', () => {
    const manifest = JSON.parse(
      read('systems/lime/spec/sources/manifest.json')
    ) as {
      sources: { snapshot: string; sha256: string }[];
    };
    for (const source of manifest.sources) {
      expect(
        createHash('sha256')
          .update(
            readFileSync(
              resolve(
                process.cwd(),
                'systems/lime/spec/sources',
                source.snapshot
              )
            )
          )
          .digest('hex'),
        source.snapshot
      ).toBe(source.sha256);
    }
  });
});

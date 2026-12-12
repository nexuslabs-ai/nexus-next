// @vitest-environment node
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/** sha256 of the reviewed `spec/SODIUM.md`. A spec change needs a new review first. */
const SPEC_SHA256 =
  '2824b741ee8ee39f48a067a499e23687968a0969bd76f0cecd98a0b438c23e2e';

type Manifest = {
  sources: { snapshot: string; sha256: string }[];
};

const sourcesUrl = new URL('./spec/sources/', import.meta.url);
const manifest = JSON.parse(
  readFileSync(new URL('manifest.json', sourcesUrl), 'utf8')
) as Manifest;

const hashOf = (url: URL) =>
  createHash('sha256').update(readFileSync(url)).digest('hex');

describe('pinned spec', () => {
  it('SODIUM.md keeps its reviewed bytes', () => {
    expect(hashOf(new URL('./spec/SODIUM.md', import.meta.url))).toBe(
      SPEC_SHA256
    );
  });

  it.each(manifest.sources.map(({ snapshot, sha256 }) => [snapshot, sha256]))(
    '%s keeps the bytes its manifest records',
    (path, hash) => {
      expect(hashOf(new URL(path, sourcesUrl))).toBe(hash);
    }
  );
});

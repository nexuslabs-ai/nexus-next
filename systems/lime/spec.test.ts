// @vitest-environment node
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/** sha256 of the reviewed `spec/LIME.md`. A spec change needs a new review first. */
const LIME_SPEC_SHA256 =
  '33beaa3f581ab6b7a2b5ff5560f86a791c09a881133abc3e70734607f76e8655';

type Manifest = {
  sources: { snapshot: string; sha256: string }[];
  extractedFiles: { path: string; sha256: string }[];
  fontManifest: string;
};

const sourcesUrl = new URL('./spec/sources/', import.meta.url);
const manifest = JSON.parse(
  readFileSync(new URL('manifest.json', sourcesUrl), 'utf8')
) as Manifest;

const hashOf = (url: URL) =>
  createHash('sha256').update(readFileSync(url)).digest('hex');

describe('pinned spec', () => {
  it('LIME.md keeps its reviewed bytes', () => {
    expect(hashOf(new URL('./spec/LIME.md', import.meta.url))).toBe(
      LIME_SPEC_SHA256
    );
  });

  it.each([
    ...manifest.sources.map(({ snapshot, sha256 }) => [snapshot, sha256]),
    ...manifest.extractedFiles.map(({ path, sha256 }) => [path, sha256]),
  ])('%s keeps the bytes its manifest records', (path, hash) => {
    expect(hashOf(new URL(path, sourcesUrl))).toBe(hash);
  });

  it('points at the font manifest', () => {
    expect(existsSync(new URL(manifest.fontManifest, sourcesUrl))).toBe(true);
  });
});

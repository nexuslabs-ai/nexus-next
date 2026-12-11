import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readlink, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { build } from 'esbuild';

const result = await build({ entryPoints: ['packages/react/src/patterns/pipeline-settings/pipeline-settings.tsx', 'packages/react/src/looks/index.ts', 'packages/react/src/components/button/button.tsx', 'packages/react/src/components/input/input.tsx', 'packages/react/src/components/input-group/input-group.tsx', 'packages/react/src/components/card/card.tsx', 'packages/react/src/components/dialog/dialog.tsx'], bundle: true, outdir: "/tmp/phase-6-import-audit", write: false, metafile: true, format: 'esm', external: ['react', 'react-dom', 'react/jsx-runtime'] });
const inputs = Object.keys(result.metafile.inputs);
assert.ok(inputs.some(path => path.includes('/preferences.')));
assert.ok(!inputs.some(path => /appearance-model|derive-theme|perceptual-ramp|core\/src\/index|core\/dist\/runtime\/index/.test(path)));
const baseline = JSON.parse(await readFile('docs/phase-0/original-baseline.json', 'utf8'));
const original = '/Users/temp/code/nexus';
const changed = [];
for (const [path, hash] of Object.entries(baseline.files)) {
  const actual = hash.startsWith('symlink:') ? `symlink:${await readlink(resolve(original, path))}` : createHash('sha256').update(await readFile(resolve(original, path))).digest('hex');
  if (actual !== hash) changed.push(path);
}
const git = args => execFileSync('git', ['--no-optional-locks', '-C', original, ...args], { encoding: 'utf8' }).trimEnd();
const logicalState = {
  head: git(['rev-parse', 'HEAD']) === baseline.head.trimEnd(),
  branch: git(['branch', '--show-current']) === baseline.branch.trimEnd(),
  status: git(['status', '--porcelain=v1', '--untracked-files=all']) === baseline.status.trimEnd(),
  refs: git(['show-ref']) === baseline.refs.trimEnd(),
};
const metadata = {};
for (const [path, hash] of Object.entries(baseline.git_files)) {
  if (path === 'index') continue;
  metadata[path] = createHash('sha256').update(await readFile(resolve(original, '.git', path))).digest('hex') === hash;
}
assert.deepEqual(changed, []);
assert.ok(Object.values(logicalState).every(Boolean));
assert.ok(Object.values(metadata).every(Boolean));
const report = { testedAt: new Date().toISOString(), authoredImportInputs: inputs, appearanceEngineExcluded: true, original: { checkedFiles: Object.keys(baseline.files).length, changed, logicalState, metadata, index: 'Binary index comparison intentionally omitted; Phase 0 recorded metadata drift. No original writes performed.' }, remotes: execFileSync('git', ['remote'], { encoding: 'utf8' }).trim() };
assert.equal(report.remotes, '');
await writeFile('docs/phase-6/dependency-and-original-audit.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ inputs: inputs.length, checkedOriginalFiles: report.original.checkedFiles, passed: true }));

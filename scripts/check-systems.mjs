import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

import {
  testFiles,
  storybookPort,
  systemPackage,
  systems,
} from './systems.mjs';

const root = path.join(import.meta.dirname, '..');
const requiredScripts = [
  'generate',
  'check',
  'lab',
  'lab:build',
  'layout',
  'test',
  'typecheck',
  'storybook',
  'build-storybook',
];
const problems = [];

const ports = new Map();
for (const name of systems) {
  const pkg = systemPackage(name);
  if (pkg.name !== `@nexus-next/${name}`) {
    problems.push(`systems/${name}: package name must be @nexus-next/${name}`);
  }
  for (const script of requiredScripts) {
    if (!pkg.scripts?.[script]) {
      problems.push(`systems/${name}: missing the "${script}" script`);
    }
  }
  for (const file of testFiles) {
    if (!existsSync(path.join(root, 'systems', name, file))) {
      problems.push(
        `systems/${name}: missing ${file}, so Vitest cannot run its stories`
      );
    }
  }
  try {
    const port = storybookPort(name);
    if (ports.has(port)) {
      problems.push(
        `systems/${name}: Storybook port ${port} is also used by systems/${ports.get(port)}`
      );
    }
    ports.set(port, name);
  } catch (error) {
    problems.push(error.message);
  }
}

// The engine is copied into every system. A fix must reach every copy.
function engineFiles(name) {
  const dir = path.join(root, 'systems', name, 'color', 'engine');
  if (!existsSync(dir)) {
    problems.push(`systems/${name}: missing color/engine/`);
    return [];
  }
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.endsWith('.test.ts'))
    .map((entry) => path.relative(dir, path.join(entry.parentPath, entry.name)))
    .sort();
}

const [reference, ...others] = systems;
const referenceFiles = engineFiles(reference);
if (referenceFiles.length === 0) {
  problems.push(`systems/${reference}/color/engine: no engine files found`);
}
for (const name of others) {
  const files = engineFiles(name);
  const missing = referenceFiles.filter((file) => !files.includes(file));
  const extra = files.filter((file) => !referenceFiles.includes(file));
  for (const file of missing) {
    problems.push(`systems/${name}/color/engine: missing ${file}`);
  }
  for (const file of extra) {
    problems.push(`systems/${name}/color/engine: extra ${file}`);
  }
  for (const file of referenceFiles.filter((f) => files.includes(f))) {
    const read = (system) =>
      readFileSync(path.join(root, 'systems', system, 'color', 'engine', file));
    if (!read(reference).equals(read(name))) {
      problems.push(
        `systems/${name}/color/engine/${file} differs from systems/${reference}`
      );
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(
  `Checked ${systems.length} systems (${systems.join(', ')}): ${requiredScripts.length} scripts and ${testFiles.length} test files each, unique Storybook ports, ${referenceFiles.length} engine files identical in every copy.`
);

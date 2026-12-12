import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');

/** Every folder in `systems/` with a package.json is a design system. */
export const systems = readdirSync(path.join(root, 'systems'), {
  withFileTypes: true,
})
  .filter(
    (entry) =>
      entry.isDirectory() &&
      existsSync(path.join(root, 'systems', entry.name, 'package.json'))
  )
  .map((entry) => entry.name)
  .sort();

if (systems.length === 0) {
  throw new Error('No design systems found in systems/.');
}

/** Files a system needs before Vitest can run its stories. */
export const testFiles = [
  'vitest.config.ts',
  '.storybook/main.ts',
  '.storybook/vitest.setup.ts',
];

export function systemPackage(name) {
  return JSON.parse(
    readFileSync(path.join(root, 'systems', name, 'package.json'), 'utf8')
  );
}

/** The port in the system's `storybook` script, e.g. `storybook dev -p 6007`. */
export function storybookPort(name) {
  const script = systemPackage(name).scripts?.storybook ?? '';
  const port = script.match(/-p (\d+)/)?.[1];
  if (!port) {
    throw new Error(
      `systems/${name}: the storybook script needs "-p <port>" so each system gets its own port.`
    );
  }
  return Number(port);
}

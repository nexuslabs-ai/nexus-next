// @vitest-environment node
import { Linter } from 'eslint';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { nxdsTailwindClassesConfig } from '../src/tailwind.js';

const entryPoint = fileURLToPath(
  new URL('../../tailwind/nxds.css', import.meta.url)
);
const config = nxdsTailwindClassesConfig({ entryPoint });
const linter = new Linter({ configType: 'flat' });

function unknownClasses(code) {
  return linter
    .verify(code, [config], path.join(path.dirname(entryPoint), 'example.js'))
    .filter(
      (message) => message.ruleId === 'better-tailwindcss/no-unknown-classes'
    );
}

describe('nxdsTailwindClassesConfig selectors', () => {
  it.each(['buttonClass', 'partClasses', 'inputClassName'])(
    'lints class strings in a variable named %s',
    (name) => {
      expect(unknownClasses(`const ${name} = 'nx:not-a-class';`)).toHaveLength(
        1
      );
      expect(unknownClasses(`const ${name} = 'nx:flex';`)).toHaveLength(0);
    }
  );

  it('lints class values in an object map named partClasses', () => {
    expect(
      unknownClasses(`const partClasses = { root: 'nx:not-a-class' };`)
    ).toHaveLength(1);
    expect(
      unknownClasses(`const partClasses = { root: 'nx:flex' };`)
    ).toHaveLength(0);
  });

  it('leaves variables without a class suffix alone', () => {
    expect(unknownClasses(`const label = 'nx:not-a-class';`)).toHaveLength(0);
  });
});

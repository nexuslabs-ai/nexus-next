import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { chosenBrand } from './brand.config.ts';
import { brands } from './color/brands.ts';
import { generateMode, generatePalette, tokensCss } from './color/palette.ts';
import { values } from './values.ts';

const print = (line) => process.stdout.write(`${line}\n`);
const target = new URL('./styles/tokens.css', import.meta.url);
const chosen = brands.find((brand) => brand.name === chosenBrand);
const chosenCss = () => tokensCss(generatePalette(chosen.value), values);

if (!process.argv.includes('--check')) {
  writeFileSync(target, chosenCss());
  print(`styles/tokens.css: ${chosen.name} ${chosen.value}`);
  process.exit(0);
}

let failed = false;
for (const { name, value } of brands) {
  const modes = ['light', 'dark'].map((mode) => {
    try {
      generateMode(value, mode);
      return `${mode} ok`;
    } catch (error) {
      failed = true;
      return `${mode} FAILED (${error.message})`;
    }
  });
  print(`${name} ${value}: ${modes.join(', ')}`);
}

if (!failed) {
  const current = existsSync(target) ? readFileSync(target, 'utf8') : '';
  if (current !== chosenCss()) {
    failed = true;
    print('styles/tokens.css is stale: run the generator without --check');
  }
}
process.exit(failed ? 1 : 0);

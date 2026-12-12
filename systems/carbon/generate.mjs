import { readFileSync, writeFileSync } from 'node:fs';

import { chosenBrand } from './brand.config.ts';
import { brands } from './color/brands.ts';
import { pairs } from './color/pairs.ts';
import { generateMode, generatePalette, tokensCss } from './color/palette.ts';
import { checkStates } from './color/states.ts';
import { colorMoves, comparedCount, movesMarkdown } from './color/summary.ts';
import { values } from './values.ts';

const print = (line) => process.stdout.write(`${line}\n`);
const tokensFile = new URL('./styles/tokens.css', import.meta.url);
const gapsFile = new URL('./GAPS.md', import.meta.url);
const START = '<!-- generated:color-moves:start -->';
const END = '<!-- generated:color-moves:end -->';

if (
  brands.length === 0 ||
  pairs.light.length === 0 ||
  pairs.dark.length === 0
) {
  print(
    `nothing to check: ${brands.length} brands, ${pairs.light.length} light pairs, ${pairs.dark.length} dark pairs`
  );
  process.exit(1);
}

const chosen = brands.find((brand) => brand.name === chosenBrand);
if (!chosen) throw new Error(`brand.config.ts: '${chosenBrand}' is not listed`);
const chosenCss = () => tokensCss(generatePalette(chosen.value), values);

/** `gaps` with the color summary between its markers replaced. Throws when a marker is missing. */
function withSummary(gaps) {
  const start = gaps.indexOf(START);
  const end = gaps.indexOf(END);
  if (start === -1 || end < start)
    throw new Error(`GAPS.md: missing ${START} or ${END}`);
  const summary = movesMarkdown(colorMoves(), comparedCount());
  return `${gaps.slice(0, start + START.length)}\n\n${summary}\n\n${gaps.slice(end)}`;
}

if (!process.argv.includes('--check')) {
  writeFileSync(tokensFile, chosenCss());
  print(`styles/tokens.css: ${chosen.name} ${chosen.value}`);
  writeFileSync(gapsFile, withSummary(readFileSync(gapsFile, 'utf8')));
  print(`GAPS.md: color summary of ${comparedCount()} colors`);
  process.exit(0);
}

let failed = false;
for (const { name, value } of brands) {
  const palette = {};
  const modes = ['light', 'dark'].map((mode) => {
    try {
      palette[mode] = generateMode(value, mode);
      return `${mode} ok`;
    } catch (error) {
      failed = true;
      return `${mode} FAILED (${error.message})`;
    }
  });
  const result = palette.light && palette.dark ? checkStates(palette) : null;
  if (result) {
    modes.push(
      result.failures.length === 0
        ? `states ok (${result.checked} state pairs)`
        : `states FAILED (${result.failures.length} of ${result.checked} state pairs)`
    );
    if (result.failures.length > 0) failed = true;
  }
  print(`${name} ${value}: ${modes.join(', ')}`);
  for (const line of result?.failures ?? []) print(`  ${line}`);
}
if (failed) process.exit(1);

if (readFileSync(tokensFile, 'utf8') !== chosenCss()) {
  print('styles/tokens.css is stale: run the generator without --check');
  process.exit(1);
}
const gaps = readFileSync(gapsFile, 'utf8');
if (withSummary(gaps) !== gaps) {
  print('GAPS.md color summary is stale: run the generator without --check');
  process.exit(1);
}
print(
  `checked ${pairs.light.length} pairs × 2 modes × ${brands.length} brands; tokens.css fresh; GAPS summary fresh`
);

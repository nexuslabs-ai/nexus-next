import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { chosenBrand } from './brand.config.ts';
import { brands } from './color/brands.ts';
import { ladders, pairs } from './color/pairs.ts';
import { generateMode, generatePalette, tokensCss } from './color/palette.ts';
import { FloorError } from './color/states.ts';
import { fixerMoves, movesBlock } from './color/summary.ts';
import { values } from './values.ts';

const START = '<!-- fixer-moves:start -->';
const END = '<!-- fixer-moves:end -->';
const MODES = ['light', 'dark'];

const print = (line) => process.stdout.write(`${line}\n`);
const target = new URL('./styles/tokens.css', import.meta.url);
const gapsFile = new URL('./GAPS.md', import.meta.url);
const chosen = brands.find((brand) => brand.name === chosenBrand);
const chosenCss = () => tokensCss(generatePalette(chosen.value), values);

/**
 * GAPS.md with `block` between the fixer-moves markers. Throws unless the file
 * holds exactly one start marker and one end marker after it.
 */
function gapsWith(block) {
  const gaps = readFileSync(gapsFile, 'utf8');
  const [before, rest, ...extraStarts] = gaps.split(START);
  const [, after, ...extraEnds] = rest?.split(END) ?? [];
  if (
    after === undefined ||
    extraStarts.length > 0 ||
    extraEnds.length > 0 ||
    before.includes(END)
  ) {
    throw new Error(`GAPS.md needs one ${START} … ${END} block`);
  }
  return `${before}${START}\n\n${block}\n\n${END}${after}`;
}

if (!process.argv.includes('--check')) {
  const css = chosenCss();
  const moves = fixerMoves();
  const gaps = gapsWith(movesBlock(moves));
  writeFileSync(target, css);
  writeFileSync(gapsFile, gaps);
  print(`styles/tokens.css: ${chosen.name} ${chosen.value}`);
  print(`GAPS.md: ${moves.length} fixer moves`);
  process.exit(0);
}

let failed = false;
for (const { name, value } of brands) {
  const modes = MODES.map((mode) => {
    try {
      generateMode(value, mode);
      return `${mode} ok`;
    } catch (error) {
      failed = true;
      const problems =
        error instanceof FloorError ? error.problems : [error.message];
      return `${mode} FAILED (${problems.join('; ')})`;
    }
  });
  print(`${name} ${value}: ${modes.join(', ')}`);
}
if (failed) process.exit(1);

const current = existsSync(target) ? readFileSync(target, 'utf8') : '';
if (current !== chosenCss()) {
  failed = true;
  print('styles/tokens.css is stale: run the generator without --check');
}
const moves = fixerMoves();
if (readFileSync(gapsFile, 'utf8') !== gapsWith(movesBlock(moves))) {
  failed = true;
  print('GAPS.md fixer moves are stale: run the generator without --check');
}

// Zero fixer moves is a result, not a check that saw nothing, so only the
// inputs must be non-empty.
const kinds = (kind) => pairs.light.filter((pair) => pair.kind === kind).length;
const counts = {
  'text pairs': kinds('text'),
  edges: kinds('edge'),
  ladders: ladders.length,
  modes: MODES.length,
  brands: brands.length,
};
print(
  `checked ${counts['text pairs']} text pairs, ${counts.edges} edges and ${counts.ladders} ladders in ${counts.modes} modes × ${counts.brands} brands; ${moves.length} fixer moves`
);
for (const [name, count] of Object.entries(counts)) {
  if (count === 0) {
    failed = true;
    print(`checked no ${name}`);
  }
}
process.exit(failed ? 1 : 0);

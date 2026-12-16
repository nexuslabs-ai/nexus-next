import { differenceEuclidean, formatHex } from 'culori';

import { brands } from './brands.ts';
import { evaluateRules } from './engine/rules.ts';
import type { Mode, TokenMap } from './engine/types.ts';
import { generatePalette } from './palette.ts';
import { RECIPE_TOKENS, recipePalette } from './recipe.ts';
import { rules } from './rules.ts';

export type Move = {
  brand: string;
  mode: Mode;
  token: string;
  from: string;
  to: string;
  distance: number;
};

/** OKLab distance from which a moved color is listed. */
const SHOWN_DISTANCE = 0.02;
const MODES: readonly Mode[] = ['light', 'dark'];
const oklabDistance = differenceEuclidean('oklab');

/** Each recipe token's recipe color in `mode`. */
function recipeColors(mode: Mode): TokenMap {
  const recipe = recipePalette();
  return Object.fromEntries(
    Object.entries(RECIPE_TOKENS).flatMap(([role, tokens]) => {
      const color = recipe[role]?.[mode];
      if (color === undefined) throw new Error(`summary: no recipe ${role}`);
      return tokens.map((token) => [token, color]);
    })
  );
}

/**
 * Every token whose generated color is at least 0.02 from where it started,
 * for every listed brand in both modes. The recipe's own brand, listed first,
 * starts at the recipe color. Every other brand, and a token with no recipe
 * color, starts at its rule's color.
 */
export function fixerMoves(): Move[] {
  const moves: Move[] = [];
  for (const [index, { name, value }] of brands.entries()) {
    const palette = generatePalette(value);
    for (const mode of MODES) {
      const start = {
        ...evaluateRules(value, rules, mode),
        ...(index === 0 ? recipeColors(mode) : {}),
      };
      for (const [token, to] of Object.entries(palette[mode])) {
        const from = start[token];
        if (from === undefined)
          throw new Error(`summary: no start for ${token}`);
        const distance = oklabDistance(from, to);
        if (distance >= SHOWN_DISTANCE)
          moves.push({ brand: name, mode, token, from, to, distance });
      }
    }
  }
  return moves;
}

const HEADER = ['Brand', 'Mode', 'Token', 'From', 'To', 'Distance'];
const brandOrder = (name: string) =>
  brands.findIndex((brand) => brand.name === name);

/**
 * A Markdown table of `moves` in brand-list order, light before dark, then by
 * token, padded as Prettier pads it. The distance column is right-aligned.
 */
export function movesBlock(moves: Move[]): string {
  const rows = [...moves]
    .sort(
      (a, b) =>
        brandOrder(a.brand) - brandOrder(b.brand) ||
        MODES.indexOf(a.mode) - MODES.indexOf(b.mode) ||
        (a.token < b.token ? -1 : 1)
    )
    .map((move) => [
      move.brand,
      move.mode,
      `\`${move.token}\``,
      `\`${formatHex(move.from)}\``,
      `\`${formatHex(move.to)}\``,
      move.distance.toFixed(3),
    ]);
  const last = HEADER.length - 1;
  const widths = HEADER.map((title, i) =>
    Math.max(3, title.length, ...rows.map((row) => (row[i] as string).length))
  );
  const line = (cells: readonly string[]) =>
    `| ${cells
      .map((cell, i) =>
        i === last
          ? cell.padStart(widths[i] as number)
          : cell.padEnd(widths[i] as number)
      )
      .join(' | ')} |`;
  const divider = `| ${widths
    .map((width, i) =>
      i === last ? `${'-'.repeat(width - 1)}:` : '-'.repeat(width)
    )
    .join(' | ')} |`;
  return [line(HEADER), divider, ...rows.map(line)].join('\n');
}

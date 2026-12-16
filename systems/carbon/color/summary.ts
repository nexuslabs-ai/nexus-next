import { differenceEuclidean } from 'culori';

import { brands } from './brands.ts';
import { evaluateRules } from './engine/rules.ts';
import type { Mode, TokenMap } from './engine/types.ts';
import { generateMode } from './palette.ts';
import { readRecipePalette, RECIPE_ROLES } from './recipe.ts';
import { type ColorToken, rules } from './rules.ts';

export type ColorMove = {
  brand: string;
  mode: Mode;
  token: ColorToken;
  reference: 'recipe' | 'rule';
  from: string;
  to: string;
  distance: number;
  /** `fixer` when the contrast fixer changed the rule's output, `rule` when the rule output stands. */
  movedBy: 'fixer' | 'rule';
};

type RecipePalette = Record<Mode, Record<string, string>>;

const MODES: readonly Mode[] = ['light', 'dark'];
/** OKLab distance from which two colors are told apart. */
const VISIBLE = 0.02;
const distance = differenceEuclidean('oklab');

/** Token → the recipe role it carries. */
const roleOf = new Map<ColorToken, string>(
  Object.entries(RECIPE_ROLES).flatMap(([role, tokens]) =>
    tokens.map((token) => [token, role] as const)
  )
);

function color(map: Record<string, string>, name: string): string {
  const value = map[name];
  if (value === undefined) throw new Error(`summary: missing '${name}'`);
  return value;
}

/** Every color token of `mode`, by name. */
function tokensOf(mode: Mode): ColorToken[] {
  return (Object.keys(rules[mode]) as ColorToken[]).sort();
}

/**
 * The color a generated token is compared with: the recipe value, or the rule
 * output for a token with no recipe role and for a brand-derived token of any
 * brand but the first. The first is the recipe's own action color, so its
 * brand-derived colors are the recipe's.
 */
function referenceOf(
  brand: string,
  mode: Mode,
  token: ColorToken,
  ruleOutput: TokenMap,
  recipe: RecipePalette
): Pick<ColorMove, 'reference' | 'from'> {
  const rule = rules[mode][token];
  if (rule === undefined)
    throw new Error(`summary: no ${mode} rule for '${token}'`);
  const role = roleOf.get(token);
  const brandDerived = !('fixed' in rule);
  if (role === undefined || (brandDerived && brand !== brands[0].name))
    return { reference: 'rule', from: color(ruleOutput, token) };
  return {
    reference: 'recipe',
    from: color(recipe[mode], role).toLowerCase(),
  };
}

function modeMoves(
  brand: string,
  value: string,
  mode: Mode,
  recipe: RecipePalette
): ColorMove[] {
  const ruleOutput = evaluateRules(value, rules, mode);
  const generated = generateMode(value, mode);
  return tokensOf(mode)
    .map((token) => {
      const { reference, from } = referenceOf(
        brand,
        mode,
        token,
        ruleOutput,
        recipe
      );
      const to = color(generated, token);
      const fixerMoved = distance(color(ruleOutput, token), to) > 0;
      return {
        brand,
        mode,
        token,
        reference,
        from,
        to,
        distance: distance(from, to),
        movedBy: fixerMoved ? ('fixer' as const) : ('rule' as const),
      };
    })
    .filter((move) => move.distance >= VISIBLE);
}

/**
 * Every generated color at least 0.02 in OKLab from its reference, by brand in
 * list order, light before dark, then by token.
 */
export function colorMoves(): ColorMove[] {
  const recipe = readRecipePalette();
  return brands.flatMap(({ name, value }) =>
    MODES.flatMap((mode) => modeMoves(name, value, mode, recipe))
  );
}

/** How many colors `colorMoves` compares: every token, mode and brand. */
export function comparedCount(): number {
  return (
    brands.length *
    MODES.reduce((sum, mode) => sum + Object.keys(rules[mode]).length, 0)
  );
}

/** Throws when `compared` is not every token × mode × brand. Returns the tokens per mode. */
function tokensPerMode(compared: number): number {
  const perMode = MODES.map((mode) => Object.keys(rules[mode]).length);
  const tokens = perMode[0] ?? 0;
  if (perMode.some((count) => count !== tokens) || compared !== comparedCount())
    throw new Error(
      `summary: compared ${compared} colors, but ${perMode.join(' and ')} tokens × ${MODES.length} modes × ${brands.length} brands do not match`
    );
  return tokens;
}

/** A Markdown table laid out as Prettier lays it out. `right` columns align right. */
function table(header: string[], rows: string[][], right: number[]): string {
  const widths = header.map((cell, i) =>
    Math.max(3, cell.length, ...rows.map((row) => (row[i] ?? '').length))
  );
  const line = (cells: string[]) =>
    `| ${cells
      .map((cell, i) =>
        right.includes(i)
          ? cell.padStart(widths[i] ?? 0)
          : cell.padEnd(widths[i] ?? 0)
      )
      .join(' | ')} |`;
  const alignment = widths.map((width, i) =>
    right.includes(i) ? `${'-'.repeat(width - 1)}:` : '-'.repeat(width)
  );
  return [line(header), line(alignment), ...rows.map(line)].join('\n');
}

/** The color table `generate.mjs` writes into `GAPS.md`. */
export function movesMarkdown(moves: ColorMove[], compared: number): string {
  const rows = moves.map((move) => [
    move.brand,
    move.mode,
    `\`${move.token}\``,
    move.reference,
    `\`${move.from}\``,
    `\`${move.to}\``,
    move.distance.toFixed(4),
  ]);
  const header = ['Brand', 'Mode', 'Token', 'Reference', 'From', 'To', 'ΔE'];
  const tokens = tokensPerMode(compared);
  return `${table(header, rows, [6])}\n\nCompared ${compared} colors (${tokens} tokens × ${MODES.length} modes × ${brands.length} brands). ${moves.length} differ by 0.02 or more.`;
}

/** `items` joined as prose: "a, b and c". */
function prose(items: string[]): string {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/** `text` broken into lines of at most 80 characters, as the rest of `GAPS.md` is. */
function wrap(text: string): string {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && line.length + 1 + word.length > 80) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  return [...lines, line].join('\n');
}

/** The color sentence `generate.mjs` writes into the summary of `GAPS.md`. */
export function summaryMarkdown(moves: ColorMove[], compared: number): string {
  const tokens = tokensPerMode(compared);
  const byBrand = brands.map(
    ({ name }) =>
      `${name} ${moves.filter((move) => move.brand === name).length}`
  );
  const fixer = moves.filter((move) => move.movedBy === 'fixer').length;
  return wrap(
    `Of the ${compared} generated colors (${tokens} tokens × ${MODES.length} modes × ${brands.length} brands), ${moves.length} sit 0.02 or more in OKLab from their reference. By brand, that is ${prose(byBrand)}. The contrast fixer moved ${fixer} of them, and ${moves.length - fixer} are rule outputs.`
  );
}

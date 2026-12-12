import {
  clampChroma,
  formatHex,
  interpolate,
  type Oklch,
  oklch,
  parse,
} from 'culori';

import { apcaLc, toRgb } from './measure.ts';
import { formatOklch } from './oklch-format.ts';
import { rampFromSeed, seedOklch } from './ramp.ts';
import type { Shade } from './shades.ts';
import type { Mode, TokenMap } from './types.ts';

export type Rule =
  | { brand: true }
  | { step: Shade }
  | { alpha: number; of: string }
  | { mix: [string, string]; amount: number }
  | { fixed: string }
  | { readable: [string, string]; on: string };

export type RuleTable = Record<Mode, Record<string, Rule>>;

const inSrgb = (color: Oklch) => clampChroma(color, 'oklch', 'rgb') as Oklch;

export function evaluateRules(
  brand: string,
  table: RuleTable,
  mode: Mode
): TokenMap {
  const rules = table[mode];
  const resolved: TokenMap = {};
  const stack: string[] = [];

  function token(name: string): string {
    const done = resolved[name];
    if (done !== undefined) return done;
    if (stack.includes(name)) {
      throw new Error(
        `cycle: ${[...stack.slice(stack.indexOf(name)), name].join(' → ')}`
      );
    }
    stack.push(name);
    const value = evaluate(rules[name] as Rule);
    stack.pop();
    resolved[name] = value;
    return value;
  }

  function reference(ref: string, user: string): string {
    if (Object.prototype.hasOwnProperty.call(rules, ref)) return token(ref);
    if (ref === 'brand') return brand;
    if (!parse(ref)) {
      throw new Error(
        `rules: '${ref}' used by '${user}' is not a token, 'brand' or a color`
      );
    }
    return ref;
  }

  function evaluate(rule: Rule): string {
    const user = stack[stack.length - 1] as string;
    if ('brand' in rule) return brand;
    if ('fixed' in rule) return fixed(rule.fixed, user);
    if ('step' in rule) return step(rule.step);
    if ('alpha' in rule) return alpha(reference(rule.of, user), rule.alpha);
    if ('mix' in rule) {
      return mix(
        reference(rule.mix[0], user),
        reference(rule.mix[1], user),
        rule.amount
      );
    }
    return readable(rule, user);
  }

  function fixed(color: string, user: string): string {
    if (!parse(color)) {
      throw new Error(
        `rules: '${user}' is fixed to '${color}', which is not a color`
      );
    }
    return color;
  }

  function step(shade: Shade): string {
    return formatOklch(inSrgb(seedOklch(rampFromSeed(brand)[shade] as string)));
  }

  function alpha(color: string, a: number): string {
    const { r, g, b } = toRgb(inSrgb(seedOklch(color)));
    const [R, G, B] = [r, g, b].map((v) =>
      Math.round(Math.max(0, Math.min(1, v)) * 255)
    );
    return `rgb(${R} ${G} ${B} / ${a})`;
  }

  // amount is the percentage of the first color.
  function mix(first: string, second: string, amount: number): string {
    const mixed = interpolate([first, second], 'oklab')(1 - amount / 100);
    return formatHex(inSrgb(oklch(mixed)));
  }

  // apcaLc ignores alpha, so a translucent color would be measured as if opaque.
  function opaque(color: string, user: string): string {
    if ((parse(color)?.alpha ?? 1) < 1) {
      throw new Error(`rules: '${user}' needs an opaque color, got '${color}'`);
    }
    return color;
  }

  function readable(
    rule: Extract<Rule, { readable: unknown }>,
    user: string
  ): string {
    const on = opaque(reference(rule.on, user), user);
    const first = opaque(reference(rule.readable[0], user), user);
    const second = opaque(reference(rule.readable[1], user), user);
    return apcaLc(second, on) > apcaLc(first, on) ? second : first;
  }

  for (const name of Object.keys(rules)) token(name);
  return resolved;
}

export function lockedTokens(table: RuleTable, mode: Mode): Set<string> {
  return new Set(
    Object.entries(table[mode])
      .filter(([, rule]) => 'brand' in rule)
      .map(([name]) => name)
  );
}

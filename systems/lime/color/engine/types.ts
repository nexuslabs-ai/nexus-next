export type Mode = 'light' | 'dark';
export type Tier = 'body' | 'ui' | 'incidental';
export const TIER_FLOORS = { body: 75, ui: 60, incidental: 45 } as const;
export const EDGE_RATIO = 3;
/** Bare color token name → CSS color. Emitted as --nx-color-<name>. */
export type TokenMap = Record<string, string>;
export type Pair =
  | {
      kind: 'text';
      fg: string;
      bg: string | readonly string[];
      tier: Tier;
      layers?: readonly string[];
    }
  | { kind: 'edge'; fg: string; bg: string };

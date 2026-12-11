export type NxdsAppearanceMode = 'light' | 'dark' | 'system';
export type LookMode = Exclude<NxdsAppearanceMode, 'system'>;

export interface NxdsAppearancePrefs {
  uiFont: string;
  /** The heading `font-family` stack. `null` follows `uiFont`. */
  headingFont: string | null;
  codeFont: string;
  uiFontSize: number;
  codeFontSize: number;
  reduceMotion: boolean;
  pointerCursors: boolean;
  fontSmoothing: boolean;
}

export const DEFAULT_NXDS_PREFERENCES: NxdsAppearancePrefs = {
  uiFont: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  headingFont: null,
  codeFont: 'ui-monospace, "SF Mono", Menlo, monospace',
  uiFontSize: 14,
  codeFontSize: 12,
  reduceMotion: false,
  pointerCursors: false,
  fontSmoothing: false,
};
export const FONT_SIZE_PX_MIN = 8;
export const FONT_SIZE_PX_MAX = 32;
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

// Font families are interpolated into a `<style>` rule, so reject characters that
// could break out of the declaration (`;` `{` `}`) or open a tag (`<`).
const FONT_FAMILY_UNSAFE = /[;{}<]/;
const fontFamilyOr = <T extends string | null>(
  value: unknown,
  fallback: T
): string | T =>
  typeof value === 'string' &&
  value.length > 0 &&
  !FONT_FAMILY_UNSAFE.test(value)
    ? value
    : fallback;

const boolOr = (value: unknown, fallback: boolean): boolean =>
  typeof value === 'boolean' ? value : fallback;

export const clampFontSize = (value: unknown, fallback: number): number =>
  typeof value === 'number' && Number.isFinite(value) && value > 0
    ? Math.min(FONT_SIZE_PX_MAX, Math.max(FONT_SIZE_PX_MIN, value))
    : fallback;

export function sanitizeNxdsAppearancePrefs(raw: unknown): NxdsAppearancePrefs {
  const o = isRecord(raw) ? raw : {};
  const d = DEFAULT_NXDS_PREFERENCES;
  return {
    uiFont: fontFamilyOr(o.uiFont, d.uiFont),
    headingFont: fontFamilyOr(o.headingFont, d.headingFont),
    codeFont: fontFamilyOr(o.codeFont, d.codeFont),
    uiFontSize: clampFontSize(o.uiFontSize, d.uiFontSize),
    codeFontSize: clampFontSize(o.codeFontSize, d.codeFontSize),
    reduceMotion: boolOr(o.reduceMotion, d.reduceMotion),
    pointerCursors: boolOr(o.pointerCursors, d.pointerCursors),
    fontSmoothing: boolOr(o.fontSmoothing, d.fontSmoothing),
  };
}

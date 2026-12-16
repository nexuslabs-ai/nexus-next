import type { CSSProperties } from 'react';

export type Preferences = {
  uiFontSize: number;
  codeFontSize: number;
  reduceMotion: boolean;
  pointerCursors: boolean;
  fontSmoothing: boolean;
};

const DEFAULT_PREFERENCES: Preferences = {
  uiFontSize: 16,
  codeFontSize: 16,
  reduceMotion: false,
  pointerCursors: false,
  fontSmoothing: false,
};
const FONT_SIZE_PX_MIN = 8;
const FONT_SIZE_PX_MAX = 32;

const boolOr = (value: unknown, fallback: boolean): boolean =>
  typeof value === 'boolean' ? value : fallback;

const clampFontSize = (value: unknown, fallback: number): number =>
  typeof value === 'number' && Number.isFinite(value) && value > 0
    ? Math.min(FONT_SIZE_PX_MAX, Math.max(FONT_SIZE_PX_MIN, value))
    : fallback;

function sanitizePreferences(raw: Partial<Preferences>): Preferences {
  const d = DEFAULT_PREFERENCES;
  return {
    uiFontSize: clampFontSize(raw.uiFontSize, d.uiFontSize),
    codeFontSize: clampFontSize(raw.codeFontSize, d.codeFontSize),
    reduceMotion: boolOr(raw.reduceMotion, d.reduceMotion),
    pointerCursors: boolOr(raw.pointerCursors, d.pointerCursors),
    fontSmoothing: boolOr(raw.fontSmoothing, d.fontSmoothing),
  };
}

/** The attributes and style variables a scope element carries for its preferences. */
export function scopePreferences(raw: Partial<Preferences>) {
  const prefs = sanitizePreferences(raw);
  // `initial` makes the variable invalid, so preferences.css falls back to `revert-layer`.
  const style: CSSProperties & Record<`--nx-${string}`, string | number> = {
    '--nx-ui-scale': prefs.uiFontSize / DEFAULT_PREFERENCES.uiFontSize,
    '--nx-code-scale': prefs.codeFontSize / DEFAULT_PREFERENCES.codeFontSize,
    '--nx-preference-motion-duration': prefs.reduceMotion ? '0ms' : 'initial',
    '--nx-preference-transition-duration': prefs.reduceMotion
      ? '0ms'
      : 'initial',
    '--nx-preference-motion-iterations': prefs.reduceMotion ? '1' : 'initial',
    '--nx-preference-animation-play-state': prefs.reduceMotion
      ? 'paused'
      : 'running',
    '--nx-preference-scroll': prefs.reduceMotion ? 'auto' : 'initial',
    '--nx-preference-cursor': prefs.pointerCursors ? 'pointer' : 'initial',
    WebkitFontSmoothing: prefs.fontSmoothing ? 'antialiased' : 'auto',
    MozOsxFontSmoothing: prefs.fontSmoothing ? 'grayscale' : 'auto',
  };
  return {
    'data-reduce-motion': String(prefs.reduceMotion),
    'data-pointer-cursors': String(prefs.pointerCursors),
    'data-font-smoothing': String(prefs.fontSmoothing),
    style,
  };
}

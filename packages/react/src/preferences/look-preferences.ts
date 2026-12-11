import type { CSSProperties } from 'react';

import {
  DEFAULT_NXDS_PREFERENCES,
  type NxdsAppearancePrefs,
  sanitizeNxdsAppearancePrefs,
} from '@nxds/core/preferences';

export function lookPreferences(raw: Partial<NxdsAppearancePrefs>) {
  const prefs = sanitizeNxdsAppearancePrefs(raw);
  const style: CSSProperties & Record<`--nx-${string}`, string | number> = {
    '--nx-ui-scale': prefs.uiFontSize / DEFAULT_NXDS_PREFERENCES.uiFontSize,
    '--nx-code-scale':
      prefs.codeFontSize / DEFAULT_NXDS_PREFERENCES.codeFontSize,
    '--nx-preference-motion-duration': prefs.reduceMotion ? '0ms' : 'initial',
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

// A field error is the alert glyph, centered on the first line, and the text.
export const errorMessageClasses =
  'nx:m-0 nx:flex nx:items-start nx:[gap:var(--nx-spacing-2)] nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-error-subtle-foreground)]';
export const errorGlyphClasses =
  'nx:shrink-0 nx:size-[var(--nx-icon-size-sm)] nx:[margin-block:calc((1lh-var(--nx-icon-size-sm))/2)]';

/** The alert glyph's path. The screen's failed-save alert draws it too. */
export const alertGlyphPath =
  'M8 1.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM8 4.5v4M8 11v.5';

/** The glyph that starts a field error. */
export function FieldErrorGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={errorGlyphClasses}
    >
      <path d={alertGlyphPath} />
    </svg>
  );
}

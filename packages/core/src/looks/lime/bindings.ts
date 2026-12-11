/** Shared role meanings; Lime-local values stay in the pinned specification. */
export const limeSemanticBindings = {
  '--nx-color-background': '--page',
  '--nx-color-foreground': '--fg',
  '--nx-color-muted-foreground': '--fg-2',
  '--nx-color-container': '--surface',
  '--nx-color-popover': '--raised',
  '--nx-color-overlay': '--scrim',
  '--nx-color-error': '--danger-text',
  '--nx-color-border': '--line',
} as const;

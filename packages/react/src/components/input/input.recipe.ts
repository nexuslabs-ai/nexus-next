/** Complete presentation for a native one-line field; no renderer imports. */
export interface InputVisualRecipe {
  parts: Record<'root', string>;
  variants: Record<'bordered' | 'borderless' | 'ghost', string>;
  sizes: Record<'sm' | 'default' | 'lg', string>;
  mono: Record<'sm' | 'default' | 'lg', string>;
}

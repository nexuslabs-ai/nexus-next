/** Preserves all existing group parts, alignments and action sizes. */
export interface InputGroupVisualRecipe {
  parts: Record<
    'root' | 'addon' | 'text' | 'control' | 'textarea' | 'action',
    string
  >;
  variants: Record<'bordered' | 'borderless', string>;
  align: Record<
    'inline-start' | 'inline-end' | 'block-start' | 'block-end',
    string
  >;
  actionSizes: Record<'xs' | 'sm' | 'icon-xs' | 'icon-sm', string>;
}

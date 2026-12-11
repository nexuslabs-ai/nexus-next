/** Required visual lists only. Behavior/semantics stay with the component. */
export interface ButtonVisualRecipe {
  parts: Record<
    | 'root'
    | 'label'
    | 'startIcon'
    | 'endIcon'
    | 'loadingContent'
    | 'loadingLabel'
    | 'loadingIndicator',
    string
  >;
  variants: Record<
    | 'default'
    | 'secondary'
    | 'ghost'
    | 'destructive'
    | 'error'
    | 'outline'
    | 'dashed'
    | 'link',
    string
  >;
  sizes: Record<
    'sm' | 'default' | 'lg' | 'icon-sm' | 'icon' | 'icon-lg',
    string
  >;
}

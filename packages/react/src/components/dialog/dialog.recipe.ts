/** Required visual lists only. Behavior/semantics stay with the component. */
export interface DialogVisualRecipe {
  parts: Record<
    | 'overlay'
    | 'content'
    | 'header'
    | 'headerMeta'
    | 'title'
    | 'description'
    | 'body'
    | 'footer'
    | 'footerMeta'
    | 'close'
    | 'closeIcon',
    string
  >;
  sizes: Record<'sm' | 'default' | 'lg', string>;
}

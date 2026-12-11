/** Required presentation parts for the Frame composition; semantics stay in JSX. */
export interface CardVisualRecipe {
  parts: Record<
    | 'root'
    | 'header'
    | 'title'
    | 'description'
    | 'action'
    | 'content'
    | 'footer'
    | 'meta'
    | 'row',
    string
  >;
  variants: Record<'frame' | 'panel', string>;
  padding: Record<'default' | 'none', string>;
}

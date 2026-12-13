/** The element's CSS animation that runs `name`. */
export function animationNamed(element: Element, name: string) {
  return element
    .getAnimations()
    .find(
      (animation) =>
        animation instanceof CSSAnimation && animation.animationName === name
    );
}

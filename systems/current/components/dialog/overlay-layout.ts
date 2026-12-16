import * as React from 'react';

/** True when `slot` is a direct child, or a child of a Fragment that is one. */
export function containsComposedSlot(
  children: React.ReactNode,
  slot: React.ElementType
): boolean {
  return React.Children.toArray(children).some((child) => {
    if (!React.isValidElement(child)) return false;
    if (child.type === slot) return true;
    if (child.type !== React.Fragment) return false;
    const fragment = child as React.ReactElement<{
      children?: React.ReactNode;
    }>;
    return containsComposedSlot(fragment.props.children, slot);
  });
}

// Scope helpers shared by the component stories.
import * as React from 'react';

import type { Decorator } from '@storybook/react-vite';

import { SystemScope } from '../scope/scope.tsx';

/** `value` resolved as a color inside `parent`, which supplies its tokens. */
export function resolvedColor(parent: Element, value: string) {
  const probe = document.createElement('span');
  probe.style.color = value;
  parent.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

/** A color token from the element's scope, as the browser computes it. */
export function scopeColor(element: Element, name: string) {
  const scope = element.closest('[data-nx-scope]') as HTMLElement;
  return resolvedColor(scope, getComputedStyle(scope).getPropertyValue(name));
}

/** Reduce motion settles each state at once, so a play reads its final look. */
export const settledScope: Decorator = (Story) => (
  <SystemScope
    mode="dark"
    preferences={{ reduceMotion: true }}
    className="nx:p-6"
  >
    <Story />
  </SystemScope>
);

import { expect, waitFor } from 'storybook/test';

// Helpers the stories share. Test code only: the lab never imports this file.

/**
 * Vitest's userEvent, which drives the real pointer and keyboard. Storybook's
 * dispatches synthetic events, which never set `:hover` or `:active`, and a
 * synthetic Tab after a real click does not set `:focus-visible`.
 */
export async function realInput() {
  const { userEvent } = await import('vitest/browser');
  return userEvent;
}

/** Moves the real pointer off every control, so later stories start at rest. */
export async function movePointerAway() {
  const pointer = await realInput();
  await pointer.hover(document.body, { position: { x: 1, y: 1 } });
}

/**
 * Waits two frames. The browser moves focus off an element that stopped being
 * focusable, such as a control that turned disabled, when it next updates the
 * rendering, so a focus check after this sees it.
 */
export async function afterFocusFixup() {
  for (let frame = 0; frame < 2; frame += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}

/**
 * Runs `check` in a viewport `width` px wide and `height` px tall, then
 * restores the test's own.
 */
export async function atViewportWidth(
  width: number,
  check: () => Promise<void>,
  height = 900
) {
  const { page } = await import('vitest/browser');
  const { innerWidth, innerHeight } = window;
  try {
    await page.viewport(width, height);
    await waitFor(() => expect(window.innerWidth).toBe(width));
    await waitFor(() => expect(window.innerHeight).toBe(height));
    await check();
  } finally {
    await page.viewport(innerWidth, innerHeight);
  }
}

/** Sets the browser's default font size over CDP, as a reader's setting does. */
export async function browserFontSize(px: number) {
  const { cdp } = await import('vitest/browser');
  await cdp().send('Page.setFontSizes', { fontSizes: { standard: px } });
  await waitFor(() =>
    expect(getComputedStyle(document.documentElement).fontSize).toBe(`${px}px`)
  );
}

export const box = (element: Element) => element.getBoundingClientRect();

/** Whether two boxes share any area. */
export const overlaps = (a: DOMRect, b: DOMRect) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

/** A custom property's value on the element, trimmed. */
export const token = (element: Element, name: string) =>
  getComputedStyle(element).getPropertyValue(name).trim();

/**
 * A color role from the element's scope, as the browser computes it. The role
 * `transparent` stands for the keyword.
 */
export function scopeColor(element: Element, role: string) {
  const scope = element.closest('[data-nx-scope]') as HTMLElement;
  const value =
    role === 'transparent' ? 'transparent' : token(scope, `--nx-color-${role}`);
  if (!value) throw new Error(`--nx-color-${role} is not set`);
  const probe = document.createElement('span');
  probe.style.color = value;
  scope.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

/** The painted field: what a state changes. */
export function fieldLook(element: Element) {
  const style = getComputedStyle(element);
  return {
    fill: style.backgroundColor,
    edge: style.borderTopColor,
    text: style.color,
    outline: `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor}`,
  };
}

/** Waits for the element's running motion to end, so its box holds still. */
export async function settled<T extends Element>(element: T) {
  await Promise.all(element.getAnimations().map(({ finished }) => finished));
  return element;
}

/** Holds a layer's exit from the moment it starts. Returns the release. */
export function holdExit(layer: Element) {
  const observer = new MutationObserver(() => {
    if (layer.getAttribute('data-state') !== 'closed') return;
    observer.disconnect();
    for (const animation of layer.getAnimations()) animation.pause();
  });
  observer.observe(layer, { attributeFilter: ['data-state'] });
  return () => {
    observer.disconnect();
    for (const animation of layer.getAnimations()) animation.finish();
  };
}

/**
 * Pauses each layer in `portal` as its exit starts, so closing layers stay
 * mounted. A closing panel or scrim runs `nx-hold` while its transitions
 * fade it. `layers` lists the held layers. `release` lets them finish. The
 * listener lives on the story's own portal element, so it ends with the story.
 */
export function holdExits(portal: Element) {
  const layers: Element[] = [];
  function hold(event: AnimationEvent) {
    if (event.animationName !== 'nx-hold') return;
    const layer = event.target as Element;
    for (const animation of layer.getAnimations()) animation.pause();
    layers.push(layer);
  }
  portal.addEventListener('animationstart', hold as EventListener);
  return {
    layers,
    release() {
      portal.removeEventListener('animationstart', hold as EventListener);
      for (const layer of layers) {
        for (const animation of layer.getAnimations()) animation.play();
      }
    },
  };
}

/** Each line of `element`'s text as a box, from the first line down. */
export function textLines(element: Element) {
  const range = document.createRange();
  range.selectNodeContents(element);
  const lines: DOMRect[] = [];
  for (const rect of range.getClientRects()) {
    if (rect.width === 0) continue;
    const middle = rect.top + rect.height / 2;
    const line = lines.find(
      ({ top, bottom }) => top <= middle && middle <= bottom
    );
    if (!line) {
      lines.push(DOMRect.fromRect(rect));
      continue;
    }
    const left = Math.min(line.left, rect.left);
    line.width = Math.max(line.right, rect.right) - left;
    line.x = left;
  }
  return lines.sort((a, b) => a.top - b.top);
}

/** Checks a wrapped title is balanced: its shortest line is at least 60% of its longest. */
export async function expectBalanced(title: Element) {
  const widths = textLines(title).map((line) => line.width);
  await expect(widths.length, 'title lines').toBeGreaterThanOrEqual(2);
  await expect(
    Math.min(...widths) / Math.max(...widths),
    `line widths ${widths.map(Math.round).join(', ')}px`
  ).toBeGreaterThanOrEqual(0.6);
}

/** Checks `control` is centered on the first line of `title`, within 1px. */
export async function expectOnFirstLine(control: Element, title: Element) {
  const [first] = textLines(title);
  if (!first) throw new Error('The title has no text');
  const line = first.top + first.height / 2;
  const middle = box(control).top + box(control).height / 2;
  await expect(
    Math.abs(middle - line),
    `control center ${middle.toFixed(1)}px, first line ${line.toFixed(1)}px`
  ).toBeLessThanOrEqual(1);
}

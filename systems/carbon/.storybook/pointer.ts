// Real pointer input through the test runner. Storybook's `userEvent` sends
// synthetic events, which never set `:hover` or `:active`.
import { expect, waitFor } from 'storybook/test';

/** The element's centre in the test page's coordinates, through the story iframe's offset and scale. */
export function pointAt(element: HTMLElement) {
  const box = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame ? frame.width / window.innerWidth : 1;
  return {
    x: (frame?.left ?? 0) + (box.left + box.width / 2) * scale,
    y: (frame?.top ?? 0) + (box.top + box.height / 2) * scale,
  };
}

/** Holds the left mouse button on the element with real pointer input, so `:active` applies. Returns the release. */
export async function holdPress(
  element: HTMLElement
): Promise<() => Promise<unknown>> {
  const { cdp } = await import('vitest/browser');
  const session = cdp();
  const point = pointAt(element);
  await session.send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    ...point,
  });
  await session.send('Input.dispatchMouseEvent', {
    type: 'mousePressed',
    button: 'left',
    clickCount: 1,
    ...point,
  });
  await waitFor(() => expect(element.matches(':active')).toBe(true));
  return () =>
    session.send('Input.dispatchMouseEvent', {
      type: 'mouseReleased',
      button: 'left',
      clickCount: 1,
      ...point,
    });
}

/** Moves the real pointer to the page corner, clear of every control. */
export async function pointerAway() {
  const { cdp } = await import('vitest/browser');
  await cdp().send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    x: 1,
    y: 1,
  });
}

export async function pointerOver(element: HTMLElement) {
  const { userEvent: pointer } = await import('vitest/browser');
  await pointer.hover(element);
  await waitFor(() => expect(element.matches(':hover')).toBe(true));
}

/** Clicks the element's centre with real pointer input, so whatever is on top at that point takes the click. */
export async function clickAtCentre(element: HTMLElement) {
  const { cdp } = await import('vitest/browser');
  const point = pointAt(element);
  for (const type of ['mousePressed', 'mouseReleased'] as const) {
    await cdp().send('Input.dispatchMouseEvent', {
      type,
      button: 'left',
      clickCount: 1,
      ...point,
    });
  }
}

/** Clicks the element with real pointer input, at its centre or at `position` from its top left corner. */
export async function pointerClick(
  element: HTMLElement,
  position?: { x: number; y: number }
) {
  const { userEvent: pointer } = await import('vitest/browser');
  await pointer.click(element, { position });
}

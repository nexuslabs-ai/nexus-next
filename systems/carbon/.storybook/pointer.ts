// Real pointer input through the test runner. Storybook's `userEvent` sends
// synthetic events, which never set `:hover` or `:active`.
import { expect, waitFor } from 'storybook/test';

/** Holds the left mouse button on the element with real pointer input, so `:active` applies. Returns the release. */
export async function holdPress(
  element: HTMLElement
): Promise<() => Promise<unknown>> {
  const { cdp } = await import('vitest/browser');
  const session = cdp();
  const box = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame ? frame.width / window.innerWidth : 1;
  const point = {
    x: (frame?.left ?? 0) + (box.left + box.width / 2) * scale,
    y: (frame?.top ?? 0) + (box.top + box.height / 2) * scale,
  };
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
  const box = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame ? frame.width / window.innerWidth : 1;
  const point = {
    x: (frame?.left ?? 0) + (box.left + box.width / 2) * scale,
    y: (frame?.top ?? 0) + (box.top + box.height / 2) * scale,
  };
  for (const type of ['mousePressed', 'mouseReleased'] as const) {
    await cdp().send('Input.dispatchMouseEvent', {
      type,
      button: 'left',
      clickCount: 1,
      ...point,
    });
  }
}

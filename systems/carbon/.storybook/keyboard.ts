// Real keyboard input through the test runner. Storybook's `userEvent` sends
// synthetic events, which never repeat and ignore `inert`.

/**
 * Presses keys with real keyboard input, which the browser routes as a
 * person's. `{Enter>4}` holds Enter for three repeats, then releases it.
 */
export async function pressKeys(keys: string) {
  const { userEvent: realInput } = await import('vitest/browser');
  await realInput.keyboard(keys);
}

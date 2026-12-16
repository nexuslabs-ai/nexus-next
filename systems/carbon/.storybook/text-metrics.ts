// Measurements of rendered text, shared by the component stories.

/** The width of each rendered line of an element's text, top to bottom. */
export function lineWidths(element: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(element);
  const lines = new Map<number, { left: number; right: number }>();
  for (const rect of range.getClientRects()) {
    if (rect.width === 0) continue;
    const top = Math.round(rect.top);
    const line = lines.get(top) ?? { left: rect.left, right: rect.right };
    lines.set(top, {
      left: Math.min(line.left, rect.left),
      right: Math.max(line.right, rect.right),
    });
  }
  return [...lines.entries()]
    .sort(([a], [b]) => a - b)
    .map(([, line]) => line.right - line.left);
}

/** The width of `count` zeros in the element's font: `count` ch. */
export function chWidth(element: HTMLElement, count: number) {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) throw new Error('No 2D canvas context');
  context.font = getComputedStyle(element).font;
  return context.measureText('0'.repeat(count)).width;
}

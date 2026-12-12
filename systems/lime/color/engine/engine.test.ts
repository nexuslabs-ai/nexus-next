import { describe, expect, it } from 'vitest';

import { apcaLc, compositeOver, wcagRatio } from './measure.ts';
import { rampFromSeed, seedOklch } from './ramp.ts';

describe('Lime color engine', () => {
  it('builds an 11-step ladder from lightest to darkest', () => {
    const ramp = rampFromSeed('#e4f222');
    expect(Object.keys(ramp)).toHaveLength(11);
    expect(seedOklch(ramp['50']).l).toBeGreaterThan(seedOklch(ramp['950']).l);
  });
  it('measures APCA text contrast', () => {
    expect(apcaLc('#0f0f0d', '#ffffff')).toBeGreaterThan(100);
  });
  it('measures the WCAG ratio of Lime’s resting field edge', () => {
    expect(wcagRatio('#cfcdc6', '#ffffff')).toBeCloseTo(1.591, 3);
  });
  it('blends translucent layers over an opaque base', () => {
    expect(compositeOver('#000000', ['rgb(255 255 255 / 0.5)'])).toBe(
      '#808080'
    );
  });
});

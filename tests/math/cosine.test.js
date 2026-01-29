import { describe, it, expect } from 'vitest';
import { cosRadians, cosDegrees } from '../../src/math-core.js';
import fc from 'fast-check';

describe('cosine in radians (example-based tests)', () => {
  it('returns 1 for 0 radians', () => {
    expect(cosRadians(0)).toBe(1);
  });

  it('returns -1 for PI radians', () => {
    expect(cosRadians(Math.PI)).toBe(-1);
  });

  it('returns approximately 0 for PI/2 radians', () => {
    expect(cosRadians(Math.PI / 2)).toBeCloseTo(0, 15);
  });

  it('returns approximately 0.7 for PI/4 radians', () => {
    expect(cosRadians(Math.PI / 4)).toBeCloseTo(Math.sqrt(2) / 2, 10);
  });

  it('handles negative angles correctly', () => {
    expect(cosRadians(-Math.PI / 4)).toBeCloseTo(cosRadians(Math.PI / 4), 10);
  });

  it('handles large angles correctly', () => {
    expect(cosRadians(Math.PI * 2)).toBeCloseTo(1, 10);
  });
});

describe('cosine in degrees (example-based tests)', () => {
  it('returns 1 for 0 degrees', () => {
    expect(cosDegrees(0)).toBe(1);
  });

  it('returns approximately sqrt(3)/2 for 30 degrees', () => {
    expect(cosDegrees(30)).toBeCloseTo(Math.sqrt(3) / 2), 10;
  });

  it('returns approximately 0.5 for 60 degrees', () => {
    expect(cosDegrees(60)).toBeCloseTo(0.5, 10);
  });

  it('returns approximately 0 for 90 degrees', () => {
    expect(cosDegrees(90)).toBeCloseTo(0, 10);
  });

  it('returns approximately -1 for 180 degrees', () => {
    expect(cosDegrees(180)).toBeCloseTo(-1, 10);
  });

  it('returns approximately 0 for 270 degrees', () => {
    expect(cosDegrees(270)).toBeCloseTo(0, 10);
  });

  it('handles negative angles correctly', () => {
    expect(cosDegrees(-90)).toBeCloseTo(0, 10);
  });

  it('handles large angles correctly', () => {
    expect(cosDegrees(450)).toBeCloseTo(0, 10);
  });
});

describe('cosine in radians (property-based tests)', () => {
  it('always returns a value between -1 and 1', () => {
    fc.assert(
      fc.property(fc.double({ noNaN: true, noDefaultInfinity: true }), x => {
        expect(cosRadians(x)).toBeGreaterThanOrEqual(-1);
        expect(cosRadians(x)).toBeLessThanOrEqual(1);
      })
    );
  });

  it('is periodic with a period of 2*PI', () => {
    fc.assert(
      fc.property(fc.double({ min: -1000, max: 1000, noNaN: true, noDefaultInfinity: true }), x => {
        expect(cosRadians(x)).toBeCloseTo(cosRadians(x + 2 * Math.PI), 10);
      })
    );
  });

  it('is an even function', () => {
    fc.assert(
      fc.property(fc.double({ noNaN: true, noDefaultInfinity: true }), x => {
        expect(cosRadians(x)).toBeCloseTo(cosRadians(-x), 10);
      })
    );
  });
});

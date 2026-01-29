import { describe, it, expect } from 'vitest';
import { tanRadians, tanDegrees } from '../../src/math-core.js';
import fc from 'fast-check';

describe('tangent in radians (example-based tests)', () => {
  it('returns 0 for 0 radians', () => {
    expect(tanRadians(0)).toBe(0);
  });

  it('returns approximately 0 for PI radians', () => {
    expect(tanRadians(Math.PI)).toBeCloseTo(0, 10);
  });

  it('returns approximately sqrt(3) for PI/3 radians', () => {
    expect(tanRadians(Math.PI / 3)).toBeCloseTo(Math.sqrt(3), 5);
  });

  it('returns approximately 1 for PI/4 radians', () => {
    expect(tanRadians(Math.PI / 4)).toBeCloseTo(1, 10);
  });

  it('returns approximately 0.577 for PI/6 radians', () => {
    expect(tanRadians(Math.PI / 6)).toBeCloseTo(0.577, 3);
  });

  it('handles angles where tangent is undefined', () => {
    expect(tanRadians(Math.PI / 2)).toBeGreaterThan(1e10);
  });

  it('handles negative angles correctly', () => {
    expect(tanRadians(-Math.PI / 4)).toBeCloseTo(-1, 10);
  });

  it('handles large angles correctly (periodicity)', () => {
    expect(tanRadians(Math.PI / 4 + 2 * Math.PI)).toBeCloseTo(1, 10);
  });
});

describe('tangent in degrees (example-based tests)', () => {
  it('returns 0 for 0 degrees', () => {
    expect(tanDegrees(0)).toBe(0);
  });

  it('returns approximately 0.577 for 30 degrees', () => {
    expect(tanDegrees(30)).toBeCloseTo(0.577, 3);
  });

  it('returns approximately 1 for 45 degrees', () => {
    expect(tanDegrees(45)).toBeCloseTo(1, 10);
  });

  it('returns approximately -1 for 135 degrees', () => {
    expect(tanDegrees(135)).toBeCloseTo(-1, 10);
  });

  it('returns approximately 0 for 180 degrees', () => {
    expect(tanDegrees(180)).toBeCloseTo(0, 10);
  });

  it('handles negative angles correctly', () => {
    expect(tanDegrees(-45)).toBeCloseTo(-1, 10);
  });

  it('handles large angles correctly', () => {
    expect(tanDegrees(405)).toBeCloseTo(1, 10);
  });

  it('returns a very high number for angles close to 90 degrees', () => {
    expect(tanDegrees(89.999999999999)).toBeGreaterThan(10000000);
  });

  it('returns a very low number for angles slightly greater than 90 degrees', () => {
    expect(tanDegrees(90.000000000001)).toBeLessThan(-10000000);
  });
});

describe('tangent in radians (property-based tests)', () => {
  const isNearAsymptote = x => {
    const k = Math.round((x - Math.PI / 2) / Math.PI);
    const asymptote = Math.PI / 2 + k * Math.PI;
    return Math.abs(x - asymptote) < 1e-4;
  };

  it('is an odd function', () => {
    fc.assert(
      fc.property(fc.double({ noNaN: true, noDefaultInfinity: true }), x => {
        fc.pre(!isNearAsymptote(x));
        expect(tanRadians(-x)).toBeCloseTo(-tanRadians(x), 4);
      })
    );
  });

  it('is periodic with a period of PI within a safe domain', () => {
    fc.assert(
      fc.property(
        fc.double({ min: -Math.PI / 2 + 0.1, max: Math.PI / 2 - 0.1, noNaN: true, noDefaultInfinity: true }),
        x => {
          fc.pre(!isNearAsymptote(x));
          expect(tanRadians(x + Math.PI)).toBeCloseTo(tanRadians(x), 4);
        }
      )
    );
  });
});

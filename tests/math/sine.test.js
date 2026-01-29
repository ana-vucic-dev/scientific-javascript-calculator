import { describe, it, expect } from 'vitest';
import { sinRadians, sinDegrees } from '../../src/math-core.js';
import fc from 'fast-check';

describe('sine in radians (example-based tests)', () => {
  it('returns 0 for 0 radians', () => {
    expect(sinRadians(0)).toBe(0);
  });

  it('returns approximately 0 for PI radians', () => {
    expect(sinRadians(Math.PI)).toBeCloseTo(0, 10);
  });

  it('returns approximately 1 for PI/2 radians', () => {
    expect(sinRadians(Math.PI / 2)).toBeCloseTo(1, 10);
  });

  it('returns approximately -1 for 3*PI/2 radians', () => {
    expect(sinRadians((3 * Math.PI) / 2)).toBeCloseTo(-1, 10);
  });

  it('handles negative angles correctly', () => {
    expect(sinRadians(-Math.PI / 2)).toBeCloseTo(-1, 10);
    expect(sinRadians(-Math.PI)).toBeCloseTo(0, 10);
  });

  it('handles large angles (periodicity)', () => {
    expect(sinRadians(Math.PI / 2 + 2 * Math.PI)).toBeCloseTo(1, 10);
  });
});

describe('sine in degrees (example-based tests)', () => {
  it('returns 0 for 0 degrees', () => {
    expect(sinDegrees(0)).toBe(0);
  });

  it('returns approximately 0.5 for 30 degrees', () => {
    expect(sinDegrees(30)).toBeCloseTo(0.5, 10);
  });

  it('returns approximately 1 for 90 degrees', () => {
    expect(sinDegrees(90)).toBeCloseTo(1, 10);
  });

  it('returns approximately 0 for 180 degrees', () => {
    expect(sinDegrees(180)).toBeCloseTo(0, 10);
  });

  it('returns approximately -1 for 270 degrees', () => {
    expect(sinDegrees(270)).toBeCloseTo(-1, 10);
  });

  it('handles negative angles correctly', () => {
    expect(sinDegrees(-90)).toBeCloseTo(-1, 10);
  });

  it('handles angles greater than 360 degrees', () => {
    expect(sinDegrees(450)).toBeCloseTo(1, 10);
  });
});

describe('sine in radians (property-based tests)', () => {
  it('always returns a value between -1 and 1', () => {
    fc.assert(
      fc.property(fc.double({ noNaN: true, noDefaultInfinity: true }), x => {
        expect(sinRadians(x)).toBeGreaterThanOrEqual(-1);
        expect(sinRadians(x)).toBeLessThanOrEqual(1);
      })
    );
  });

  it('is periodic with a period of 2*PI', () => {
    fc.assert(
      fc.property(fc.double({ min: -1000, max: 1000, noNaN: true, noDefaultInfinity: true }), x => {
        expect(sinRadians(x)).toBeCloseTo(sinRadians(x + 2 * Math.PI), 10);
      })
    );
  });

  it('is an odd function', () => {
    fc.assert(
      fc.property(fc.double({ noNaN: true, noDefaultInfinity: true }), x => {
        expect(sinRadians(-x)).toBeCloseTo(-sinRadians(x), 10);
      })
    );
  });
});

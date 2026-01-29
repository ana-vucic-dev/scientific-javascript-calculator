import { describe, it, expect } from 'vitest';
import { atanRadians, atanDegrees } from '../../src/math-core.js';
import fc from 'fast-check';

describe('inverse tangent (arctangent) in radians (example-based tests)', () => {
  it('returns 0 for 0 radians', () => {
    expect(atanRadians(0)).toBe(0);
  });

  it('returns approximately PI/4 for 1 radian', () => {
    expect(atanRadians(1)).toBeCloseTo(Math.PI / 4);
  });

  it('returns approximately -PI/4 for -1 radian', () => {
    expect(atanRadians(-1)).toBeCloseTo(-Math.PI / 4);
  });

  it('returns approximately PI/3 for sqrt(3)', () => {
    expect(atanRadians(Math.sqrt(3))).toBeCloseTo(Math.PI / 3);
  });

  it('returns approximately PI/2 when input approaches positive infinity', () => {
    expect(atanRadians(1354684684)).toBeCloseTo(Math.PI / 2);
  });

  it('returns approximately PI/2 when input approaches negative infinity', () => {
    expect(atanRadians(-1354684684)).toBeCloseTo(-Math.PI / 2);
  });
});

describe('inverse tangent (arctangent) in degrees (example-based tests)', () => {
  it('returns 0 degrees for 0', () => {
    expect(atanDegrees(0)).toBe(0);
  });

  it('returns 45 degrees for 1', () => {
    expect(atanDegrees(1)).toBeCloseTo(45);
  });

  it('returns -45 degrees for -1', () => {
    expect(atanDegrees(-1)).toBeCloseTo(-45);
  });

  it('returns approximately 90 degrees when input approaches positive infinity', () => {
    expect(atanDegrees(Number.MAX_VALUE)).toBeCloseTo(90);
  });

  it('returns approximately 90 degrees when input approaches negative infinity', () => {
    expect(atanDegrees(-Number.MAX_VALUE)).toBeCloseTo(-90);
  });

  it('returns approximately 68.2 degrees for 2.5', () => {
    expect(atanDegrees(2.5)).toBeCloseTo(68.1985905);
  });
});

describe('arctangent in radians (property-based tests)', () => {
  it('always returns a value between -PI/2 and PI/2', () => {
    fc.assert(
      fc.property(fc.double({ noNaN: true, noDefaultInfinity: true }), x => {
        expect(atanRadians(x)).toBeGreaterThanOrEqual(-Math.PI / 2);
        expect(atanRadians(x)).toBeLessThanOrEqual(Math.PI / 2);
      })
    );
  });

  it('is an odd function', () => {
    fc.assert(
      fc.property(fc.double({ noNaN: true, noDefaultInfinity: true }), x => {
        expect(atanRadians(-x)).toBeCloseTo(-atanRadians(x), 10);
      })
    );
  });

  it('returns positive values for positive inputs', () => {
    fc.assert(
      fc.property(fc.double({ noNaN: true, noDefaultInfinity: true, min: 0 }), x => {
        expect(atanRadians(x)).toBeGreaterThanOrEqual(0);
      })
    );
  });
});

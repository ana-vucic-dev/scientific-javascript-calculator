import { describe, it, expect } from 'vitest';
import { acosRadians, acosDegrees } from '../../src/math-core.js';
import { arccosine } from '../../src/math.js';
import fc from 'fast-check';

describe('arccosine (inverse sine) in radians (example-based tests)', () => {
  it('returns PI/2 for 0 radians', () => {
    expect(acosRadians(0)).toBeCloseTo(Math.PI / 2);
  });

  it('returns 0 for 1 radian', () => {
    expect(acosRadians(1)).toBeCloseTo(0);
  });

  it('returns PI for -1 radian', () => {
    expect(acosRadians(-1)).toBeCloseTo(Math.PI);
  });

  it('returns PI/3 for 0.5 radians', () => {
    expect(acosRadians(0.5)).toBeCloseTo(Math.PI / 3);
  });

  it('returns (2*PI)/3 for -0.5 radians', () => {
    expect(acosRadians(-0.5)).toBeCloseTo((2 * Math.PI) / 3);
  });
});

describe('arccosine in degrees (example-based tests)', () => {
  it('returns 90 degrees for 0', () => {
    expect(acosDegrees(0)).toBe(90);
  });

  it('returns 0 degrees for 1', () => {
    expect(acosDegrees(1)).toBe(0);
  });

  it('returns 180 degrees for -1', () => {
    expect(acosDegrees(-1)).toBe(180);
  });

  it('returns approximately 60 degrees for 0.5', () => {
    expect(acosDegrees(0.5)).toBeCloseTo(60, 5);
  });

  it('returns approximately 45 degrees for 0.707106781', () => {
    expect(acosDegrees(0.707106781)).toBeCloseTo(45, 5);
  });
});

describe('arccosine in radians (property-based tests)', () => {
  it('always returns a value between 0 and PI within the valid domain', () => {
    fc.assert(
      fc.property(fc.double({ min: -1, max: 1, noNaN: true, noDefaultInfinity: true }), x => {
        expect(acosRadians(x)).toBeGreaterThanOrEqual(0);
        expect(acosRadians(x)).toBeLessThanOrEqual(Math.PI);
      })
    );
  });

  it('returns the inverse cosine of a number within the valid domain', () => {
    fc.assert(
      fc.property(fc.double({ min: -1, max: 1, noNaN: true, noDefaultInfinity: true }), x => {
        expect(Math.cos(acosRadians(x))).toBeCloseTo(x, 10);
      })
    );
  });
});

describe('arccosine domain validation', () => {
  it('returns a domain error for values less than -1', () => {
    expect(arccosine(-1.0001)).toMatchObject({ kind: 'domain-error' });
  });

  it('returns a domain error for values greater than 1', () => {
    expect(arccosine(1.0001)).toMatchObject({ kind: 'domain-error' });
  });

  it('accepts boundary values', () => {
    expect(arccosine(-1)).not.toMatchObject({ kind: 'domain-error' });
    expect(typeof arccosine(-1)).toBe('number');

    expect(arccosine(1)).not.toMatchObject({ kind: 'domain-error' });
    expect(typeof arccosine(1)).toBe('number');
  });
});

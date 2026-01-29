import { describe, it, expect } from 'vitest';
import { asinRadians, asinDegrees } from '../../src/math-core.js';
import { arcsine } from '../../src/math.js';
import fc from 'fast-check';

describe('arcsine (inverse sine) in radians (example-based tests)', () => {
  it('returns 0 for 0 radians', () => {
    expect(asinRadians(0)).toBe(0);
  });

  it('returns PI/2 for 1 radian', () => {
    expect(asinRadians(1)).toBeCloseTo(Math.PI / 2);
  });

  it('returns -PI/2 for -1 radian', () => {
    expect(asinRadians(-1)).toBeCloseTo(-Math.PI / 2);
  });

  it('returns PI/6 for 0.5 radians', () => {
    expect(asinRadians(0.5)).toBeCloseTo(Math.PI / 6);
  });

  it('handles small positive values correctly', () => {
    expect(asinRadians(0.1)).toBeCloseTo(0.1001674221);
  });

  it('handles small negative values correctly', () => {
    expect(asinRadians(-0.1)).toBeCloseTo(-0.1001674221);
  });

  it('handles angles close to 1 correctly', () => {
    expect(asinRadians(0.999)).toBeCloseTo(1.52607);
  });

  it('handles angles close to -1 correctly', () => {
    expect(asinRadians(-0.999)).toBeCloseTo(-1.52607);
  });
});

describe('arcsine in degrees (example-based tests)', () => {
  it('returns 0 degrees for 0', () => {
    expect(asinDegrees(0)).toBe(0);
  });

  it('returns 30 degrees for 0.5', () => {
    expect(asinDegrees(0.5)).toBeCloseTo(30, 5);
  });

  it('returns 90 degrees for 1', () => {
    expect(asinDegrees(1)).toBeCloseTo(90, 5);
  });

  it('handles valid negative angles correctly', () => {
    expect(asinDegrees(-1)).toBeCloseTo(-90, 5);
  });

  it('handles angles close to 1 correctly', () => {
    expect(asinDegrees(0.999)).toBeCloseTo(87.437, 3);
  });

  it('handles angles close to -1 correctly', () => {
    expect(asinDegrees(-0.999)).toBeCloseTo(-87.437, 3);
  });

  it('returns approximately 45 degrees for sqrt(2)/2', () => {
    expect(asinDegrees(Math.sqrt(2) / 2)).toBeCloseTo(45, 5);
  });
});

describe('arcsine in radians (property-based tests)', () => {
  it('always returns a value between -PI/2 and PI/2 within the valid domain', () => {
    fc.assert(
      fc.property(fc.double({ min: -1, max: 1, noNaN: true, noDefaultInfinity: true }), x => {
        expect(asinRadians(x)).toBeGreaterThanOrEqual(-Math.PI / 2);
        expect(asinRadians(x)).toBeLessThanOrEqual(Math.PI / 2);
      })
    );
  });

  it('returns the inverse sine of a number within the valid domain', () => {
    fc.assert(
      fc.property(fc.double({ min: -1, max: 1, noNaN: true, noDefaultInfinity: true }), x => {
        expect(Math.sin(asinRadians(x))).toBeCloseTo(x, 10);
      })
    );
  });
});

describe('arcsine domain validation', () => {
  it('returns a domain error for values less than -1', () => {
    expect(arcsine(-1.0001)).toMatchObject({ kind: 'domain-error' });
  });

  it('returns a domain error for values greater than 1', () => {
    expect(arcsine(1.0001)).toMatchObject({ kind: 'domain-error' });
  });

  it('accepts boundary values', () => {
    expect(arcsine(-1)).not.toMatchObject({ kind: 'domain-error' });
    expect(typeof arcsine(-1)).toBe('number');

    expect(arcsine(1)).not.toMatchObject({ kind: 'domain-error' });
    expect(typeof arcsine(1)).toBe('number');
  });
});

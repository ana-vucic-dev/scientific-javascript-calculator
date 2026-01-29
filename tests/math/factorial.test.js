import { describe, it, expect } from 'vitest';
import { factorial } from '../../src/math.js';
import fc from 'fast-check';

describe('factorial function (example-based tests)', () => {
  it('returns 1 for a factorial of 0', () => {
    expect(factorial(0)).toBe(1);
  });

  it('returns 1 for a factorial of 1', () => {
    expect(factorial(1)).toBe(1);
  });

  it('returns the correct factorial for positive integers', () => {
    expect(factorial(4)).toBe(24);
    expect(factorial(5)).toBe(120);
    expect(factorial(10)).toBe(3628800);
  });

  it('returns a domain error for negative integers', () => {
    expect(factorial(-1)).toMatchObject({ kind: 'domain-error' });
  });

  it('returns a domain error for decimal numbers', () => {
    expect(factorial(2.3)).toMatchObject({ kind: 'domain-error' });
  });

  it('returns a domain error for negative decimal numbers', () => {
    expect(factorial(-3.5)).toMatchObject({ kind: 'domain-error' });
  });
});

describe('factorial function (property-based tests)', () => {
  it('correctly evaluates factorial properties', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 10 }), num => {
        expect(factorial(num + 1)).toBe((num + 1) * factorial(num));
      })
    );
  });
});

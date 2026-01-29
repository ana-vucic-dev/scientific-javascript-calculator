import { describe, it, expect } from 'vitest';
import { naturalLogarithm } from '../../src/math.js';

describe('natural logarithm (base e) function', () => {
  it('handles positive integers correctly', () => {
    expect(naturalLogarithm(Math.E)).toBeCloseTo(1);
  });

  it('returns a domain error for an input of 0', () => {
    expect(naturalLogarithm(0)).toMatchObject({ kind: 'domain-error' });
  });

  it('returns a domain error for negative integers', () => {
    expect(naturalLogarithm(-1)).toMatchObject({ kind: 'domain-error' });
  });
});

import { describe, it, expect } from 'vitest';
import { logarithm } from '../../src/math.js';

describe('logarithm (base 10) function', () => {
  it('handles positive integers correctly', () => {
    expect(logarithm(100)).toBe(2);
  });

  it('returns a domain error for an input of 0', () => {
    expect(logarithm(0)).toMatchObject({ kind: 'domain-error' });
  });

  it('returns a domain error for negative integers', () => {
    expect(logarithm(-5)).toMatchObject({ kind: 'domain-error' });
  });
});

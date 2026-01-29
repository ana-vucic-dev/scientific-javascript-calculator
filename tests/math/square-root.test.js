import { describe, it, expect } from 'vitest';
import { squareRoot } from '../../src/math.js';

describe('square root function', () => {
  it('handles positive integers correctly', () => {
    expect(squareRoot(25)).toBe(5);
  });

  it('returns a domain error for negative integers', () => {
    expect(squareRoot(-25)).toMatchObject({ kind: 'domain-error' });
  });
});

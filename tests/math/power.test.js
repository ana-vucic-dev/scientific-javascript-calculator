import { describe, it, expect } from 'vitest';
import { power } from '../../src/math.js';

describe('power (exponentiation) function', () => {
  it('computes power for a positive base and exponent', () => {
    expect(power(2, 3)).toBe(8);
  });

  it('computes power for a positive base with a fractional exponent', () => {
    expect(power(4, 0.5)).toBe(2);
  });

  it('computes power for a negative base with an integer exponent', () => {
    expect(power(-2, 3)).toBe(-8);
  });
});

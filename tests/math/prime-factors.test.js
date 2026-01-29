import { describe, it, expect } from 'vitest';
import { primeFactors } from '../../src/math-core.js';

describe('prime factorization', () => {
  it('returns 0 for 0', () => {
    expect(primeFactors(0)).toEqual('0');
  });

  it('returns 1 for 1', () => {
    expect(primeFactors(1)).toEqual('1');
  });

  it('returns 2 for 2', () => {
    expect(primeFactors(2)).toEqual('2');
  });

  it('returns 3 for 3', () => {
    expect(primeFactors(3)).toEqual('3');
  });

  it('factorizes 6 correctly', () => {
    expect(primeFactors(6)).toEqual('2 × 3');
  });

  it('factorizes 8 correctly', () => {
    expect(primeFactors(8)).toEqual('2 × 2 × 2');
  });

  it('factorizes 60 correctly', () => {
    expect(primeFactors(60)).toEqual('2 × 2 × 3 × 5');
  });

  it('factorizes 105 correctly', () => {
    expect(primeFactors(105)).toEqual('3 × 5 × 7');
  });

  it('factorizes 858 correctly', () => {
    expect(primeFactors(858)).toEqual('2 × 3 × 11 × 13');
  });

  it('handles prime numbers correctly', () => {
    expect(primeFactors(13)).toEqual('13');
    expect(primeFactors(101)).toEqual('101');
  });
});

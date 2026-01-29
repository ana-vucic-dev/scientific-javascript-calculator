import { describe, it, expect } from 'vitest';
import { isValidTransition, needsImplicitMultiplication } from '../../src/transitions.js';

const allow = (from, to) => expect(isValidTransition(from, to)).toBe(true);
const disallow = (from, to) => expect(isValidTransition(from, to)).toBe(false);

describe('start-state input transition rules', () => {
  it('allows starting with a unary minus (binaryMinus category before parsing)', () => {
    allow('start', 'binaryMinus');
  });

  it('allows starting with a prefix function', () => {
    allow('start', 'prefix');
  });

  it('allows starting with an opening parenthesis', () => {
    allow('start', 'openingParen');
  });

  it('allows starting with a number or constant', () => {
    allow('start', 'number');
    allow('start', 'constant');
  });

  it('disallows starting with a binary operator', () => {
    disallow('start', 'binary');
  });

  it('disallows starting with a postfix function', () => {
    disallow('start', 'postfix');
  });

  it('disallows starting with a closing parenthesis', () => {
    disallow('start', 'closingParen');
  });
});

describe('number and constant rules', () => {
  it('allows consecutive numbers', () => {
    allow('number', 'number');
  });

  it('allows numbers before and after constants', () => {
    allow('number', 'constant');
    allow('constant', 'number');
  });

  it('allows a binary operator after a number or constant', () => {
    allow('number', 'binary');
    allow('constant', 'binary');
  });

  it('allows a function after a number or constant', () => {
    allow('number', 'prefix');
    allow('number', 'postfix');
    allow('constant', 'prefix');
    allow('constant', 'postfix');
  });

  it('disallows consecutive constants', () => {
    disallow('constant', 'constant');
  });
});

describe('operator rules', () => {
  it('allows a unary minus after a binary operator', () => {
    allow('binary', 'binaryMinus');
  });

  it('allows a number or constant after an operator', () => {
    allow('binary', 'number');
    allow('binary', 'constant');
    allow('binaryMinus', 'number');
    allow('binaryMinus', 'constant');
  });

  it('disallows consecutive binary operators', () => {
    disallow('binary', 'binary');
  });
});

describe('function rules', () => {
  it('allows a unary minus before a prefix function', () => {
    allow('binaryMinus', 'prefix');
  });

  it('allows a unary minus after a prefix function', () => {
    allow('prefix', 'binaryMinus');
  });

  it('allows a number or constant after a prefix function', () => {
    allow('prefix', 'number');
    allow('prefix', 'constant');
  });

  it('allows a binary operator after a postfix function', () => {
    allow('postfix', 'binary');
  });

  it('disallows a binary operator after a prefix function', () => {
    disallow('prefix', 'binary');
  });

  it('disallows a postfix function after a prefix function', () => {
    disallow('prefix', 'postfix');
  });

  it('disallows a prefix function after a postfix function', () => {
    disallow('postfix', 'prefix');
  });

  it('disallows a number or constant after a postfix function', () => {
    disallow('postfix', 'number');
    disallow('postfix', 'constant');
  });
});

describe('parentheses rules', () => {
  it('allows parentheses after numbers and constants', () => {
    allow('number', 'openingParen');
    allow('number', 'closingParen');
    allow('constant', 'openingParen');
    allow('constant', 'closingParen');
  });

  it('allows an opening parenthesis after an operator', () => {
    allow('binary', 'openingParen');
    allow('binaryMinus', 'openingParen');
  });

  it('allows an opening parenthesis after a function', () => {
    allow('prefix', 'openingParen');
    allow('postfix', 'openingParen');
  });

  it('allows consecutive opening parentheses', () => {
    allow('openingParen', 'openingParen');
  });

  it('allows consecutive closing parentheses', () => {
    allow('closingParen', 'closingParen');
  });

  it('allows an operator after a closing parenthesis', () => {
    allow('closingParen', 'binary');
  });

  it('allows a prefix or postfix function after a closing parenthesis', () => {
    allow('closingParen', 'prefix');
    allow('closingParen', 'postfix');
  });

  it('allows a closing parenthesis after a postfix function', () => {
    allow('postfix', 'closingParen');
  });

  it('allows an opening parenthesis after a closing parenthesis', () => {
    allow('closingParen', 'openingParen');
  });

  it('disallows a closing parenthesis after an empty prefix function', () => {
    disallow('prefix', 'closingParen');
  });

  it('disallows a closing parenthesis after an opening parenthesis', () => {
    disallow('openingParen', 'closingParen');
  });

  it('disallows a closing parenthesis after an operator', () => {
    disallow('binary', 'closingParen');
    disallow('binaryMinus', 'closingParen');
  });
});

describe('implicit multiplication rules', () => {
  it('requires multiplication between a number or constant and an opening parentheses', () => {
    expect(needsImplicitMultiplication('number', 'openingParen')).toBe(true);
    expect(needsImplicitMultiplication('constant', 'openingParen')).toBe(true);
  });

  it('requires multiplication between a number and a constant', () => {
    expect(needsImplicitMultiplication('number', 'constant')).toBe(true);
  });

  it('requires multiplication between a number or constant and a prefix function', () => {
    expect(needsImplicitMultiplication('number', 'prefix')).toBe(true);
    expect(needsImplicitMultiplication('constant', 'prefix')).toBe(true);
  });

  it('requires multiplication between a postfix function and an opening parenthesis', () => {
    expect(needsImplicitMultiplication('postfix', 'openingParen')).toBe(true);
  });

  it('requires multiplication between a closing parenthesis and a prefix function', () => {
    expect(needsImplicitMultiplication('closingParen', 'prefix')).toBe(true);
  });

  it('requires multiplication between a closing and an opening parenthesis', () => {
    expect(needsImplicitMultiplication('closingParen', 'openingParen')).toBe(true);
  });

  it('does not require multiplication between an operator and a number', () => {
    expect(needsImplicitMultiplication('binary', 'number')).toBe(false);
  });

  it('does not require multiplication between an opening parenthesis and a number', () => {
    expect(needsImplicitMultiplication('openingParen', 'number')).toBe(false);
  });

  it('return false for unknown transitions', () => {
    expect(needsImplicitMultiplication('binary', 'binary')).toBe(false);
  });
});

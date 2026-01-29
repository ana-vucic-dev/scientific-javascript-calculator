import { describe, it, expect, beforeEach } from 'vitest';
import { append, needsImplicitMultiplication } from '../../src/transitions';
import { getExpression, setExpression } from '../../src/display.js';

describe('implicit multiplication integration and automatic parentheses', () => {
  beforeEach(() => {
    setExpression('');
  });

  it('inserts an opening parenthesis after a prefix function', () => {
    append('ln', 'prefix');
    expect(getExpression()).toEqual('ln(');
  });

  it('inserts × between a number and an opening parentheses', () => {
    append('2', 'number');

    if (needsImplicitMultiplication('number', 'openingParen')) {
      append('×', 'binary');
    }

    append('(', 'openingParen');
    expect(getExpression()).toBe('2 × (');
  });

  it('inserts × between a number and a constant', () => {
    append('2', 'number');

    if (needsImplicitMultiplication('number', 'constant')) {
      append('×', 'binary');
    }

    append('π', 'constant');
    expect(getExpression()).toBe('2 × π');
  });

  it('inserts × between a number and a prefix function', () => {
    append('5', 'number');

    if (needsImplicitMultiplication('number', 'prefix')) {
      append('×', 'binary');
    }

    append('log', 'prefix');
    expect(getExpression()).toEqual('5 × log(');
  });

  it('inserts × between a closing parenthesis and a prefix function', () => {
    append('(', 'openingParen');
    append('3', 'number');
    append(')', 'closingParen');

    if (needsImplicitMultiplication('closingParen', 'prefix')) {
      append('×', 'binary');
    }

    append('sin', 'prefix');
    expect(getExpression()).toEqual('(3) × sin(');
  });

  it('inserts × between a closing and an opening parenthesis', () => {
    append('(', 'openingParen');
    append('2', 'number');
    append('+', 'binary');
    append('3', 'number');
    append(')', 'closingParen');

    if (needsImplicitMultiplication('closingParen', 'openingParen')) {
      append('×', 'binary');
    }

    append('(', 'openingParen');
    expect(getExpression()).toEqual('(2 + 3) × (');
  });
});

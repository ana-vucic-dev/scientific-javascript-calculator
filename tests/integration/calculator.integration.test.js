import { describe, it, expect } from 'vitest';
import { evaluateExpression } from '../helpers/evaluate-expression.js';
import { getExpression, setAngleMode, setExpression } from '../../src/display.js';

describe('calculator integration', () => {
  it('evaluates a real-world expression correctly', () => {
    expect(evaluateExpression('3×sin(30)+√(16)-2^3')).toBeCloseTo(-2.5);
  });

  it('handles nested functions and constants', () => {
    expect(evaluateExpression('π×cos(0)+ln(e)')).toBeCloseTo(Math.PI + 1);
  });

  it('recomputes the result when switching between Deg and Rad modes', () => {
    setAngleMode('Deg');
    const degResult = evaluateExpression('sin(90)');

    setAngleMode('Rad');
    const radResult = evaluateExpression('sin(90)');

    expect(degResult).not.toBe(radResult);
  });

  it('shows an error message for out-of-range arcsine inputs', () => {
    expect(evaluateExpression('asin(2)')).toMatchObject({
      kind: 'domain-error',
      message: 'Arcsine input out of range [-1, 1]'
    });
  });

  it('shows an error message for out-of-range arccosine inputs', () => {
    expect(evaluateExpression('acos(3)')).toMatchObject({
      kind: 'domain-error',
      message: 'Arccosine input out of range [-1, 1]'
    });
  });

  it('short-circuits an evaluation on division by zero', () => {
    expect(evaluateExpression('5 ÷ 0 + 2')).toMatchObject({
      kind: 'domain-error'
    });
  });

  it('shows an error message when raising a negative base to the power of a fractional exponent', () => {
    expect(evaluateExpression('(-2) ^ 0.5')).toMatchObject({
      kind: 'domain-error'
    });
  });

  it('shows an error message when raising a negative base to the power of a non-integer exponent', () => {
    expect(evaluateExpression('(-2) ^ (1 ÷ 8)')).toMatchObject({
      kind: 'domain-error'
    });
  });

  it('shows an error message for incomplete input', () => {
    expect(evaluateExpression('2 +')).toMatchObject({
      kind: 'invalid-expression',
      message: 'Incomplete expression'
    });
  });

  it('shows an error message for empty prefix functions', () => {
    expect(evaluateExpression('5 + sin(')).toMatchObject({
      kind: 'invalid-expression',
      message: 'Incomplete expression'
    });
  });

  it('auto-closes unclosed parentheses before evaluation', () => {
    setExpression('(-2) ^ (0.5');
    const result = evaluateExpression(getExpression());
    expect(result.kind).toBe('domain-error');
  });
});

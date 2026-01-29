import { describe, it, expect } from 'vitest';
import { tokenize } from '../../src/parser.js';
import { evaluateExpression } from '../helpers/evaluate-expression.js';
import { setAngleMode } from '../../src/display.js';

describe('expression parser', () => {
  it('tokenizes a simple expression', () => {
    const tokens = tokenize('2+3');
    expect(tokens.map(token => token.value)).toEqual(['2', '+', '3']);
  });

  it('evaluates basic addition', () => {
    expect(evaluateExpression('2+3')).toBe(5);
  });

  it('handles operator precedence', () => {
    expect(evaluateExpression('2+3×4')).toBe(14);
  });

  it('handles parentheses', () => {
    expect(evaluateExpression('(2+3)×4')).toBe(20);
  });

  it('handles a unary minus', () => {
    expect(evaluateExpression('-3+5')).toBe(2);
  });

  it('handles a unary minus before an opening parenthesis', () => {
    expect(evaluateExpression('-(3+5)')).toBe(-8);
  });

  it('handles a unary minus after an opening parenthesis', () => {
    expect(evaluateExpression('2+(-3+5)')).toBe(4);
  });

  it('handles chained functions', () => {
    setAngleMode('Rad');
    expect(evaluateExpression('sin(cos(0))')).toBeCloseTo(Math.sin(Math.cos(0)));
  });

  it('handles chained functions with arithmetic operations', () => {
    setAngleMode('Rad');
    expect(evaluateExpression('2×sin(cos(0))+3')).toBeCloseTo(2 * Math.sin(Math.cos(0)) + 3, 10);
  });

  it('handles nested mixed functions', () => {
    setAngleMode('Deg');
    expect(evaluateExpression('√(sin(1)^2 + cos(1)^2)')).toBeCloseTo(1.008);
  });

  it('evaluates trigonometric expressions in radians', () => {
    setAngleMode('Rad');
    expect(evaluateExpression('sin(π/2)')).toBe(1);
  });

  it('evaluates trigonometric expressions in degrees', () => {
    setAngleMode('Deg');
    expect(evaluateExpression('sin(90)')).toBe(1);
  });
});

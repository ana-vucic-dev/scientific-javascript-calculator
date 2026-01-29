import { describe, it, expect } from 'vitest';
import { evaluateExpression } from '../helpers/evaluate-expression.js';
import { setAngleMode } from '../../src/display.js';

describe('calculator golden expressions (radians)', () => {
  it('evaluates a complex mixed expression', () => {
    setAngleMode('Rad');
    expect(evaluateExpression('e+2×π-sin(1)+2^3×ln(4)-5-7.25')).toBeCloseTo(7);
  });

  it('evaluates a very complex expression', () => {
    expect(evaluateExpression('-2×3+3!+π-log(10)+2²-(.5×8)÷2+√(30.1-4.9)+∛(27)-0.161552813')).toBeCloseTo(12, 5);
  });

  it('handles deeply nested functions and a unary minus correctly', () => {
    setAngleMode('Rad');
    expect(evaluateExpression('3×π×-4÷6×log(8÷2)-e²+-7×√(5×sin(-1+cos(1))+9)+32.4')).toBeCloseTo(2.999);
  });
});

describe('calculator golden expressions (degrees)', () => {
  it('evaluates a complex mixed expression', () => {
    setAngleMode('Deg');
    expect(evaluateExpression('e+2×π-sin(1)+2^3×ln(4)-5-7.25')).toBeCloseTo(7.824);
  });

  it('handles deeply nested functions and a unary minus correctly', () => {
    setAngleMode('Deg');
    expect(evaluateExpression('3×π×-4÷6×log(8÷2)-e²+-7×√(5×sin(-1+cos(1))+9)+32.4')).toBeCloseTo(0.228);
  });

  it('handles trigonometric expressions correctly', () => {
    setAngleMode('Deg');
    expect(evaluateExpression('sin(30)+cos(60)+tan(45)')).toBe(2);
  });

  it('handles nested trigonometric expressions correctly', () => {
    setAngleMode('Deg');
    expect(evaluateExpression('sin(30+cos(60)×30)')).toBeCloseTo(0.707);
  });
});

import { getAngleMode } from './display.js';
import {
  factorialCore,
  squareRootCore,
  logCore,
  lnCore,
  powerCore,
  sinDegrees,
  sinRadians,
  cosDegrees,
  cosRadians,
  tanDegrees,
  tanRadians,
  asinDegrees,
  asinRadians,
  acosDegrees,
  acosRadians,
  atanDegrees,
  atanRadians
} from './math-core.js';

export function handleDivisionByZero() {
  return {
    kind: 'domain-error',
    message: 'Cannot divide by zero'
  };
}

export function factorial(num) {
  if (!Number.isInteger(num)) {
    return {
      kind: 'domain-error',
      message: 'Factorial needs a whole number'
    };
  }

  if (num < 0) {
    return {
      kind: 'domain-error',
      message: 'Factorial needs a non-negative number'
    };
  }

  return factorialCore(num);
}

export function squareRoot(x) {
  if (x < 0) {
    return {
      kind: 'domain-error',
      message: 'Square root needs a non-negative number'
    };
  }
  return squareRootCore(x);
}

export function logarithm(x) {
  if (x <= 0) {
    return {
      kind: 'domain-error',
      message: 'Logarithm needs a positive number'
    };
  }
  return logCore(x);
}

export function naturalLogarithm(x) {
  if (x <= 0) {
    return {
      kind: 'domain-error',
      message: 'Natural logarithm needs a positive number'
    };
  }
  return lnCore(x);
}

export function power(base, exponent) {
  if (base < 0 && !Number.isInteger(exponent)) {
    return {
      kind: 'domain-error',
      message: 'Negative base requires an integer exponent'
    };
  }
  return powerCore(base, exponent);
}

export function sine(x) {
  return getAngleMode() === 'Deg' ? sinDegrees(x) : sinRadians(x);
}

export function cosine(x) {
  return getAngleMode() === 'Deg' ? cosDegrees(x) : cosRadians(x);
}

export function tangent(x) {
  return getAngleMode() === 'Deg' ? tanDegrees(x) : tanRadians(x);
}

export function arcsine(x) {
  if (x < -1 || x > 1) {
    return {
      kind: 'domain-error',
      message: 'Arcsine input out of range [-1, 1]'
    };
  } else {
    return getAngleMode() === 'Deg' ? asinDegrees(x) : asinRadians(x);
  }
}

export function arccosine(x) {
  if (x < -1 || x > 1) {
    return {
      kind: 'domain-error',
      message: 'Arccosine input out of range [-1, 1]'
    };
  } else {
    return getAngleMode() === 'Deg' ? acosDegrees(x) : acosRadians(x);
  }
}

export function arctangent(x) {
  return getAngleMode() === 'Deg' ? atanDegrees(x) : atanRadians(x);
}

export function factorialCore(num) {
  let result = 1;

  for (let i = 2; i <= num; i++) {
    result *= i;
  }

  return result;
}

/**
 * Factorizes a positive integer into its prime factors.
 *
 * Returns a formatted string with factors joined by ` x `
 * so the result can be reused as a valid calculator expression.
 *
 * Example:
 * ```
 * 12 ➝ "2 x 2 x 3"
 * ```
 * Assumes `num` is a non-prime positive integer.
 */
export function primeFactors(num) {
  if (num <= 3) return num.toString();

  const factors = [];
  let divisor = 2;

  while (num % divisor === 0) {
    factors.push(divisor);
    num /= divisor;
  }

  divisor = 3;
  while (num > 1) {
    if (num % divisor === 0) {
      factors.push(divisor);
      num /= divisor;
    } else {
      divisor += 2;
    }
  }

  return factors.join(' × ');
}

export function squareRootCore(x) {
  if (x < 0) return NaN;

  return Math.sqrt(x);
}

export function logCore(x) {
  return Math.log10(x);
}

export function lnCore(x) {
  return Math.log(x);
}

export function powerCore(base, exponent) {
  return Math.pow(base, exponent);
}

export function degreesToRadians(degrees) {
  return degrees * (Math.PI / 180);
}

export function radiansToDegrees(radians) {
  return radians * (180 / Math.PI);
}

export function sinRadians(radians) {
  return Math.sin(radians);
}

export function cosRadians(radians) {
  return Math.cos(radians);
}

export function tanRadians(radians) {
  return Math.tan(radians);
}

export function sinDegrees(degrees) {
  return Math.sin(degreesToRadians(degrees));
}

export function cosDegrees(degrees) {
  return Math.cos(degreesToRadians(degrees));
}

export function tanDegrees(degrees) {
  return Math.tan(degreesToRadians(degrees));
}

export function asinRadians(ratio) {
  return Math.asin(ratio);
}

export function acosRadians(ratio) {
  return Math.acos(ratio);
}

export function atanRadians(ratio) {
  return Math.atan(ratio);
}

export function asinDegrees(ratio) {
  return radiansToDegrees(Math.asin(ratio));
}

export function acosDegrees(ratio) {
  return radiansToDegrees(Math.acos(ratio));
}

export function atanDegrees(ratio) {
  return radiansToDegrees(Math.atan(ratio));
}

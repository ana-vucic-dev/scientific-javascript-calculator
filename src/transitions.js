/**
 * Input transition validation logic.
 *
 * Enforces valid calculator input sequences
 * using a token-based state machine,
 * preventing invalid expressions before parsing.
 */

import { getExpression, setExpression, getUnclosedParens, setUnclosedParens } from './display.js';
import { prefixFunctions, postfixFunctions, binaryOperators, constants } from './constants.js';

/**
 * Classifies a character into an input category
 * used by the transition validation state machine.
 */
export function getInputType(value) {
  if (prefixFunctions.includes(value)) return 'prefix';
  if (/\d/.test(value) || value === '.') return 'number';
  if (postfixFunctions.includes(value)) return 'postfix';
  if (value === '-') return 'binaryMinus';
  if (binaryOperators.includes(value)) return 'binary';
  if (constants.includes(value)) return 'constant';
  if (value === '(') return 'openingParen';
  if (value === ')') return 'closingParen';
  return 'unknown';
}

/**
 * Determines the input category of the last token in `expression`.
 */
export function getLastType(expr) {
  expr = expr.trim();

  if (expr.length === 0) return 'start';

  for (const fn of [...postfixFunctions].sort((a, b) => b.length - a.length)) {
    if (expr.endsWith(fn)) return 'postfix';
  }

  for (const fn of [...prefixFunctions].sort((a, b) => b.length - a.length)) {
    if (expr.endsWith(fn)) return 'prefix';
  }

  for (const op of [...binaryOperators].sort((a, b) => b.length - a.length)) {
    if (expr.endsWith(op)) return 'binary';
  }

  for (const c of constants) {
    if (expr.endsWith(c)) return 'constant';
  }

  if (expr.endsWith('-')) return 'binaryMinus';
  if (expr.endsWith('(')) return 'openingParen';
  if (expr.endsWith(')')) return 'closingParen';

  if (/\d$/.test(expr) || /\./.test(expr) || /\.\d$/.test(expr)) return 'number';

  return 'unknown';
}

/**
 * Validates whether a token of type `next` may follow `last`
 * according to calculator input rules.
 */
export function isValidTransition(last, next) {
  if (next === 'binaryMinus') {
    if (['start', 'binary', 'prefix', 'openingParen'].includes(last)) {
      return true; // Unary minus allowed (`binaryMinus` category before parsing)
    }
    if (['number', 'constant', 'postfix', 'closingParen'].includes(last)) {
      return true; // Binary minus allowed
    }
    return false;
  }

  const allowed = {
    start: ['number', 'constant', 'prefix', 'openingParen'],
    number: ['number', 'constant', 'postfix', 'prefix', 'binary', 'closingParen', 'openingParen'],
    constant: ['postfix', 'prefix', 'number', 'binary', 'closingParen', 'openingParen'],
    prefix: ['number', 'constant', 'openingParen'],
    binary: ['number', 'constant', 'prefix', 'openingParen'],
    binaryMinus: ['number', 'constant', 'prefix', 'openingParen'],
    postfix: ['binary', 'closingParen', 'openingParen'],
    openingParen: ['number', 'constant', 'prefix', 'openingParen'],
    closingParen: ['binary', 'prefix', 'postfix', 'closingParen', 'openingParen']
  };

  return allowed[last]?.includes(next);
}

const implicitMultiplicationPairs = [
  ['number', 'prefix'],
  ['number', 'openingParen'],
  ['number', 'constant'],
  ['constant', 'prefix'],
  ['constant', 'openingParen'],
  ['constant', 'number'],
  ['postfix', 'openingParen'],
  ['closingParen', 'number'],
  ['closingParen', 'constant'],
  ['closingParen', 'prefix'],
  ['closingParen', 'openingParen']
];

export function needsImplicitMultiplication(lastType, type) {
  return implicitMultiplicationPairs.some(([a, b]) => a === lastType && b === type);
}

/**
 * Appends validated characters to `expression`.
 */
export function append(value, type) {
  let expression = getExpression();
  let unclosedParens = getUnclosedParens();

  const lastType = getLastType(expression);

  if (!isValidTransition(lastType, type)) return;

  // Prevent multiple decimal points
  // (e.g., '..1', '2..2', '.3.52.3', '1.2.3')
  if (type === 'number' && value === '.') {
    let i = expression.length - 1;

    while (i >= 0 && /\d|\./.test(expression[i])) {
      if (expression[i] === '.') return;
      i--;
    }
  }

  // Normalize leading zeros
  // (e.g., allow '0.' but not '02' ➝ auto-correct to '2')
  if (type === 'number' && lastType === 'number') {
    let i = expression.length - 1;

    while (i >= 0 && /\d|\./.test(expression[i])) {
      i--;
    }

    const currentNumber = expression.slice(i + 1);

    if (currentNumber === '0' && value !== '.') {
      expression = expression.slice(0, i + 1);
    }
  }

  // Prevent invalid tokens after a decimal point
  if (expression.endsWith('.')) {
    if (type !== 'number') return;
  }

  // Distinguish unary vs. binary minus at input time;
  // unary minus is deferred to the parser
  if (type === 'binaryMinus') {
    if (['number', 'constant', 'postfix', 'closingParen'].includes(lastType)) {
      expression += ' - '; // Binary minus
    } else {
      expression += '-'; // Unary minus
    }

    setExpression(expression);
    setUnclosedParens(unclosedParens);
    return;
  }

  switch (type) {
    case 'number':
    case 'constant':
      expression += value;
      break;

    case 'binary':
      expression += ` ${value} `;
      break;

    case 'prefix':
      if (value === 'e^' || value === '10^') {
        expression += value;
      } else {
        expression += `${value}(`;
        unclosedParens++;
      }
      break;

    case 'postfix':
      expression += `${value}`;
      break;

    case 'openingParen':
      expression += '(';
      unclosedParens++;
      break;

    case 'closingParen':
      expression += ')';
      if (unclosedParens > 0) unclosedParens--;
      break;

    default:
      expression += value;
  }

  setExpression(expression);
  setUnclosedParens(unclosedParens);
}

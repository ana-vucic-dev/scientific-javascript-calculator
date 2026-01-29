import {
  handleDivisionByZero,
  factorial,
  squareRoot,
  logarithm,
  naturalLogarithm,
  power,
  sine,
  cosine,
  tangent,
  arcsine,
  arccosine,
  arctangent
} from './math.js';

export function tokenize(expr) {
  const tokens = [];
  let i = 0;

  const FUNCTIONS = [
    'log',
    'ln',
    'asin',
    'acos',
    'atan',
    'sin',
    'cos',
    'tan',
    '10^',
    'e^',
    '⁻¹'
  ];
  const ONE_CHAR_FUNCTIONS = ['²', '³', '√', '∛', '!'];
  const CONSTANTS = ['π', 'e'];
  const OPERATORS = ['+', '-', '*', '×', '/', '÷', '%', '^', 'mod'];

  while (i < expr.length) {
    let char = expr[i];

    if (/\s/.test(char)) {
      i++;
      continue;
    }

    if (/\d/.test(char) || (char === '.' && /\d/.test(expr[i + 1]))) {
      let start = i;
      i++;

      while (i < expr.length && /[\d.]/.test(expr[i])) i++;

      if (/[eE]/.test(expr[i])) {
        i++;
        if (/[\+\-]/.test(expr[i])) i++;

        while (i < expr.length && /\d/.test(expr[i])) i++;
      }

      tokens.push({ type: 'number', value: expr.slice(start, i) });
      continue;
    }

    let funcMatch = FUNCTIONS.find(fn => expr.startsWith(fn, i));
    if (funcMatch) {
      tokens.push({ type: 'function', value: funcMatch });
      i += funcMatch.length;
      continue;
    }

    if (ONE_CHAR_FUNCTIONS.includes(char)) {
      tokens.push({ type: 'function', value: char });
      i++;
      continue;
    }

    if (CONSTANTS.includes(char)) {
      tokens.push({ type: 'constant', value: char });
      i++;
      continue;
    }

    if (char === '(' || char === ')') {
      tokens.push({ type: 'parenthesis', value: char });
      i++;
      continue;
    }

    let opMatch = OPERATORS.find(op => expr.startsWith(op, i));
    if (opMatch) {
      tokens.push({ type: 'operator', value: opMatch });
      i += opMatch.length;
      continue;
    }

    throw new Error(`Unknown token at position ${i}: "${char}"`);
  }

  return tokens;
}

export function handleUnaryMinus(tokens) {
  const processedTokens = [];

  for (let i = 0; i < tokens.length; i++) {
    const currentToken = tokens[i];

    if (currentToken.type === 'operator' && currentToken.value === '-') {
      const prevToken = tokens.length > 1 ? tokens[i - 1] : null;

      if (
        !prevToken ||
        (prevToken.type === 'parenthesis' && prevToken.value === '(') ||
        prevToken.type === 'operator' ||
        (prevToken.type === 'function' &&
          [
            'log',
            'ln',
            'asin',
            'acos',
            'atan',
            'sin',
            'cos',
            'tan',
            '10^',
            'e^',
            '√',
            '∛'
          ].includes(prevToken.value))
      ) {
        currentToken.type = 'unary_minus';
        currentToken.value = 'neg';
        processedTokens.push(currentToken);
      } else {
        processedTokens.push(currentToken); // Binary minus
      }
    } else {
      processedTokens.push(currentToken); // Regular token
    }
  }

  return processedTokens;
}

export function toRPN(tokens) {
  const output = [];
  const ops = [];

  const precedence = {
    '+': 2,
    '-': 2,
    '*': 3,
    '×': 3,
    '/': 3,
    '÷': 3,
    mod: 3,
    '%': 3,
    '^': 4,
    '**': 4,
    '!': 5,
    '⁻¹': 6,
    '²': 6,
    '³': 6,
    '√': 6,
    '∛': 6,
    log: 6,
    ln: 6,
    '10^': 6,
    'e^': 6,
    sin: 6,
    cos: 6,
    tan: 6,
    asin: 6,
    acos: 6,
    atan: 6,
    neg: 7
  };

  const associativity = {
    '+': 'left',
    '-': 'left',
    '*': 'left',
    '×': 'left',
    '/': 'left',
    '÷': 'left',
    mod: 'left',
    '%': 'left',
    '^': 'right',
    '**': 'right',
    '!': 'right',
    '⁻¹': 'right',
    '²': 'right',
    '³': 'right',
    '√': 'right',
    '∛': 'right',
    log: 'right',
    ln: 'right',
    '10^': 'right',
    'e^': 'right',
    sin: 'right',
    cos: 'right',
    tan: 'right',
    asin: 'right',
    acos: 'right',
    atan: 'right',
    neg: 'right'
  };

  const isFunction = token => token.type === 'function';
  const isOperator = token =>
    token.type === 'operator' || token.type === 'unary_minus';

  for (const token of tokens) {
    if (token.type === 'number' || token.type === 'constant') {
      output.push(token);
    } else if (isFunction(token)) {
      ops.push(token);
    } else if (isOperator(token)) {
      while (
        ops.length &&
        precedence[ops[ops.length - 1].value] >= precedence[token.value] &&
        associativity[token.value] === 'left'
      ) {
        output.push(ops.pop());
      }
      ops.push(token);
    } else if (token.type === 'parenthesis') {
      if (token.value === '(') {
        ops.push(token);
      } else {
        while (ops.length && ops[ops.length - 1].value !== '(') {
          output.push(ops.pop());
        }
        ops.pop();
      }
    }
  }

  while (ops.length) {
    output.push(ops.pop());
  }

  return output;
}

export function evaluateRPN(rpnTokens) {
  const stack = [];

  const unaryOperators = new Set([
    'neg',
    '!',
    '⁻¹',
    '²',
    '³',
    '√',
    '∛',
    'log',
    'ln',
    '10^',
    'e^',
    'sin',
    'cos',
    'tan',
    'asin',
    'acos',
    'atan'
  ]);

  const operations = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '×': (a, b) => a * b,
    '/': (a, b) => (b === 0 ? handleDivisionByZero() : a / b),
    '÷': (a, b) => (b === 0 ? handleDivisionByZero() : a / b),
    mod: (a, b) => (b === 0 ? handleDivisionByZero() : ((a % b) + b) % b),
    '%': (a, b) => (a * b) / 100,
    '^': (a, b) => power(a, b),
    '**': (a, b) => power(a, b),
    neg: a => -a,
    '!': a => factorial(a),
    '²': a => a * a,
    '³': a => a * a * a,
    '√': a => squareRoot(a),
    '∛': a => Math.cbrt(a),
    log: a => logarithm(a),
    ln: a => naturalLogarithm(a),
    '10^': a => Math.pow(10, a),
    'e^': a => Math.exp(a),
    '⁻¹': a => 1 / a,
    sin: a => sine(a),
    cos: a => cosine(a),
    tan: a => tangent(a),
    asin: a => arcsine(a),
    acos: a => arccosine(a),
    atan: a => arctangent(a)
  };

  for (const token of rpnTokens) {
    if (token.type === 'number' || token.type === 'constant') {
      if (token.value === 'π') {
        stack.push(Math.PI);
      } else if (token.value === 'e') {
        stack.push(Math.E);
      } else {
        stack.push(parseFloat(token.value));
      }
    } else if (unaryOperators.has(token.value)) {
      if (stack.length < 1) {
        return { kind: 'invalid-expression', message: 'Incomplete expression' };
      }

      const a = stack.pop();
      const result = operations[token.value](a);

      if (result?.kind === 'domain-error') {
        return result;
      }

      stack.push(result);
    } else if (token.type === 'operator') {
      if (stack.length < 2) {
        return { kind: 'invalid-expression', message: 'Incomplete expression' };
      }

      const b = stack.pop();
      const a = stack.pop();

      const result = operations[token.value](a, b);

      if (result?.kind === 'domain-error') {
        return result;
      }

      stack.push(result);
    }
  }

  // This should be unreachable with validated input
  if (stack.length > 1) {
    throw new Error('Expression error: Too many operands left in the stack.');
  }

  if (stack.length === 0) {
    return { kind: 'invalid-expression', message: 'Incomplete expression' };
  }

  return stack.pop();
}

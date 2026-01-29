import {
  getInputType,
  getLastType,
  isValidTransition,
  needsImplicitMultiplication,
  append
} from './transitions.js';

import {
  getExpression,
  setExpression,
  setUnclosedParens,
  getAngleMode,
  setAngleMode,
  angleDisplay,
  formatResult,
  updateDisplay,
  angleLiveRegion,
  resultLiveRegion,
  errorLiveRegion,
  updateLiveRegion,
  clearLiveRegions
} from './display.js';

import { tokenize, handleUnaryMinus, toRPN, evaluateRPN } from './parser.js';
import { primeFactors } from './math-core.js';
import { buildNavigationMap } from './navigation.js';
import { enableKeyboardShortcuts } from './shortcuts.js';

const buttons = document.querySelectorAll('button[data-value]');

const equalsBtn = document.getElementById('equals');
const backspaceBtn = document.getElementById('backspace');
const clearBtn = document.getElementById('clear');
const factorizeBtn = document.getElementById('factorization');

const angleModeToggle = document.getElementById('angle-mode-toggle');
const inverseToggle = document.getElementById('inverse');

const lnBtn = document.getElementById('ln');
const inverseLnBtn = document.getElementById('inverse-ln');
const logBtn = document.getElementById('log');
const inverseLogBtn = document.getElementById('inverse-log');
const sineBtn = document.getElementById('sine');
const arcsineBtn = document.getElementById('arcsine');
const cosineBtn = document.getElementById('cosine');
const arccosineBtn = document.getElementById('arccosine');
const tangentBtn = document.getElementById('tangent');
const arctangentBtn = document.getElementById('arctangent');

const inverseButtons = [
  lnBtn,
  inverseLnBtn,
  logBtn,
  inverseLogBtn,
  sineBtn,
  arcsineBtn,
  cosineBtn,
  arccosineBtn,
  tangentBtn,
  arctangentBtn
];

/**
 * Simulates a button click for keyboard interactions,
 * ensuring the same logic path as pointer input.
 */
function simulateButtonClick(value) {
  const btn = document.querySelector(`button[data-value='${value}']`);

  btn?.click();
}

function toggleButtons(...buttons) {
  buttons.forEach(btn => btn.classList.toggle('hidden'));
}

function tryFactorizeExpression(expression) {
  if (expression.includes('×') || !/^\d+$/.test(expression)) {
    return {
      kind: 'invalid-input',
      message: 'Factorization applies to a single number'
    };
  }

  return {
    kind: 'result',
    value: primeFactors(Number(expression))
  };
}

export function initEventHandlers() {
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      let value = btn.dataset.value;

      if (value === '/') value = '÷';

      if (value === '*') {
        if (getExpression().trim().endsWith('×')) {
          setExpression(getExpression().trim().slice(0, -1) + ' ^ ');
          updateDisplay(btn);
          return;
        }
        value = '×';
      }

      const type = getInputType(value);
      const lastType = getLastType(getExpression());

      if (!isValidTransition(lastType, type)) {
        return;
      }

      if (needsImplicitMultiplication(lastType, type)) {
        append('×', 'binary');
      }

      if (type === 'openingParen') value = '(';
      if (type === 'closingParen') value = ')';

      append(value, type);
      updateDisplay(btn);
      clearLiveRegions();
    });
  });

  factorizeBtn.addEventListener('click', () => {
    let rawExpression = getExpression();
    let expression = rawExpression.trim();
    const result = tryFactorizeExpression(expression);

    if (result?.kind === 'invalid-input') {
      updateDisplay(factorizeBtn, result.message);
      updateLiveRegion(errorLiveRegion, result.message);
      return;
    }

    setExpression(result.value);
    updateDisplay(factorizeBtn);
    updateLiveRegion(resultLiveRegion, `Result: ${result.value}`);
  });

  inverseToggle.addEventListener('click', () => {
    toggleButtons(...inverseButtons);
    buildNavigationMap();

    const isInverseMode = inverseToggle.getAttribute('aria-pressed') === 'true';
    inverseToggle.setAttribute('aria-pressed', String(!isInverseMode));

    inverseToggle.classList.add('button-active');
    setTimeout(() => inverseToggle.classList.remove('button-active'), 200);
  });

  angleModeToggle.addEventListener('click', () => {
    const angle = getAngleMode() === 'Deg' ? 'Rad' : 'Deg';
    setAngleMode(angle);

    const angleLabel = angleModeToggle.querySelector('#angle-mode-label');
    const angleTooltip = angleModeToggle.querySelector('#angle-mode-tooltip');

    // Button shows the mode it will switch to
    angleLabel.textContent = angle === 'Deg' ? 'Rad' : 'Deg';
    angleTooltip.textContent =
      angle === 'Deg'
        ? 'Switch to Radian Angles [Alt/Option + A]'
        : 'Switch to Degree Angles [Alt/Option + A]';

    const angleAriaLabel =
      angle === 'Deg' ? 'Switch to radian angles' : 'Switch to degree angles';

    angleModeToggle.setAttribute('aria-label', angleAriaLabel);

    angleModeToggle.classList.add('button-active');
    setTimeout(() => angleModeToggle.classList.remove('button-active'), 200);

    if (angleDisplay) {
      // Display shows the current mode
      angleDisplay.textContent = angle;

      const displayAriaLabel = `Angle mode is set to ${angle === 'Deg' ? 'degrees' : 'radians'}`;
      angleDisplay.setAttribute('aria-label', displayAriaLabel);
      updateLiveRegion(angleLiveRegion, displayAriaLabel);
    }

    let expr = getExpression();

    if (expr) {
      const result = evaluateRPN(toRPN(handleUnaryMinus(tokenize(expr))));

      if (result?.kind !== 'domain-error') {
        const formatted = formatResult(result);
        updateDisplay(angleModeToggle, formatted);
        updateLiveRegion(resultLiveRegion, `Result: ${formatted}`);
      }
    }
  });

  backspaceBtn.addEventListener('click', () => {
    let expr = getExpression();
    if (!expr) return;

    const multiCharTokens = [
      ' mod ',
      'log(',
      'ln(',
      'asin(',
      'acos(',
      'atan(',
      'sin(',
      'cos(',
      'tan(',
      '√(',
      '∛(',
      '⁻¹'
    ];

    let deleted = false;
    for (const token of multiCharTokens) {
      if (expr.endsWith(token)) {
        expr = expr.slice(0, -token.length);
        deleted = true;
        break;
      }
    }

    if (!deleted) {
      expr = expr.trim().slice(0, -1);
    }

    setExpression(expr);

    if (!expr || expr.endsWith('.')) {
      setUnclosedParens(0);
    } else {
      const tokens = tokenize(expr);
      const openCount = tokens.filter(t => t.type === 'openingParen').length;
      const closedCount = tokens.filter(t => t.type === 'closingParen').length;

      setUnclosedParens(openCount - closedCount);
    }

    updateDisplay(backspaceBtn);
    clearLiveRegions();
  });

  clearBtn.addEventListener('click', () => {
    setExpression('');
    setUnclosedParens(0);
    updateDisplay(clearBtn, '');
    clearLiveRegions();
  });

  equalsBtn.addEventListener('click', () => {
    if (!getExpression()) return;

    let expr = getExpression();
    let parenCount = 0;

    for (const char of expr) {
      if (char === '(') parenCount++;
      if (char === ')') parenCount--;
    }

    const unclosed = Math.max(0, parenCount);

    if (unclosed > 0) {
      expr += ')'.repeat(unclosed);
      setExpression(expr);
      setUnclosedParens(0);
      // Pass `null` to skip button-specific animation handled elsewhere
      updateDisplay(null);
    }

    const tokens = tokenize(expr);
    const processedTokens = handleUnaryMinus(tokens);
    const rpn = toRPN(processedTokens);
    const result = evaluateRPN(rpn);

    if (
      result?.kind === 'domain-error' ||
      result?.kind === 'invalid-expression'
    ) {
      updateDisplay(null, result.message);
      updateLiveRegion(errorLiveRegion, result.message);
    } else if (Number.isNaN(result)) {
      updateDisplay(null, 'Invalid calculation');
      updateLiveRegion(errorLiveRegion, 'Invalid calculation');
      return;
    } else {
      const formatted = formatResult(result);
      updateDisplay(null, formatted);
      updateLiveRegion(resultLiveRegion, `Result: ${formatted}`);
    }

    equalsBtn.classList.add('equals-active');
    setTimeout(() => equalsBtn.classList.remove('equals-active'), 200);
  });

  enableKeyboardShortcuts({
    simulateButtonClick,
    angleModeToggle,
    inverseToggle,
    backspaceBtn,
    clearBtn,
    equalsBtn,
    factorizeBtn,
    inverseLnBtn,
    inverseLogBtn,
    arcsineBtn,
    arccosineBtn,
    arctangentBtn
  });
}

/**
 * Display and accessibility output helpers.
 *
 * Centralizes DOM updates for the calculator display and live regions,
 * with guards for safe access in non-DOM environments.
 */

/**
 * Safe DOM access helper.
 * Returns `null` when `document` is unavailable
 * (e.g., during early module evaluation or testing).
 */
function getEl(id) {
  return typeof document !== 'undefined' ? document.getElementById(id) : null;
}

export const angleDisplay = getEl('angle-display');
export const expressionDisplay = getEl('expression-display');
export const resultDisplay = getEl('result-display');

export const angleLiveRegion = getEl('angle-mode-live');
export const resultLiveRegion = getEl('result-live');
export const errorLiveRegion = getEl('error-live');

let angleMode = 'Deg';
let expression = '';
let unclosedParens = 0;
const DISPLAY_PRECISION = 12;

if (angleDisplay) {
  angleDisplay.textContent = angleMode;
  angleDisplay.setAttribute('aria-label', 'Angle mode is set to degrees');
  angleDisplay.style.cursor = 'default';
}

export function getExpression() {
  return expression;
}

export function setExpression(value) {
  expression = value;
}

export function getUnclosedParens() {
  return unclosedParens;
}

export function setUnclosedParens(value) {
  unclosedParens = value;
}

export function getAngleMode() {
  return angleMode;
}

export function setAngleMode(value) {
  angleMode = value;
}

export function formatResult(value) {
  if (!Number.isFinite(value)) return value;

  return Number(value.toPrecision(DISPLAY_PRECISION));
}

export function updateDisplay(btn, result = '') {
  if (!expressionDisplay || !resultDisplay) return;

  expressionDisplay.textContent = expression;
  resultDisplay.textContent = result;

  if (btn !== null) {
    btn.classList.add('button-active');
    setTimeout(() => btn.classList.remove('button-active'), 200);
  }
}

/**
 * Updates an ARIA live region with a user-facing message.
 */
export function updateLiveRegion(region, message) {
  if (!region) return;

  region.textContent = message;
}

export function clearLiveRegions() {
  if (!resultLiveRegion || !errorLiveRegion) {
    return;
  }

  resultLiveRegion.textContent = '';
  errorLiveRegion.textContent = '';
}

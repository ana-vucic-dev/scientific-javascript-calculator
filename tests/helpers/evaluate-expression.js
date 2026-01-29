import { tokenize, handleUnaryMinus, toRPN, evaluateRPN } from '../../src/parser.js';

export function evaluateExpression(expr) {
  const tokens = tokenize(expr);
  const processedTokens = handleUnaryMinus(tokens);
  const rpn = toRPN(processedTokens);
  return evaluateRPN(rpn);
}

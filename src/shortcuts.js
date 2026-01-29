const squareBtn = document.querySelector('button[data-value="²"]');
const cubeBtn = document.querySelector('button[data-value="³"]');
const sqrtBtn = document.querySelector('button[data-value="√"]');
const cbrtBtn = document.querySelector('button[data-value="∛"]');

/**
 * Registers global keyboard shortcuts for calculator interaction.
 *
 * Maps keyboard input to existing button handlers to ensure
 * consistent behavior between keyboard and pointer interactions.
 */
export function enableKeyboardShortcuts({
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
}) {
  document.addEventListener('keydown', e => {
    const key = e.key;

    if (key.startsWith('Arrow') || ['Tab'].includes(key)) return;

    const keyMap = {
      r: '⁻¹',
      m: 'mod',
      e: 'e',
      p: 'π'
    };

    const defaultKeyMap = {
      n: 'ln',
      l: 'log',
      s: 'sin',
      c: 'cos',
      t: 'tan'
    };

    const inverseKeyMap = {
      n: 'e^',
      l: '10^',
      s: 'asin',
      c: 'acos',
      t: 'atan'
    };

    const inverseFunctionBtns = [
      inverseLnBtn,
      inverseLogBtn,
      arcsineBtn,
      arccosineBtn,
      arctangentBtn
    ];

    if (e.altKey) {
      if (keyMap[key]) {
        e.preventDefault();
        simulateButtonClick(keyMap[key]);
      }

      if (inverseFunctionBtns.every(btn => btn.classList.contains('hidden'))) {
        if (defaultKeyMap[key]) {
          e.preventDefault();
          simulateButtonClick(defaultKeyMap[key]);
        }
      } else {
        if (inverseKeyMap[key]) {
          e.preventDefault();
          simulateButtonClick(inverseKeyMap[key]);
        }
      }

      if (key === 'a') angleModeToggle.click();
      if (key === 'i') inverseToggle.click();
    }

    if (e.ctrlKey || e.metaKey) {
      if (key === '-') return;

      if (e.code === 'Digit2' || e.code === 'Numpad2') {
        e.preventDefault();
        squareBtn.click();
      }

      if (e.code === 'Digit3' || e.code === 'Numpad3') {
        e.preventDefault();
        cubeBtn.click();
      }

      if (key === 'r') {
        e.preventDefault();
        sqrtBtn.click();
      }

      if (key === 'q') {
        e.preventDefault();
        cbrtBtn.click();
      }

      if (e.altKey && key === 'f') {
        e.preventDefault();
        factorizeBtn.click();
      }
    }

    if ('+-*/%^()!.'.includes(key)) simulateButtonClick(key);

    if (key === 'Backspace') backspaceBtn.click();

    if (key === '=' || key === 'Enter') {
      e.preventDefault();
      equalsBtn.click();
    }

    if (key === 'Escape') {
      clearBtn.click();
    }

    if (/\d/.test(key)) simulateButtonClick(key);
  });
}

import './display.js';
import './parser.js';
import './math.js';
import './constants.js';
import './transitions.js';
import { initNavigation } from './navigation.js';
import { initEventHandlers } from './handlers.js';
import { initKeyboardShortcutsModal } from './shortcuts-modal.js';
import { initThemeToggle } from './theme.js';

document.addEventListener('DOMContentLoaded', () => {
  initKeyboardShortcutsModal();
  initThemeToggle();
  initNavigation();
  initEventHandlers();
});

export function initKeyboardShortcutsModal() {
  const dialog = document.getElementById('keyboard-shortcuts-dialog');
  const showDialogBtn = document.getElementById('show-dialog-btn');
  const closeDialogBtn = document.getElementById('close-dialog-btn');

  showDialogBtn.addEventListener('click', () => {
    dialog.showModal();
  });

  closeDialogBtn.addEventListener('click', () => {
    dialog.close();
  });

  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key === '/') {
        dialog.showModal();
      }
    }
  });
}

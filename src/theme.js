export function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const isDarkInitial = document.documentElement.classList.contains('dark');
  themeToggle.checked = isDarkInitial;
  themeToggle.setAttribute('aria-checked', isDarkInitial);

  themeToggle.addEventListener('change', () => {
    const isDark = themeToggle.checked;

    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.setAttribute('aria-checked', isDark);
  });
}

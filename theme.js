(() => {
  const storageKey = 'anand-portfolio-theme';
  const themes = ['wolverine', 'illini'];
  let selected = 'wolverine';

  try {
    const saved = localStorage.getItem(storageKey);
    if (themes.includes(saved)) selected = saved;
  } catch (error) {
    // The theme remains usable if the browser disables local storage.
  }

  function applyTheme(theme) {
    selected = theme;
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    });
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === 'illini' ? '#13294b' : '#00274c';
  }

  applyTheme(selected);
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(selected);
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.addEventListener('click', () => {
        const theme = button.dataset.themeChoice;
        if (!themes.includes(theme)) return;
        applyTheme(theme);
        try { localStorage.setItem(storageKey, theme); } catch (error) { /* Optional persistence. */ }
      });
    });
  });
})();

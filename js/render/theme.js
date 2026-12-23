/* ============================================================
   Theme application (data-theme, meta theme-color, toggle icons)
   Exposes: applyTheme
   ============================================================ */

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const metaTheme = document.getElementById('metaThemeColor');
  if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#070d19' : '#f6f9fd');

  const sun = document.getElementById('iconSun');
  const moon = document.getElementById('iconMoon');
  if (theme === 'dark') {
    sun.style.display = 'block';
    moon.style.display = 'none';
  } else {
    sun.style.display = 'none';
    moon.style.display = 'block';
  }
  updateControlA11y();
}

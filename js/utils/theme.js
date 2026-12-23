/* ============================================================
   Stored / OS theme preference
   Exposes: getPreferredTheme
   ============================================================ */

function getPreferredTheme() {
  const saved = safeGet('codra-theme', '');
  if (saved === 'dark' || saved === 'light') return saved;
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

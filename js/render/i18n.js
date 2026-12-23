/* ============================================================
   Language application & control accessibility labels
   Exposes: updateControlA11y, applyLang
   ============================================================ */

function updateControlA11y() {
  const t = i18n[currentLang];
  const langBtn = document.getElementById('langToggle');
  const themeBtn = document.getElementById('themeToggle');
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const filterTabs = document.querySelector('.filter-tabs');

  langBtn.setAttribute('aria-label', t.langToggleAria);
  themeBtn.setAttribute('aria-label', currentTheme === 'dark' ? t.themeToLightAria : t.themeToDarkAria);
  themeBtn.setAttribute('aria-pressed', currentTheme === 'light' ? 'true' : 'false');
  menuBtn.setAttribute('aria-label', drawer.classList.contains('open') ? t.menuCloseAria : t.menuOpenAria);
  if (filterTabs) filterTabs.setAttribute('aria-label', t.filterAriaLabel);

  const copyBtns = document.querySelectorAll('.copy-btn');
  if (copyBtns[0]) copyBtns[0].setAttribute('aria-label', t.copyWhatsappAria);
  if (copyBtns[1]) copyBtns[1].setAttribute('aria-label', t.copyEmailAria);
}

function applyLang(lang) {
  currentLang = lang;
  safeSet('codra-lang', lang);
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const t = i18n[lang];
  document.title = t.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', t.metaDesc);

  document.getElementById('langLabel').textContent = lang === 'ar' ? 'EN' : 'عربي';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  updateControlA11y();
  renderProjects();
}

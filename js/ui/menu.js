/* ============================================================
   Mobile drawer open/close
   Exposes: setMobileMenu
   ============================================================ */

function setMobileMenu(open) {
  const drawer = document.getElementById('mobileDrawer');
  const menuBtn = document.getElementById('mobileMenuBtn');
  drawer.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  menuBtn.setAttribute('aria-label', open ? i18n[currentLang].menuCloseAria : i18n[currentLang].menuOpenAria);
}

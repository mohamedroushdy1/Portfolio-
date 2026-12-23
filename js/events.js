/* ============================================================
   Event listeners & observers
   Wires DOM events to the render/state modules
   ============================================================ */


// ============================================================
// 5. Event Listeners
// ============================================================
document.getElementById('langToggle').addEventListener('click', () => {
  applyLang(currentLang === 'ar' ? 'en' : 'ar');
});

document.getElementById('themeToggle').addEventListener('click', () => {
  const next = currentTheme === 'dark' ? 'light' : 'dark';
  safeSet('codra-theme', next);
  applyTheme(next);
});

document.getElementById('mobileMenuBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  const drawer = document.getElementById('mobileDrawer');
  setMobileMenu(!drawer.classList.contains('open'));
});

document.querySelectorAll('#mobileDrawer a').forEach(link => {
  link.addEventListener('click', () => setMobileMenu(false));
});

document.addEventListener('click', (e) => {
  const drawer = document.getElementById('mobileDrawer');
  const menuBtn = document.getElementById('mobileMenuBtn');
  if (drawer.classList.contains('open') && !drawer.contains(e.target) && !menuBtn.contains(e.target)) {
    setMobileMenu(false);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMobileMenu(false);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) setMobileMenu(false);
});

const filterGroup = document.querySelector('.filter-tabs');
if (filterGroup) {
  enableTabArrowNav(filterGroup, '.filter-tab');
}

document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    currentFilter = tab.getAttribute('data-filter');
    renderProjects();
  });
});

// Copy buttons (sibling <button> next to <a>, verified clipboard result + fallback)
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    const val = btn.getAttribute('data-copy');
    const ok = await copyToClipboard(val);
    btn.classList.remove('copied', 'error');
    btn.classList.add(ok ? 'copied' : 'error');
    btn.textContent = ok ? i18n[currentLang].copiedBtn : i18n[currentLang].copyFailedBtn;
    setTimeout(() => {
      btn.classList.remove('copied', 'error');
      btn.textContent = i18n[currentLang].copyBtn;
    }, 1800);
  });
});

// Highlight active nav link while scrolling
if ('IntersectionObserver' in window) {
  const navLinks = document.querySelectorAll('.nav-links a, #mobileDrawer a');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        const isMatch = link.getAttribute('href') === '#' + id;
        link.setAttribute('aria-current', isMatch ? 'true' : 'false');
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  document.querySelectorAll('section[id]').forEach(sec => sectionObserver.observe(sec));
}

// Follow OS theme changes when user has not explicitly picked a preference
if (window.matchMedia) {
  const mq = window.matchMedia('(prefers-color-scheme: light)');
  const onThemeChange = (e) => {
    if (!safeGet('codra-theme', '')) {
      applyTheme(e.matches ? 'light' : 'dark');
    }
  };
  if (mq.addEventListener) mq.addEventListener('change', onThemeChange);
}

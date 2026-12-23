/* ============================================================
   Projects rendering & screen switching
   Exposes: getProjectUrl, getScreenStyleAttr, applyScreenImage, renderProjects
   ============================================================ */

function getProjectUrl(p) {
  if (p.isDemoLink && p.whatsappMsg) {
    const msg = p.whatsappMsg[currentLang] || p.whatsappMsg.ar;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }
  return p.url;
}

function getScreenStyleAttr(screen) {
  if (screen && screen.fit === 'contain') {
    return 'style="object-fit: contain; background: #082c22; padding: 10px;"';
  }
  return 'style="object-fit: cover; background: transparent; padding: 0;"';
}

function applyScreenImage(img, proj, scr) {
  img.src = scr.src;
  img.alt = `${proj.name} — ${currentLang === 'ar' ? scr.arLabel : scr.enLabel}`;
  if (scr.fit === 'contain') {
    img.style.objectFit = 'contain';
    img.style.background = '#082c22';
    img.style.padding = '10px';
  } else {
    img.style.objectFit = 'cover';
    img.style.background = 'transparent';
    img.style.padding = '0';
  }
}

function renderProjects() {
  const container = document.getElementById('projectsContainer');
  const filtered = projects.filter(p => currentFilter === 'all' || p.category === currentFilter);
  const t = i18n[currentLang];

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-filter-state">${escapeHtml(t.emptyFilter)}</div>`;
    return;
  }

  container.innerHTML = filtered.map((p, projIdx) => {
    const localized = p[currentLang];
    const heading = localized.title || p.name;
    const ctaLabel = localized.cta || t.viewCode;
    const href = getProjectUrl(p);
    const loadingAttr = projIdx === 0 ? 'eager' : 'lazy';
    const iconSvg = p.category === 'mobile'
      ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>'
      : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>';

    const ctaIcon = p.isPlayStore
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.792 12 3.61 22.186a1.99 1.99 0 0 1-.61-1.44V3.254c0-.56.23-1.066.609-1.44zm11.202 11.202l2.31 2.31-10.946 6.23 8.636-8.54zm3.54-2.012l2.356 1.342c.91.518.91 1.79 0 2.308l-2.357 1.342-2.557-2.496 2.558-2.496zM6.175 2.444l10.946 6.23-2.31 2.31-8.636-8.54z"/></svg>'
      : p.isRelease
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>'
      : p.isDemoLink
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>';

    let visualHtml = '';
    if (p.screens && p.screens.length > 0) {
      const activeIdx = activeScreenByProject[p.id] || 0;
      const activeScreen = p.screens[activeIdx] || p.screens[0];
      const activeLabel = currentLang === 'ar' ? activeScreen.arLabel : activeScreen.enLabel;
      visualHtml = `
        <div class="project-visual mobile-visual">
          <div class="phone-frame">
            <div class="phone-screen">
              <img
                id="screen-${escapeHtml(p.id)}"
                src="${activeScreen.src}"
                width="${activeScreen.w}"
                height="${activeScreen.h}"
                loading="${loadingAttr}"
                decoding="async"
                alt="${escapeHtml(p.name)} — ${escapeHtml(activeLabel)}"
                ${getScreenStyleAttr(activeScreen)}
              />
            </div>
          </div>
          <div class="phone-dots" role="tablist" aria-label="${escapeHtml(p.name)} screens">
            ${p.screens.map((s, idx) => `
              <button
                type="button"
                role="tab"
                aria-selected="${idx === activeIdx ? 'true' : 'false'}"
                aria-controls="screen-${escapeHtml(p.id)}"
                class="phone-dot-btn ${idx === activeIdx ? 'active' : ''}"
                data-project="${escapeHtml(p.id)}"
                data-idx="${idx}"
              >
                ${escapeHtml(currentLang === 'ar' ? s.arLabel : s.enLabel)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      visualHtml = `
        <div class="project-visual">
          <div class="ide-mock" aria-label="ZERO IDE v1.0.0 architecture preview">
            <div class="ide-mock-bar">
              <div class="window-dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <span>ZERO IDE — Monaco Editor</span>
              <span>v1.0.0</span>
            </div>
            <div class="ide-mock-body">
              <div class="router-row">
                <span>ZERO-IDE Agent + Goose (Block)</span>
                <span class="router-tag free">DUAL AI</span>
              </div>
              <div class="router-row">
                <span>Ollama (Offline) · OmniRoute · Cloud</span>
                <span class="router-tag">ANY LLM</span>
              </div>
              <div class="router-row">
                <span>Dart LSP · dart analyze · tsc · vm.Script</span>
                <span class="router-tag">LIVE</span>
              </div>
              <div class="meter-group">
                <div class="meter-item">
                  <span>Suites</span>
                  <div class="meter-track"><div class="meter-fill" style="width: 100%;"></div></div>
                  <span>33</span>
                </div>
                <div class="meter-item">
                  <span>Tests</span>
                  <div class="meter-track"><div class="meter-fill" style="width: 98%;"></div></div>
                  <span>490</span>
                </div>
              </div>
            </div>
          </div>
          <div class="mock-caption">${escapeHtml(t.mockCaption)}</div>
        </div>
      `;
    }

    const flagshipHtml = p.featured
      ? `<span class="flagship-badge">${escapeHtml(t.flagshipBadge)}</span>`
      : '';

    return `
      <article class="project-flagship">
        ${visualHtml}
        <div class="project-info">
          <div class="project-type">
            ${iconSvg}
            <span>${escapeHtml(localized.type)}</span>
            ${flagshipHtml}
          </div>
          <h3 class="project-title">${escapeHtml(heading)}</h3>
          <p class="project-desc">${escapeHtml(localized.desc)}</p>
          <ul class="project-bullets">
            ${localized.bullets.map(b => `<li><span class="bullet-dot" aria-hidden="true"></span><span>${escapeHtml(b)}</span></li>`).join('')}
          </ul>
          <div class="tech-row">
            ${(p.techStack || []).map(tag => `<span class="tech-chip stack">${escapeHtml(tag)}</span>`).join('')}
            ${p.tech.map(tag => `<span class="tech-chip">${escapeHtml(tag)}</span>`).join('')}
          </div>
          <div class="project-cta-row">
            <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              ${ctaIcon}
              <span>${escapeHtml(ctaLabel)}</span>
            </a>
            ${p.secondaryUrl && localized.secondaryCta ? `<a href="${escapeHtml(p.secondaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              <span>${escapeHtml(localized.secondaryCta)}</span>
            </a>` : ''}
          </div>
        </div>
      </article>
    `;
  }).join('');

  container.querySelectorAll('.phone-dots').forEach(dotsGroup => {
    enableTabArrowNav(dotsGroup, '.phone-dot-btn');
  });

  container.querySelectorAll('.phone-dot-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-project');
      const idx = Number(btn.getAttribute('data-idx'));
      const proj = projects.find(item => item.id === pid);
      if (!proj || !proj.screens[idx]) return;
      activeScreenByProject[pid] = idx;
      const img = document.getElementById('screen-' + pid);
      if (img) {
        img.style.opacity = '0.35';
        setTimeout(() => {
          applyScreenImage(img, proj, proj.screens[idx]);
          img.style.opacity = '1';
        }, 80);
      }
      container.querySelectorAll(`.phone-dot-btn[data-project="${pid}"]`).forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
    });
  });
}

(() => {
  function setLanguage(language) {
    const lang = language === 'th' ? 'th' : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-th]').forEach(element => { element.textContent = element.dataset[lang]; });
    document.querySelectorAll('[data-aria-th]').forEach(element => { element.setAttribute('aria-label', element.dataset[lang === 'th' ? 'ariaTh' : 'ariaEn']); });
    document.querySelectorAll('[data-locale]').forEach(element => { element.hidden = element.dataset.locale !== lang; });
    document.querySelectorAll('[data-lang]').forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.lang === lang)); });
    document.querySelectorAll('[data-entry-target]').forEach(link => { link.href = '#' + link.dataset.entryTarget + '-' + lang; });
    try { localStorage.setItem('pitinach-portfolio-v2-language-english-default', lang); } catch (_) { }
  }
  let initial = 'en';
  try { initial = localStorage.getItem('pitinach-portfolio-v2-language-english-default') || 'en'; } catch (_) { }
  setLanguage(initial);
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  const photoDialog = document.querySelector('.photo-dialog');
  document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
    const image = photoDialog.querySelector('img');
    image.src = button.dataset.photo;
    image.alt = button.querySelector('img').alt;
    photoDialog.showModal();
  }));
  photoDialog.querySelector('.close-photo').addEventListener('click', () => photoDialog.close());
  photoDialog.addEventListener('click', event => { if (event.target === photoDialog) photoDialog.close(); });
  document.querySelectorAll('.page-guide a').forEach(link => link.addEventListener('click', () => { document.querySelector('.page-guide').open = false; }));
  const modeToggle = document.querySelector('[data-mode-toggle]');
  const modeHint = document.querySelector('.mode-hint');
  const modeKey = 'pitinach-portfolio-v2-mode';
  function applyMode(mode, updateUrl = true) {
    const next = mode === 'art' ? 'art' : 'serious';
    document.documentElement.dataset.mode = next;
    document.body.dataset.mode = next;
    if (modeToggle) {
      modeToggle.dataset.mode = next;
      modeToggle.setAttribute('aria-label', next === 'art' ? 'Switch to serious mode' : 'Switch to art mode');
      modeToggle.setAttribute('aria-pressed', String(next === 'art'));
    }
    try { localStorage.setItem(modeKey, next); } catch (_) { }
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set('mode', next);
      history.replaceState(null, '', url.pathname + '?' + url.searchParams.toString() + url.hash);
    }
  }
  const requestedMode = new URLSearchParams(window.location.search).get('mode');
  let savedMode = 'serious';
  try { savedMode = localStorage.getItem(modeKey) || 'serious'; } catch (_) { }
  applyMode(requestedMode === 'art' || requestedMode === 'serious' ? requestedMode : savedMode, false);
  if (modeToggle) modeToggle.addEventListener('click', () => applyMode(document.body.dataset.mode === 'art' ? 'serious' : 'art'));
  window.setTimeout(() => { if (modeHint) modeHint.classList.add('is-hidden'); }, 5200);
  window.setTimeout(() => { const preloader = document.querySelector('.preloader'); if (preloader) preloader.classList.add('is-hidden'); }, 700);
})();

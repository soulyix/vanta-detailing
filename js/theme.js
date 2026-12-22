/* Public-site theme. Read before the first paint; independent of demo data. */
(() => {
  'use strict';
  const root = document.documentElement;
  const key = 'vanta-site-theme';
  let theme = 'light';
  let transitionTimer;
  try { if (localStorage.getItem(key) === 'dark') theme = 'dark'; } catch (_) {}
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('themeToggle');
    const meta = document.querySelector('meta[name="theme-color"]');
    function sync() {
      const dark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.setAttribute('aria-label', I18n.t('nav.dark'));
      toggle.title = I18n.t(dark ? 'nav.enableLight' : 'nav.enableDark');
      meta.content = dark && !document.getElementById('siteView').hidden ? '#0d0d0d' : '#f5f2ec';
    }
    toggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      root.classList.add('theme-changing');
      root.dataset.theme = theme;
      sync();
      try { localStorage.setItem(key, theme); } catch (_) {}
      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(() => root.classList.remove('theme-changing'), 320);
    });
    window.addEventListener('vanta:langchange', sync);
    window.addEventListener('vanta:site', sync);
    window.addEventListener('vanta:admin', sync);
    sync();
  });
})();

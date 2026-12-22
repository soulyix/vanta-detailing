/* Apply the shared preference before first paint, independently of demo data. */
(() => {
  'use strict';
  const root = document.documentElement;
  const key = 'vanta-site-theme';
  let theme = 'dark';
  let transitionTimer;
  try { if (localStorage.getItem(key) === 'light') theme = 'light'; } catch (_) {}
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const siteToggle = document.getElementById('themeToggle');
    const admin = document.getElementById('adminView');
    const adminLang = document.getElementById('adminLang');
    const adminToggle = siteToggle.cloneNode(true);
    adminToggle.id = 'adminThemeToggle';
    adminLang.before(adminToggle);
    const meta = document.querySelector('meta[name="theme-color"]');

    function sync() {
      const dark = theme === 'dark';
      for (const toggle of [siteToggle, adminToggle]) {
        const lang = toggle === adminToggle ? admin.lang : I18n.currentLang;
        toggle.setAttribute('aria-pressed', String(dark));
        toggle.setAttribute('aria-label', I18n.t('nav.dark', lang));
        toggle.title = I18n.t(dark ? 'nav.enableLight' : 'nav.enableDark', lang);
      }
      meta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
    }

    function switchTheme() {
      theme = theme === 'dark' ? 'light' : 'dark';
      root.classList.add('theme-changing');
      root.dataset.theme = theme;
      sync();
      try { localStorage.setItem(key, theme); } catch (_) {}
      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(() => root.classList.remove('theme-changing'), 320);
    }

    siteToggle.addEventListener('click', switchTheme);
    adminToggle.addEventListener('click', switchTheme);
    adminLang.addEventListener('click', sync);
    window.addEventListener('vanta:langchange', sync);
    window.addEventListener('vanta:site', sync);
    window.addEventListener('vanta:admin', sync);
    sync();
  });
})();

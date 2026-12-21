/* Both views share the same file URL and storage; no server or fetch required. */
(() => {
  const site = document.getElementById('siteView');
  const admin = document.getElementById('adminView');
  const siteCSS = document.getElementById('siteStyles');
  const adminCSS = document.getElementById('adminStyles');
  let previous;
  function route() {
    const isAdmin = location.hash === '#admin' || location.hash === '#adminMain';
    if (previous === isAdmin) return;
    document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
    site.hidden = isAdmin;
    admin.hidden = !isAdmin;
    siteCSS.media = isAdmin ? 'not all' : 'all';
    adminCSS.media = isAdmin ? 'all' : 'not all';
    document.title = isAdmin ? 'VANTA — управление демо-сайтом' : 'VANTA Detailing — автомобильный уход в Алматы';
    window.dispatchEvent(new Event(isAdmin ? 'vanta:admin' : 'vanta:site'));
    if (previous !== undefined || isAdmin) window.scrollTo({top: 0, behavior: 'instant'});
    previous = isAdmin;
  }
  if (Vanta.sessionOnly) {
    const notice = admin.querySelector('.notice p');
    notice.append(' Браузер заблокировал localStorage: изменения сохраняются только до закрытия страницы.');
  }
  window.addEventListener('hashchange', route);
  route();
})();

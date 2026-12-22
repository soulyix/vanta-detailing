(() => {
  'use strict';
  const {load, save, money, esc, image, rawImage, uid, KEY} = Vanta;
  const $ = id => document.getElementById(id);
  const t = (path) => window.I18n?.t?.(path) ?? path;

  let data = load();
  let currentService = null;
  let filter = 'Все';
  let reviewIndex = 0;
  let quote = null;
  let selected = new Set(['ppf']);
  let packageId = 'front';

  const vehicleFactors = { compact: .9, sedan: 1, suv: 1.2, large: 1.4 };
  const activeServices = () => data.services.filter(s => s.active !== false);
  const packageNow = () => data.packages.find(p => p.id === packageId) || data.packages[0];

  const attachImageFallback = () => document.querySelectorAll('img').forEach(img => {
    img.onerror = () => { img.onerror = null; img.src = 'assets/hero.webp'; };
  });

  function getServiceTranslation(svc) {
    const lang = window.I18n?.currentLang ?? 'ru';
    if (lang === 'kk' && svc.translations?.kk) return svc.translations.kk;
    return { name: svc.name, category: svc.category, description: svc.description, duration: svc.duration };
  }

  function getPackageTranslation(pkg) {
    const lang = window.I18n?.currentLang ?? 'ru';
    if (lang === 'kk' && pkg.translations?.kk) return pkg.translations.kk;
    return { name: pkg.name, description: pkg.description };
  }

  function getProjectTranslation(proj) {
    const lang = window.I18n?.currentLang ?? 'ru';
    if (lang === 'kk' && proj.translations?.kk) return proj.translations.kk;
    return { name: proj.name, category: proj.category, service: proj.service, description: proj.description };
  }

  function getReviewTranslation(rev) {
    const lang = window.I18n?.currentLang ?? 'ru';
    if (lang === 'kk' && rev.translations?.kk) return rev.translations.kk;
    return { name: rev.name, car: rev.car, text: rev.text };
  }

  function getFaqTranslation(faq) {
    const lang = window.I18n?.currentLang ?? 'ru';
    if (lang === 'kk' && faq.translations?.kk) return faq.translations.kk;
    return { q: faq.q, a: faq.a };
  }

  function setSettings() {
    const s = data.settings;
    const keys = ['heroTitle', 'heroText', 'aboutTitle', 'aboutText', 'experience', 'experienceLabel', 'city', 'address', 'hours', 'footerText'];
    keys.forEach(k => { const el = $(k); if (el) el.textContent = s[k]; });
    const contactEl = $('contactText');
    if (contactEl) contactEl.textContent = s.contact;
    ['heroImage', 'beforeImage', 'afterImage'].forEach(k => {
      const el = $(k);
      if (el) el.src = rawImage(s[k]);
    });
    attachImageFallback();
  }

  function renderServices() {
    const services = activeServices();
    if (!services.some(s => s.id === currentService)) currentService = services[0]?.id;
    const s = services.find(x => x.id === currentService);

    $('serviceList').innerHTML = services.map((x, i) => {
      const tr = getServiceTranslation(x);
      return `<div class="service-item"><button class="service-toggle" data-service="${esc(x.id)}" aria-expanded="${x.id === currentService}" aria-controls="service-${esc(x.id)}"><span class="service-index">${String(i + 1).padStart(2, '0')}</span><span class="service-name">${esc(tr.name)}</span><span class="service-price">${t('common.from')} ${money(x.price)}</span><span aria-hidden="true">${x.id === currentService ? '−' : '+'}</span></button><div class="service-detail" id="service-${esc(x.id)}" ${x.id === currentService ? '' : 'hidden'}><p>${esc(tr.description)}</p><button class="text-link" style="background:none;padding:0" data-add="${esc(x.id)}">${t('services.addToCalc')}</button></div></div>`;
    }).join('') || `<p class="empty">${t('common.none')}</p>`;

    if (s) {
      const tr = getServiceTranslation(s);
      $('serviceVisual').innerHTML = `<img src="${image(s.image)}" alt="${t('common.demo')}: ${esc(tr.name)}" loading="lazy"><div class="service-caption"><span>${esc(tr.category)} / ${esc(tr.name)}</span><span>${esc(tr.duration)}</span></div>`;
    } else {
      $('serviceVisual').innerHTML = `<div class="service-caption">${t('common.none')}</div>`;
    }
    attachImageFallback();
  }

  $('serviceList').addEventListener('click', e => {
    const t = e.target.closest('[data-service]');
    const a = e.target.closest('[data-add]');
    if (t) {
      currentService = t.dataset.service;
      renderServices();
      $('serviceList').querySelector(`[data-service="${CSS.escape(currentService)}"]`)?.focus();
    }
    if (a) {
      selected.add(a.dataset.add);
      renderCalculator();
      $('calculator').scrollIntoView();
    }
  });

  const carSvg = `<svg viewBox="0 0 340 300" role="img" aria-label="${t('calc.carMapAria')}"><defs><linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#62665f"/><stop offset="1" stop-color="#a7aaa0"/></linearGradient></defs><g transform="translate(170 150)"><g fill="#30332f"><rect x="-68" y="-105" width="20" height="51" rx="8"/><rect x="48" y="-105" width="20" height="51" rx="8"/><rect x="-68" y="53" width="20" height="51" rx="8"/><rect x="48" y="53" width="20" height="51" rx="8"/></g><path d="M-53 -120 Q-32 -139 0 -139T53 -120Q65 -103 65 -57V86Q63 129 35 138H-35Q-63 129 -65 86V-57Q-65 -103 -53 -120Z" fill="#bfc0b7" stroke="#686b61" stroke-width="2"/><path class="zone" data-zone="bumper" d="M-53 -120Q-31 -139 0 -139T53 -120L48 -106Q0 -118 -48 -106Z"/><path class="zone" data-zone="hood" d="M-43 -105Q0 -117 43 -105L39 -62Q0 -75 -39 -62Z"/><path class="zone" data-zone="fenders" d="M-53 -118L-43 -105 -39 -62 -51 -43 -63 -57V-92Z M53 -118L43 -105 39 -62 51 -43 63 -57V-92Z"/><path fill="url(#glass)" stroke="#55594f" d="M-39 -58Q0 -71 39 -58L32 -26Q0 -32 -32 -26Z"/><path class="zone" data-zone="mirrors" d="M-52 -48Q-76 -58 -79 -39L-60 -32Z M52 -48Q76 -58 79 -39L60 -32Z"/><path class="zone" data-zone="roof" d="M-31 -22Q0 -29 31 -22V41Q0 48 -31 41Z"/><path fill="url(#glass)" stroke="#55594f" d="M-33 45Q0 52 33 45L41 78Q0 88 -41 78Z"/><path class="zone" data-zone="doors" d="M-51 -39L-36 -24 -36 44 -48 77 -57 74 -57 -35Z M51 -39L36 -24 36 44 48 77 57 74 57 -35Z"/><path class="zone" data-zone="sills" d="M-63 -34H-58V78L-64 92Z M63 -34H58V78L64 92Z"/><path class="zone" data-zone="rear" d="M-43 84Q0 94 43 84L58 89Q57 128 33 136H-33Q-57 128 -58 89Z"/><path d="M-48 -116l-5 10 18 1 2 -6zM48 -116l5 10-18 1-2 -6z" fill="#fdfaf1"/><path d="M-46 119l19 8M46 119l-19 8" stroke="#885442" stroke-width="4" stroke-linecap="round"/></g><g fill="#66685e" font-family="Arial,sans-serif" font-size="11"><text x="10" y="25">${t('calc.carFront')}</text><path d="M10 31H92L116 46" stroke="#909187" fill="none"/><text x="267" y="260">${t('calc.carRear')}</text><path d="M249 255L224 244" stroke="#909187" fill="none"/></g></svg>`;

  $('carMap').innerHTML = carSvg;

  function renderCalculator() {
    const services = activeServices();
    selected = new Set([...selected].filter(id => services.some(s => s.id === id)));

    $('calcServices').innerHTML = services.map(s => `<label class="check-row"><input type="checkbox" value="${esc(s.id)}" ${selected.has(s.id) ? 'checked' : ''}><span>${esc(s.name)}</span><span>${money(s.price)}</span></label>`).join('') || `<p class="small muted">${t('common.none')}</p>`;

    const pkgBtns = data.packages.map(p => {
      const tr = getPackageTranslation(p);
      return `<button type="button" data-package="${esc(p.id)}" aria-pressed="${p.id === packageNow()?.id}">${esc(tr.name)}</button>`;
    }).join('');
    $('packageButtons').innerHTML = pkgBtns;
    updateTotal();
  }

  function updateTotal() {
    const p = packageNow();
    const pkgTr = getPackageTranslation(p);
    const ppf = activeServices().some(s => s.id === 'ppf') && selected.has('ppf');

    $('carMap').querySelectorAll('[data-zone]').forEach(z => z.classList.toggle('active', ppf && p?.zones.includes(z.dataset.zone)));

    $('packageButtons').querySelectorAll('button').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.package === p?.id));
      b.disabled = !activeServices().some(s => s.id === 'ppf');
    });

    $('zoneDescription').textContent = ppf ? (pkgTr.description || t('calc.zoneDescDefault')) : t('calc.zoneDescDefault');

    const factor = vehicleFactors[$('vehicleType').value] || 1;
    const lines = activeServices().filter(s => selected.has(s.id)).map(s => ({
      name: s.id === 'ppf' ? `${s.name} · ${pkgTr.name || ''}` : s.name,
      price: Math.round(Number(s.price) * factor * (s.id === 'ppf' ? p?.factor || 1 : 1) / 1000) * 1000
    }));
    const total = lines.reduce((n, l) => n + l.price, 0);
    $('totalPrice').textContent = money(total);
    $('selectedSummary').innerHTML = lines.map(l => `<div class="summary-line"><span>${esc(l.name)}</span><span>${money(l.price)}</span></div>`).join('') || `<p class="muted">${t('calc.summaryEmpty')}</p>`;
    $('applyQuote').setAttribute('aria-disabled', String(!lines.length));
    $('applyQuote').classList.toggle('disabled', !lines.length);
    return { lines, total };
  }

  $('calcServices').addEventListener('change', e => {
    if (e.target.matches('input[type=checkbox]')) {
      if (e.target.checked) selected.add(e.target.value); else selected.delete(e.target.value);
      updateTotal();
    }
  });

  $('packageButtons').addEventListener('click', e => {
    const b = e.target.closest('[data-package]');
    if (!b) return;
    packageId = b.dataset.package;
    selected.add('ppf');
    renderCalculator();
    $('packageButtons').querySelector(`[data-package="${CSS.escape(packageId)}"]`)?.focus();
  });

  $('vehicleType').addEventListener('change', updateTotal);

  $('applyQuote').addEventListener('click', e => {
    const q = updateTotal();
    if (!q.lines.length) { e.preventDefault(); return; }
    quote = q;
    const form = $('booking');
    form.elements.services.value = q.lines.map(l => l.name).join(', ');
    form.elements.car.value = $('vehicleModel').value.trim() || $('vehicleType').selectedOptions[0].textContent;
    $('bookingQuote').hidden = false;
    $('bookingQuote').textContent = `${t('contact.quotePrefix')}${money(q.total)}`;
  });

  function renderWorks() {
    const categories = [t('works.filterAll'), ...new Set(data.projects.map(p => {
      const tr = getProjectTranslation(p);
      return tr.category;
    }))];
    if (!categories.includes(filter)) filter = t('works.filterAll');

    $('workFilters').innerHTML = categories.map(c => `<button class="filter-btn" data-filter="${esc(c)}" aria-pressed="${c === filter}">${esc(c)}</button>`).join('');

    const list = data.projects.filter(p => {
      const tr = getProjectTranslation(p);
      return filter === t('works.filterAll') || tr.category === filter;
    });

    $('workGrid').innerHTML = list.map(p => {
      const tr = getProjectTranslation(p);
      return `<button class="work-card" data-project="${esc(p.id)}"><div class="work-image"><img src="${image(p.image)}" alt="${t('common.demo')}: ${esc(tr.name)}" loading="lazy"></div><div class="work-info"><span class="work-name">${esc(tr.name)}</span><span class="muted">${esc(tr.service)}</span><span class="work-arrow" aria-hidden="true">↗</span></div></button>`;
    }).join('') || `<p>${t('common.none')}</p>`;
    attachImageFallback();
  }

  $('workFilters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (b) {
      filter = b.dataset.filter;
      renderWorks();
      [...$('workFilters').children].find(x => x.dataset.filter === filter)?.focus();
    }
  });

  const dlg = $('projectDialog');
  $('workGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-project]');
    if (!b) return;
    const p = data.projects.find(x => x.id === b.dataset.project);
    if (!p) return;
    const tr = getProjectTranslation(p);
    $('projectContent').innerHTML = `<img src="${image(p.image)}" alt="${esc(tr.name)} — ${t('common.demo')}"><h3>${esc(tr.name)}</h3><p class="small muted">${esc(tr.service)} / ${t('common.demo')}</p><p>${esc(tr.description)}</p><button class="btn primary" data-project-book>${t('works.discussBtn')}</button>`;
    attachImageFallback();
    dlg.showModal();
  });

  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
    if (e.target.closest('[data-project-book]')) {
      const name = $('projectContent').querySelector('h3').textContent;
      $('booking').elements.note.value = `${t('works.notePrefix')}${name}`;
      dlg.close();
      $('booking').scrollIntoView();
    }
  });

  $('compareRange').addEventListener('input', e => $('compareFrame').style.setProperty('--position', `${e.target.value}%`));

  function renderReview() {
    const list = data.reviews;
    reviewIndex = list.length ? (reviewIndex + list.length) % list.length : 0;
    const r = list[reviewIndex];
    if (r) {
      const tr = getReviewTranslation(r);
      const stars = '★'.repeat(Math.min(5, Math.max(0, Number(r.rating) || 0))) + '☆'.repeat(5 - Math.min(5, Math.max(0, Number(r.rating) || 0)));
      $('reviewBlock').innerHTML = `<div class="review-stars" aria-label="${Number(r.rating)} ${t('common.from')} 5">${stars}</div><p class="review-quote">«${esc(tr.text)}»</p><div class="review-person">${esc(tr.name)} <span class="muted">/ ${esc(tr.car)} · ${t('common.demo')}</span></div>`;
    } else {
      $('reviewBlock').innerHTML = `<p class="empty">${t('common.none')}</p>`;
    }
    $('reviewCount').textContent = list.length ? `${reviewIndex + 1} / ${list.length}` : '0 / 0';
    $('prevReview').disabled = $('nextReview').disabled = list.length < 2;
  }

  $('prevReview').addEventListener('click', () => { reviewIndex--; renderReview(); });
  $('nextReview').addEventListener('click', () => { reviewIndex++; renderReview(); });

  function renderFaq() {
    $('faqList').innerHTML = data.faqs.map(f => {
      const tr = getFaqTranslation(f);
      return `<details><summary>${esc(tr.q)}</summary><p>${esc(tr.a)}</p></details>`;
    }).join('') || `<p class="empty">${t('common.none')}</p>`;
  }

  $('booking').elements.services.addEventListener('input', () => { quote = null; $('bookingQuote').hidden = true; });
  $('booking').elements.car.addEventListener('input', () => { quote = null; $('bookingQuote').hidden = true; });

  $('booking').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const message = $('formMessage');
    if (!fields.name.trim() || !fields.phone.trim() || !fields.car.trim()) {
      message.textContent = t('contact.errorMsg');
      return;
    }
    const fresh = load();
    fresh.requests.unshift({ ...fields, id: uid(), total: quote?.total ?? null, status: 'Новая', created: new Date().toISOString(), demo: true });
    if (!save(fresh)) {
      message.textContent = t('contact.storageError');
      return;
    }
    data = fresh;
    quote = null;
    form.reset();
    $('bookingQuote').hidden = true;
    message.textContent = Vanta.sessionOnly ? t('contact.sessionMsg') : t('contact.successMsg');
  });

  const nav = $('navlinks'), menu = $('menuToggle');
  function closeMenu() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', t('common.menuOpen'));
  }
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? t('common.menuClose') : t('common.menuOpen'));
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  function render() {
    setSettings();
    renderServices();
    renderCalculator();
    renderWorks();
    renderReview();
    renderFaq();
    window.I18n?.translatePage?.();
  }

  window.addEventListener('storage', e => { if (e.key === KEY || e.key === null) { data = load(); render(); } });
  window.addEventListener('pageshow', e => { if (e.persisted) { data = load(); render(); } });
  window.addEventListener('vanta:site', () => { data = load(); render(); });
  window.addEventListener('vanta:langchange', () => { render(); });

  render();
})();
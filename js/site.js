(() => {
  'use strict';
  const {load, save, money, esc, image, rawImage, uid, KEY} = Vanta;
  const $ = id => document.getElementById(id);
  const t = (path) => window.I18n?.t?.(path) ?? path;

  let data = load();
  let currentService = null;
  let filter = '';
  let reviewIndex = 0;
  let quote = null;
  let selected = new Set(['ppf']);
  let packageId = 'front';

  const vehicleFactors = { compact: .9, sedan: 1, suv: 1.2, large: 1.4 };
  const activeServices = () => data.services.filter(s => s.active !== false);

  const attachImageFallback = (root = document) => root.querySelectorAll('img').forEach(img => {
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
    return { ...proj, ...proj.translations?.[lang] };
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
    $('heroImage').src = rawImage(s.heroImage);
    examples.forEach(button => {
      button.querySelector('img').src = rawImage(s[button.dataset.before]);
    });
    showExample(activeExample);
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

  // Weights are percentages of the base PPF price. Each panel has one unique ID.
  // The default package increments are 100, 65 and 205 respectively.
  const panels = [
    ['bumper', 30, 160, 26, 'M76 45Q81 9 128 7H192Q239 9 244 45Q160 30 76 45Z'],
    ['hood', 36, 160, 79, 'M96 45Q160 35 224 45L216 114Q160 99 104 114Z'],
    ['roof', 60, 160, 192, 'M116 152Q160 145 204 152L205 230Q160 237 115 230Z'],
    ['trunk', 40, 160, 289, 'M101 270Q160 284 219 270L223 307Q160 316 97 307Z'],
    ['rearBumper', 45, 160, 329, 'M74 306Q160 325 246 306Q243 349 205 349H115Q77 349 74 306Z']
  ];
  const sides = [
    ['fender', 13, 73, 85, 'M53 117Q53 65 75 49L92 46L100 113L85 128Z'],
    ['mirror', 4, 31, 126, 'M51 120Q12 100 13 132Q18 144 49 134Z'],
    ['frontDoor', 13, 70, 166, 'M51 122L86 134L91 192H48Z'],
    ['backDoor', 13, 70, 222, 'M48 196H91L86 249L51 259Z'],
    ['sill', 6.5, 30, 198, 'M20 151L44 143L41 251L20 259Z'],
    ['rearFender', 30, 74, 278, 'M52 264L88 253L98 270L93 305L70 301Q55 294 52 264Z']
  ];
  const weights = new Map();
  function panel([key, weight, x, y, path], side = '') {
    const id = key + side;
    weights.set(id, weight);
    return `<g class="zone" data-zone="${id}" role="button" tabindex="0"
      transform="${side === 'Right' ? 'translate(320 0) scale(-1 1)' : 'translate(0 0)'}">
      <path class="panel" d="${path}"/>
      <g class="marker" transform="translate(${x} ${y}) scale(${side === 'Right' ? -1 : 1} 1)">
        <circle r="9"/><path class="plus" d="M-4 0H4M0 -4V4"/><path class="tick" d="M-4 0L-1 3L4 -3"/>
      </g></g>`;
  }

  const map = $('carMap');
  map.innerHTML = `<svg viewBox="0 0 320 356" role="group" aria-describedby="mapHint">
    <defs>
      <linearGradient id="glass" x2=".35" y2="1">
        <stop stop-color="#252c30"/><stop offset=".55" stop-color="#657075"/><stop offset="1" stop-color="#363c3f"/>
      </linearGradient>
    </defs>
    <g fill="url(#glass)" stroke="#454947" stroke-linejoin="round">
      <path d="M93 46Q160 29 227 46L234 120V253L224 313H96L86 253V120Z" fill="var(--line)"/>
      <path d="M104 118Q160 103 216 118L205 148Q160 140 115 148Z"/>
      <path d="M99 122L112 154L111 230L95 256L93 192Z M221 122L208 154L209 230L225 256L227 192Z"/>
      <path d="M115 234Q160 241 205 234L218 266Q160 280 102 266Z"/>
    </g>
    ${panels.map(p => panel(p)).join('')}
    ${sides.map(p => panel(p, 'Left') + panel(p, 'Right')).join('')}
    <g pointer-events="none" fill="none" stroke-linecap="round">
      <path d="M83 39L104 32M237 39L216 32" stroke="#fff9e6" stroke-width="5"/>
      <path d="M84 314L112 320M236 314L208 320" stroke="#9d3529" stroke-width="5"/>
      <path d="M108 49L116 100M212 49L204 100M59 181H68M59 237H68M261 181H252M261 237H252" stroke="var(--ink)" opacity=".35" stroke-width="2"/>
    </g>
  </svg>`;

  // Expand the existing admin groups before comparing or charging for coverage.
  const pair = key => [key + 'Left', key + 'Right'];
  const groups = {
    fenders: pair('fender'), mirrors: pair('mirror'), sills: pair('sill'),
    doors: [...pair('frontDoor'), ...pair('backDoor')],
    rear: ['trunk', 'rearBumper', ...pair('rearFender')]
  };
  const coverage = pkg => new Set(pkg.zones.flatMap(key => groups[key] || [key]));
  const zoneName = id => t('calc.parts.' + id);
  let zones = new Set();

  function choosePackage(pkg) {
    packageId = pkg.id;
    zones = coverage(pkg);
    selected.add('ppf');
  }

  function filmFactor(pkg) {
    if (pkg) return pkg.factor;
    // Keep the largest fully covered package tariff, then charge only for extras.
    let included = new Set();
    let percent = 0;
    for (const candidate of data.packages) {
      const parts = coverage(candidate);
      if (parts.size > included.size && [...parts].every(id => zones.has(id))) {
        included = parts;
        percent = candidate.factor * 100;
      }
    }
    for (const id of zones) {
      if (!included.has(id)) percent += weights.get(id);
    }
    return percent / 100;
  }

  function renderCalculator() {
    const services = activeServices();
    selected = new Set([...selected].filter(id => services.some(s => s.id === id)));
    if (packageId) zones = coverage(data.packages.find(p => p.id === packageId) || data.packages[0]);

    $('calcServices').innerHTML = services.map(s => `<label class="check-row"><input type="checkbox" value="${esc(s.id)}"><span>${esc(getServiceTranslation(s).name)}</span><span></span></label>`).join('') || `<p class="small muted">${t('common.none')}</p>`;
    $('packageButtons').innerHTML = data.packages.map(p =>
      `<button type="button" data-package="${esc(p.id)}">${esc(getPackageTranslation(p).name)}</button>`
    ).join('');
    map.querySelector('svg').setAttribute('aria-label', t('calc.carMapAria'));
    updateTotal();
  }

  function updateTotal() {
    const services = activeServices();
    const available = services.some(s => s.id === 'ppf');
    const ppf = available && selected.has('ppf');
    const pkg = data.packages.find(p => p.id === packageId) || data.packages.find(p => {
      const parts = coverage(p);
      return parts.size === zones.size && [...parts].every(id => zones.has(id));
    });
    const packageInfo = pkg && getPackageTranslation(pkg);
    const factor = vehicleFactors[$('vehicleType').value] || 1;
    const multiplier = filmFactor(pkg);
    const lines = [];
    let filmPrice = 0;
    $('calcServices').querySelectorAll('input').forEach((input, i) => {
      const s = services[i];
      const film = s.id === 'ppf';
      const price = Math.round(s.price * factor * (film ? multiplier : 1) / 1000) * 1000;
      input.checked = selected.has(s.id);
      input.parentElement.lastElementChild.textContent = money(price);
      if (!input.checked) return;
      let name = getServiceTranslation(s).name;
      let details = '';
      if (film) {
        filmPrice = price;
        name += ' · ' + (packageInfo?.name || t('calc.custom'));
        details = [...zones].map(zoneName).join(', ');
      }
      lines.push({ name, price, details });
    });

    map.querySelectorAll('[data-zone]').forEach(el => {
      const id = el.dataset.zone;
      el.setAttribute('aria-label', zoneName(id));
      el.setAttribute('aria-pressed', String(ppf && zones.has(id)));
      el.setAttribute('aria-disabled', String(!available));
      el.setAttribute('tabindex', available ? '0' : '-1');
    });
    $('packageButtons').querySelectorAll('button').forEach(b => {
      b.setAttribute('aria-pressed', String(ppf && b.dataset.package === pkg?.id));
      b.disabled = !available;
    });
    $('mapHint').textContent = t('calc.hint');
    $('clearZones').disabled = !ppf;
    $('zoneDescription').textContent = !available ? t('calc.unavailable') :
      ppf ? `${t('calc.chosen')} ${zones.size} · ${money(filmPrice)}` : t('calc.zoneDescDefault');

    const total = lines.reduce((n, l) => n + l.price, 0);
    $('totalPrice').textContent = money(total);
    $('selectedSummary').innerHTML = lines.map(l => `
      <div class="summary-line">
        <span>${esc(l.name)}${l.details ? `<small>${esc(packageInfo?.description || l.details)}</small>` : ''}</span>
        <span>${money(l.price)}</span>
      </div>`).join('') || `<p class="muted">${t('calc.summaryEmpty')}</p>`;
    $('applyQuote').setAttribute('aria-disabled', String(!lines.length));
    $('applyQuote').classList.toggle('disabled', !lines.length);
    return { lines, total };
  }

  $('calcServices').addEventListener('change', e => {
    if (e.target.checked) selected.add(e.target.value); else selected.delete(e.target.value);
    updateTotal();
  });

  $('packageButtons').addEventListener('click', e => {
    const b = e.target.closest('[data-package]');
    if (!b) return;
    choosePackage(data.packages.find(p => p.id === b.dataset.package));
    updateTotal();
  });

  function clearZones() {
    packageId = data.packages[0].id;
    zones = coverage(data.packages[0]);
    selected.delete('ppf');
  }

  $('clearZones').addEventListener('click', () => {
    clearZones();
    updateTotal();
  });

  function togglePanel(e) {
    const el = e.target.closest('[data-zone]');
    if (!el || el.getAttribute('aria-disabled') === 'true') return;
    if (e.type === 'keydown') {
      if (!['Enter', ' '].includes(e.key)) return;
      e.preventDefault();
      if (e.repeat) return;
    }
    const id = el.dataset.zone;
    if (!selected.has('ppf')) zones.clear();
    if (zones.has(id)) zones.delete(id); else zones.add(id);
    packageId = null;
    if (zones.size) selected.add('ppf');
    else clearZones();
    updateTotal();
    $('mapHint').textContent = zoneName(id) + ' · ' + t(selected.has('ppf') && zones.has(id) ? 'calc.added' : 'calc.removed');
  }
  map.addEventListener('click', togglePanel);
  map.addEventListener('keydown', togglePanel);
  for (const event of ['pointerover', 'focusin']) {
    map.addEventListener(event, e => {
      const el = e.target.closest('[data-zone]');
      if (el) $('mapHint').textContent = zoneName(el.dataset.zone);
    });
  }
  for (const event of ['pointerleave', 'focusout']) {
    map.addEventListener(event, () => { $('mapHint').textContent = t('calc.hint'); });
  }

  $('vehicleType').addEventListener('change', updateTotal);

  $('applyQuote').addEventListener('click', e => {
    const q = updateTotal();
    if (!q.lines.length) { e.preventDefault(); return; }
    quote = q;
    const form = $('booking');
    form.elements.services.value = q.lines.map(l => l.details ? l.name + ' — ' + l.details : l.name).join('; ');
    form.elements.car.value = $('vehicleModel').value.trim() || $('vehicleType').selectedOptions[0].textContent;
    $('bookingQuote').hidden = false;
    $('bookingQuote').textContent = `${t('contact.quotePrefix')}${money(q.total)}`;
  });

  const filters = $('workFilters');
  const grid = $('workGrid');
  const dlg = $('projectDialog');

  function renderWorks() {
    const categories = new Map([['', { label: t('works.filterAll'), count: data.projects.length }]]);
    for (const project of data.projects) {
      const key = project.category;
      if (!key) continue;
      if (!categories.has(key)) categories.set(key, { label: getProjectTranslation(project).category, count: 0 });
      categories.get(key).count++;
    }
    if (!categories.has(filter)) filter = '';
    filters.setAttribute('aria-label', t('works.filters'));
    filters.innerHTML = Array.from(categories, ([key, {label, count}]) =>
      `<button class="filter-btn" data-filter="${esc(key)}" aria-pressed="${key === filter}">${esc(label)} <span>${count}</span></button>`
    ).join('');
    dlg.querySelector('[data-close]').setAttribute('aria-label', t('common.close'));
    renderCards();
  }

  function renderCards() {
    const list = data.projects.filter(p => !filter || p.category === filter);
    grid.innerHTML = list.map(p => {
      const tr = getProjectTranslation(p);
      return `<button class="work-card" data-project="${esc(p.id)}" aria-haspopup="dialog">
        <span class="work-image"><img src="${image(p.image)}" alt="" loading="lazy" decoding="async"></span>
        <span class="work-info">
          <span class="work-name">${esc(tr.name)}</span>
          <span class="work-service">${esc(tr.service)}</span>
          <span class="work-arrow" aria-hidden="true">↗</span>
        </span>
      </button>`;
    }).join('');
    attachImageFallback(grid);
  }

  filters.addEventListener('click', e => {
    const button = e.target.closest('[data-filter]');
    if (!button || button.dataset.filter === filter) return;
    filter = button.dataset.filter;
    for (const item of filters.children) item.setAttribute('aria-pressed', item === button);
    renderCards();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      [...grid.children].forEach((card, i) => card.animate(
        [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
        { duration: 360, delay: Math.min(i, 6) * 45, easing: 'ease-out', fill: 'backwards' }
      ));
    }
  });

  grid.addEventListener('click', e => {
    const button = e.target.closest('[data-project]');
    if (!button) return;
    const p = data.projects.find(x => x.id === button.dataset.project);
    if (!p) return;
    const tr = getProjectTranslation(p);
    const photos = [p.image, p.detail].filter(Boolean);
    $('projectContent').innerHTML = `
      <div class="project-photos">
        ${photos.map((src, i) => `<img src="${image(src)}" alt="${esc(tr.name)} · ${t('works.photo')} ${i+1}" ${i ? 'hidden' : ''}>`).join('')}
        ${photos.length > 1 ? `<div class="photo-nav">
          <button data-step="-1" aria-label="${t('works.prev')}">←</button>
          <span aria-live="polite">1 / ${photos.length}</span>
          <button data-step="1" aria-label="${t('works.next')}">→</button>
        </div>` : ''}
      </div>
      <div class="project-copy">
        <h3 id="projectTitle">${esc(tr.name)}</h3>
        <strong>${esc(tr.service)}</strong>
        <p>${esc(tr.description)}</p>
        ${tr.duration ? `<div class="project-duration">${t('works.duration')} <b>${esc(tr.duration)}</b></div>` : ''}
        <button class="btn primary" data-project-book>${t('works.discussBtn')}</button>
      </div>`;
    attachImageFallback(dlg);
    dlg.showModal();
    dlg.scrollTop = 0;
  });

  function changePhoto(step) {
    const photos = dlg.querySelectorAll('.project-photos img');
    if (photos.length < 2) return;
    const current = [...photos].findIndex(photo => !photo.hidden);
    const next = (current + step + photos.length) % photos.length;
    photos[current].hidden = true;
    photos[next].hidden = false;
    dlg.querySelector('.photo-nav span').textContent = `${next + 1} / ${photos.length}`;
  }

  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') changePhoto(-1);
    if (e.key === 'ArrowRight') changePhoto(1);
  });

  dlg.addEventListener('click', e => {
    const step = e.target.closest('[data-step]');
    if (step) changePhoto(Number(step.dataset.step));
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
    if (e.target.closest('[data-project-book]')) {
      const name = $('projectContent').querySelector('h3').textContent;
      $('booking').elements.note.value = `${t('works.notePrefix')}${name}`;
      dlg.close();
      $('booking').scrollIntoView();
    }
  });

  const examples = document.querySelectorAll('.compare-options button');
  const range = $('compareRange');
  const frame = $('compareFrame');
  let activeExample = examples[0];

  function showExample(button) {
    activeExample = button;
    examples.forEach(item => item.setAttribute('aria-pressed', item === button));
    const {example, before, after} = button.dataset;
    const title = t(`comparison.${example}`);
    for (const side of ['before', 'after']) {
      const img = $(side + 'Image');
      img.src = rawImage(data.settings[button.dataset[side]]);
      img.alt = `${title} — ${t('comparison.' + side)}`;
    }
    $('compareDemo').hidden = ![before, after].some(key => data.settings[key].startsWith('assets/comparison/'));
    range.setAttribute('aria-label', `${title} — ${t('comparison.title')}`);
    updateDivider();
  }

  function updateDivider() {
    const position = range.valueAsNumber;
    frame.style.setProperty('--position', position + '%');
    frame.querySelector('.before-tag').hidden = position < 24;
    frame.querySelector('.after-tag').hidden = position > 76;
    range.setAttribute('aria-valuetext', `${t('comparison.before')} ${Math.round(position)}%, ${t('comparison.after')} ${100 - Math.round(position)}%`);
  }

  examples.forEach(button => button.addEventListener('click', () => {
    if (activeExample === button) return;
    range.value = 50;
    showExample(button);
  }));
  range.addEventListener('input', updateDivider);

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
  const header = menu.closest('header');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', t(open ? 'common.menuClose' : 'common.menuOpen'));
  }

  menu.addEventListener('click', e => {
    const open = !nav.classList.contains('open');
    setMenu(open);
    if (open && e.detail === 0) nav.querySelector('a').focus({ preventScroll: true });
  });
  document.addEventListener('click', e => {
    if (nav.classList.contains('open') && (!header.contains(e.target) || e.target.closest('a'))) setMenu(false);
  });
  header.addEventListener('focusout', e => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  matchMedia('(max-width: 1040px)').addEventListener('change', () => setMenu(false));

  function render() {
    nav.setAttribute('aria-label', t('nav.label'));
    header.querySelector('.brand').setAttribute('aria-label', 'VANTA Detailing, ' + t('nav.home'));
    header.querySelector('[data-lang-switcher]').setAttribute('aria-label', t('nav.language'));
    setMenu(nav.classList.contains('open'));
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
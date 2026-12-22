(() => {
  'use strict';
  const {load, save, money, esc, image, rawImage, uid, KEY} = Vanta;
  const $ = id => document.getElementById(id);
  const t = (path) => window.I18n?.t?.(path) ?? path;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const running = new Set();

  function enter(element, transform, duration = 300, delay = 0, opacity = 0) {
    if (reducedMotion.matches || !element?.animate) return;
    for (const previous of element.getAnimations()) {
      if (running.has(previous)) previous.cancel();
    }
    const animation = element.animate(
      [{ opacity, transform }, { opacity: 1, transform: 'none' }],
      { duration, delay, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'backwards' }
    );
    running.add(animation);
    animation.onfinish = animation.oncancel = () => running.delete(animation);
  }

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) running.forEach(animation => animation.cancel());
  });

  const reveals = window.IntersectionObserver && new IntersectionObserver(entries => {
    let previousGroup;
    let delay = 0;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      reveals.unobserve(target);
      target.classList.remove('awaiting');
      if (reducedMotion.matches || target.matches(':focus-within')) continue;
      const group = target.parentElement;
      delay = group === previousGroup ? Math.min(delay + 85, 255) : 0;
      previousGroup = group;
      target.style.setProperty('--delay', delay + 'ms');
      target.classList.add('entered');
      setTimeout(() => {
        target.classList.remove('entered');
        target.style.removeProperty('--delay');
      }, 1100 + delay);
    }
  }, { rootMargin: '0px 0px -32px' });

  function watchReveals(elements) {
    if (!reveals || reducedMotion.matches) return;
    for (const element of elements) {
      element.classList.add('awaiting');
      reveals.observe(element);
    }
  }

  function revealSections() {
    watchReveals(document.querySelectorAll(`
      .section-head, .studio-photo, .about-layout > div:last-child, .approach-strip > div,
      .service-list, .service-visual, .builder-controls, .builder-map, .comparison-copy,
      .compare-view, .process-list li, .reviews-faq > div, .contact-card, #booking
    `));
  }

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
      return `<div class="service-item"><button class="service-toggle" data-service="${esc(x.id)}" aria-expanded="${x.id === currentService}" aria-controls="service-${esc(x.id)}"><span class="service-index">${String(i + 1).padStart(2, '0')}</span><span class="service-name">${esc(tr.name)}</span><span class="service-price">${t('common.startingPrice').replace('{price}', money(x.price))}</span><span aria-hidden="true">${x.id === currentService ? '−' : '+'}</span></button><div class="service-detail" id="service-${esc(x.id)}" ${x.id === currentService ? '' : 'hidden'}><p>${esc(tr.description)}</p><button class="text-link" style="background:none;padding:0" data-add="${esc(x.id)}">${t('services.addToCalc')}</button></div></div>`;
    }).join('') || `<p class="empty">${t('common.none')}</p>`;

    showService(s);
  }

  function showService(service) {
    const visual = $('serviceVisual');
    if (!service) {
      visual.innerHTML = `<div class="service-caption">${t('common.none')}</div>`;
      return;
    }
    if (!visual.querySelector('img')) {
      visual.innerHTML = '<img loading="lazy"><div class="service-caption"><span></span><span></span></div>';
    }
    const tr = getServiceTranslation(service);
    const photo = visual.querySelector('img');
    const src = rawImage(service.image);
    if (photo.getAttribute('src') !== src) photo.src = src;
    photo.alt = `${t('common.demo')}: ${tr.name}`;
    const [name, duration] = visual.querySelectorAll('.service-caption span');
    name.textContent = `${tr.category} / ${tr.name}`;
    duration.textContent = tr.duration;
    attachImageFallback(visual);
  }

  $('serviceList').addEventListener('click', e => {
    const t = e.target.closest('[data-service]');
    const a = e.target.closest('[data-add]');
    if (t && currentService !== t.dataset.service) {
      currentService = t.dataset.service;
      for (const button of $('serviceList').querySelectorAll('[data-service]')) {
        const active = button === t;
        button.setAttribute('aria-expanded', active);
        button.lastElementChild.textContent = active ? '−' : '+';
        button.nextElementSibling.hidden = !active;
      }
      showService(activeServices().find(service => service.id === currentService));
      enter(document.querySelector('.service-detail:not([hidden])'), 'translateY(-7px)');
      enter(document.querySelector('.service-visual img'), 'scale(1.045)', 420, 0, .5);
      enter(document.querySelector('.service-caption'), 'translateY(10px)');
      t.focus();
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
    const price = $('totalPrice');
    const formatted = money(total);
    if (price.textContent !== formatted) {
      price.textContent = formatted;
      enter(price, 'translateY(6px)', 220, 0, .55);
    }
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
    choices.clear();
    selected.forEach(id => choices.add(id));
    inputs.services.value = '';
    inputs.car.value = $('vehicleModel').value.trim() || $('vehicleType').selectedOptions[0].textContent;
    renderBooking();
  });

  const filters = $('workFilters');
  const grid = $('workGrid');
  const dlg = $('projectDialog');

  function renderWorks(translating) {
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
    if (translating) {
      for (const card of grid.children) {
        const project = data.projects.find(p => p.id === card.dataset.project);
        const tr = getProjectTranslation(project);
        card.querySelector('.work-name').textContent = tr.name;
        card.querySelector('.work-service').textContent = tr.service;
      }
    } else {
      renderCards();
    }
  }

  function renderCards(filtered = false) {
    if (reveals) for (const card of grid.children) reveals.unobserve(card);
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
    if (!filtered) watchReveals(grid.children);
  }

  filters.addEventListener('click', e => {
    const button = e.target.closest('[data-filter]');
    if (!button || button.dataset.filter === filter) return;
    filter = button.dataset.filter;
    for (const item of filters.children) item.setAttribute('aria-pressed', item === button);
    renderCards(true);
    [...grid.children].forEach((card, i) =>
      enter(card, 'translateY(12px)', 360, Math.min(i, 4) * 45)
    );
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
    enter(photos[next], `translateX(${step * 3}%) scale(1.03)`, 320, 0, .5);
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
    enter(frame, 'scale(.99)', 280, 0, .6);
  }));
  range.addEventListener('input', updateDivider);

  function renderReview() {
    const list = data.reviews;
    reviewIndex = list.length ? (reviewIndex + list.length) % list.length : 0;
    const r = list[reviewIndex];
    if (r) {
      const tr = getReviewTranslation(r);
      const stars = '★'.repeat(Math.min(5, Math.max(0, Number(r.rating) || 0))) + '☆'.repeat(5 - Math.min(5, Math.max(0, Number(r.rating) || 0)));
      $('reviewBlock').innerHTML = `<div class="review-stars" aria-label="${t('common.rating').replace('{score}', Number(r.rating))}">${stars}</div><p class="review-quote">«${esc(tr.text)}»</p><div class="review-person">${esc(tr.name)} <span class="muted">/ ${esc(tr.car)} · ${t('common.demo')}</span></div>`;
    } else {
      $('reviewBlock').innerHTML = `<p class="empty">${t('common.none')}</p>`;
    }
    $('reviewCount').textContent = list.length ? `${reviewIndex + 1} / ${list.length}` : '0 / 0';
    $('prevReview').disabled = $('nextReview').disabled = list.length < 2;
  }

  function changeReview(step) {
    reviewIndex += step;
    renderReview();
    enter(document.querySelector('.review-quote'), `translateX(${step * 14}px)`);
    enter(document.querySelector('.review-person'), 'translateY(6px)', 240, 55);
  }

  $('prevReview').addEventListener('click', () => changeReview(-1));
  $('nextReview').addEventListener('click', () => changeReview(1));

  function renderFaq() {
    $('faqList').innerHTML = data.faqs.map(f => {
      const tr = getFaqTranslation(f);
      return `<details><summary>${esc(tr.q)}</summary><p>${esc(tr.a)}</p></details>`;
    }).join('') || `<p class="empty">${t('common.none')}</p>`;
  }

  const booking = $('booking');
  const done = $('bookingDone');
  const choices = new Set();
  const inputs = booking.elements;
  const requiredFields = ['car', 'date', 'name', 'phone'];

  const calendar = $('bookingCalendar');
  const dateButton = $('dateButton');
  let month;

  function localDate(date) {
    const pad = n => String(n).padStart(2, '0');
    return [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-');
  }

  const today = () => localDate(new Date());

  function formatBookingDate(value) {
    if (!value) return t('contact.dateFormat');
    if (document.documentElement.lang === 'kk') {
      const [year, monthNumber, day] = value.split('-');
      return Number(day) + ' ' + t('contact.months').split(' ')[monthNumber - 1] + ' ' + year;
    }
    return new Date(value + 'T12:00').toLocaleDateString(document.documentElement.lang, {
      day: 'numeric', month: 'long', year: 'numeric'
    });
  }

  function showBookingDate() {
    $('dateDisplay').textContent = formatBookingDate(inputs.date.value);
    dateButton.classList.toggle('has-date', !!inputs.date.value);
  }

  function renderMonth() {
    const lang = document.documentElement.lang;
    const first = localDate(month);
    const min = today();
    $('monthTitle').textContent = lang === 'kk'
      ? t('contact.months').split(' ')[month.getMonth()] + ' ' + month.getFullYear()
      : month.toLocaleDateString(lang, { month: 'long', year: 'numeric' });
    $('prevMonth').disabled = first <= min;
    $('prevMonth').setAttribute('aria-label', t('contact.prevMonth'));
    $('nextMonth').setAttribute('aria-label', t('contact.nextMonth'));
    $('calendarClose').setAttribute('aria-label', t('common.close'));
    const weekday = new Intl.DateTimeFormat(lang, { weekday: 'short' });
    const labels = lang === 'kk' ? t('contact.weekdays').split(' ') : null;
    const cells = Array.from({length: 7}, (_, i) =>
      `<span aria-hidden="true">${labels ? labels[i] : weekday.format(new Date(2024, 0, i + 1))}</span>`);
    const offset = (month.getDay() + 6) % 7;
    const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    for (let day = 1; day <= days; day++) {
      const value = first.slice(0, 8) + String(day).padStart(2, '0');
      cells.push(`<button type="button" data-day="${value}" aria-label="${esc(formatBookingDate(value))}"
        aria-pressed="${inputs.date.value === value}" ${value < min ? 'disabled' : ''}
        ${value === min ? 'aria-current="date"' : ''}
        ${day === 1 ? 'style="grid-column:' + (offset + 1) + '"' : ''}>${day}</button>`);
    }
    $('monthDays').innerHTML = cells.join('');
  }

  dateButton.onclick = () => {
    const selectedDate = inputs.date.value;
    month = new Date((selectedDate > today() ? selectedDate : today()) + 'T12:00');
    month.setDate(1);
    renderMonth();
    calendar.showModal();
    calendar.querySelector('[aria-pressed=true]:enabled, [aria-current=date]:enabled')?.focus();
  };
  function shiftMonth(step) {
    month.setMonth(month.getMonth() + step);
    renderMonth();
    if ($('prevMonth').disabled) $('nextMonth').focus();
  }
  $('prevMonth').onclick = () => shiftMonth(-1);
  $('nextMonth').onclick = () => shiftMonth(1);
  $('calendarClose').onclick = () => calendar.close();
  function selectDate(value) {
    if (value && value < today()) return renderMonth();
    inputs.date.value = value;
    showBookingDate();
    validateField(inputs.date);
    calendar.close();
  }
  $('monthDays').onclick = e => {
    if (e.target.dataset.day) selectDate(e.target.dataset.day);
  };
  $('chooseToday').onclick = () => selectDate(today());
  $('clearDate').onclick = () => selectDate('');
  calendar.onclick = e => {
    if (e.target === calendar && !calendar.matches(':hover')) calendar.close();
  };

  function validateField(field) {
    const invalid = field.name === 'date'
      ? field.value && field.value < today()
      : !field.value.trim();
    (field === inputs.date ? dateButton : field).setAttribute('aria-invalid', invalid ? 'true' : 'false');
    $(field.name + 'Hint').textContent = invalid ? t('contact.' + field.name + 'Error') : '';
    return !invalid;
  }

  function bookingTotal() {
    const services = activeServices().filter(s => choices.has(s.id));
    const lines = quote?.lines || services.map(s => ({name: getServiceTranslation(s).name, price: Number(s.price)}));
    const extra = inputs.services.value.trim();
    const total = extra || !lines.length ? null : lines.reduce((sum, line) => sum + line.price, 0);
    const names = lines.map(l => l.details ? l.name + ' — ' + l.details : l.name);
    if (extra) names.push(extra);
    const hint = quote ? t('contact.imported') : t('contact.base');
    $('bookingDetails').textContent = quote ? names.slice(0, lines.length).join(' · ') : '';
    const summary = `<span>${t('contact.estimate')}</span>
      <b>${total === null ? t('contact.unknown') : money(total)}</b>
      ${total === null ? '' : `<small>${hint}</small>`}`;
    if ($('bookingQuote').innerHTML !== summary) $('bookingQuote').innerHTML = summary;
    return { services: names.join('; '), total };
  }

  function renderBooking() {
    showBookingDate();
    inputs.services.setAttribute('aria-label', t('contact.extra'));
    const services = activeServices();
    for (const id of choices) {
      if (!services.some(s => s.id === id)) {
        choices.delete(id);
        quote = null;
      }
    }
    $('bookingOptions').innerHTML = services.map(s => `<label>
      <input type="checkbox" value="${esc(s.id)}" ${choices.has(s.id) ? 'checked' : ''}>
      <span>${esc(getServiceTranslation(s).name)}</span></label>`).join('');
    for (const key of requiredFields) {
      if ((key === 'date' ? dateButton : inputs[key]).getAttribute('aria-invalid') === 'true') validateField(inputs[key]);
    }
    bookingTotal();
  }

  $('bookingOptions').addEventListener('change', ({target}) => {
    if (target.checked) choices.add(target.value);
    else choices.delete(target.value);
    quote = null;
    bookingTotal();
  });
  booking.addEventListener('input', ({target}) => {
    if (target === inputs.car) quote = null;
    if (target === inputs.car || target === inputs.services) bookingTotal();
    if (target.getAttribute('aria-invalid') === 'true') validateField(target);
  });
  booking.addEventListener('focusout', ({target, relatedTarget}) => {
    // Submit validates the whole form. Avoid moving the button during a click.
    if (relatedTarget?.type === 'submit') return;
    if (requiredFields.includes(target.name)) validateField(target);
  });

  done.querySelector('button').onclick = () => done.close();
  booking.addEventListener('submit', e => {
    e.preventDefault();
    const invalid = requiredFields.map(key => inputs[key]).filter(field => !validateField(field));
    if (invalid.length) {
      (invalid[0] === inputs.date ? dateButton : invalid[0]).focus();
      return;
    }
    const fields = Object.fromEntries(new FormData(booking));
    const estimate = bookingTotal();
    const fresh = load();
    fresh.requests.unshift({ ...fields, ...estimate, id: uid(), status: 'Новая', created: new Date().toISOString(), demo: true });
    if (!save(fresh)) {
      $('formMessage').textContent = t('contact.storageError');
      return;
    }
    data = fresh;
    $('formMessage').textContent = '';
    done.querySelector('p').textContent = t(Vanta.sessionOnly ? 'contact.sessionMsg' : 'contact.local');
    done.querySelector('strong').textContent = [fields.car, fields.date && formatBookingDate(fields.date), estimate.total !== null && money(estimate.total)].filter(Boolean).join(' · ');
    quote = null;
    choices.clear();
    booking.reset();
    renderBooking();
    done.showModal();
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

  function render(translating = false) {
    nav.setAttribute('aria-label', t('nav.label'));
    header.querySelector('.brand').setAttribute('aria-label', 'VANTA Detailing, ' + t('nav.home'));
    header.querySelector('[data-lang-switcher]').setAttribute('aria-label', t('nav.language'));
    setMenu(nav.classList.contains('open'));
    setSettings();
    renderServices();
    renderCalculator();
    renderBooking();
    renderWorks(translating);
    renderReview();
    if (translating && data.faqs.length) {
      $('faqList').querySelectorAll('details').forEach((item, i) => {
        const tr = getFaqTranslation(data.faqs[i]);
        item.querySelector('summary').textContent = tr.q;
        item.querySelector('p').textContent = tr.a;
      });
    } else {
      renderFaq();
    }
    window.I18n?.translatePage?.();
  }

  window.addEventListener('storage', e => { if (e.key === KEY || e.key === null) { data = load(); render(); } });
  window.addEventListener('pageshow', e => { if (e.persisted) { data = load(); render(); } });
  window.addEventListener('vanta:site', () => { data = load(); render(); });
  window.addEventListener('vanta:langchange', () => {
    const photos = Array.from(document.querySelectorAll('.hero-figure, .studio-photo, .service-visual, .work-image, .compare-frame'));
    const positions = photos.map(el => el.getBoundingClientRect());
    const center = innerHeight / 2;
    const centeredPhoto = positions.findIndex(rect => rect.top <= center && rect.bottom >= center);
    const blocks = document.querySelectorAll('.process-list li, .service-list, .builder, .reviews-faq, #booking');
    const centeredBlock = Array.from(blocks).find(block => {
      const rect = block.getBoundingClientRect();
      return rect.top <= center && rect.bottom >= center;
    });
    const sections = document.querySelectorAll('#main > section, .footer-inner');
    const anchor = photos[centeredPhoto] || centeredBlock ||
      Array.from(sections).find(section => section.getBoundingClientRect().bottom > center);
    const top = anchor?.getBoundingClientRect().top;
    const keepPosition = anchor && scrollY > 0;
    render(true);
    if (keepPosition) {
      window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: 'instant' });
    }
    if (reducedMotion.matches) return;
    const offsets = photos.map((el, i) => positions[i].top - el.getBoundingClientRect().top);
    photos.forEach((photo, i) => {
      const rect = positions[i];
      if (rect.bottom > 0 && rect.top < innerHeight && Math.abs(offsets[i]) > 1) {
        enter(photo, `translateY(${offsets[i]}px)`, 340, 0, 1);
      }
    });
  });

  render();
  revealSections();
})();
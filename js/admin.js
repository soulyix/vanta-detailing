(() => {
'use strict';
const {load, save, reset, money, uid, esc, image, rawImage, coverage, KEY} = Vanta;
const $ = id => document.getElementById(id);
const view = $('adminView'), root = $('adminContent'), editor = $('editorDialog'), form = $('editorForm');
let data, editing, confirmFn, timer;
let tab = 'overview', query = '', filter = '', owner = '', period = '';
let signedIn = true;
let lang = I18n.currentLang;
let selectedLanguage = false;
const tr = (ru,kk) => lang==='kk' ? kk : ru;
const display = record => ({...record,...record.translations?.[lang]});
const titles = () => ({
  overview:tr('Обзор','Шолу'), requests:tr('Заявки','Өтінімдер'), employees:tr('Сотрудники','Қызметкерлер'), services:tr('Услуги и цены','Қызметтер мен бағалар'),
  packages:tr('Зоны PPF','PPF аймақтары'), projects:'Портфолио', reviews:tr('Отзывы','Пікірлер'), faqs:tr('Вопросы и ответы','Сұрақ-жауап'), settings:tr('Контент сайта','Сайт мазмұны')
});
const statuses = ['Новая','Согласована','В работе','Завершена','Отменена'];
const statusOptions = () => Object.fromEntries(statuses.map((key,i) =>
  [key,tr(key,['Жаңа','Келісілді','Жұмыста','Аяқталды','Бас тартылды'][i])]));
const colors = ['#fa622d','#9175de','#4385ea','#24a47a','#a5aab4'];
const periods = () => ({'':tr('Всё время','Барлық уақыт'), today:tr('Сегодня','Бүгін'), week:tr('За 7 дней','Соңғы 7 күн'), month:tr('За 30 дней','Соңғы 30 күн')});
const active = r => !['Завершена','Отменена'].includes(r.status);
const employee = id => data.employees.find(item => item.id === id)?.name || tr('Не назначен','Тағайындалмаған');
const part = id => I18n.t('calc.parts.' + id, lang);
const vehicle = id => I18n.t('calc.vehicleTypes.' + id, lang);
const icons={
  overview:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  requests:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M9 5V3h6v2M8 11h8M8 15h6"/>',
  services:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  projects:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 16 5-4 4 3 4-5 5 6"/>',
  reviews:'<path d="M20 11a8 8 0 0 1-8 8 9 9 0 0 1-3-.5L4 20l1.5-4A8 8 0 1 1 20 11Z"/><path d="M8 11h8M8 14h5"/>',
  faqs:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .7-1.5 1.1-1.5 2M12 16h.01"/>',
  settings:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>',
  employees:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 5 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8m3 3q3 1 3 6"/>',
  packages:'<path d="M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  external:'<path d="M5 19 19 5M6 5h13v13"/>',
  logout:'<path d="M10 4H4v16h6M9 12h12l-4-4m4 4-4 4"/>',
  add:'<path d="M5 12h14M12 5v14"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/>',
  right:'<path d="m9 6 6 6-6 6"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  edit:'<path d="m4 15-1 6 6-1L21 8l-5-5ZM13 6l5 5"/>',
  remove:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
  wallet:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M3 10V6q0-3 3-3h11v3m4 5h-6v5h6"/>'
};
const icon = key => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;
$('storageWarning').hidden = !Vanta.sessionOnly;
view.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
view.querySelector('.profile button').innerHTML = icon('logout');
function localizeNav() {
  view.lang = lang;
  $('adminLang').textContent = tr('ҚАЗ','РУС');
  $('adminLang').setAttribute('aria-label',tr('Қазақ тілі','Русский язык'));
  for (const el of view.querySelectorAll('[data-kk]')) {
    el.dataset.ru ??= el.textContent;
    el.textContent = tr(el.dataset.ru,el.dataset.kk);
  }
  $('findAll').placeholder = tr('Раздел, клиент, услуга…','Бөлім, клиент, қызмет…');
  view.querySelectorAll('[data-close][aria-label]').forEach(el=>el.setAttribute('aria-label',tr('Закрыть','Жабу')));
  const logout = view.querySelector('.profile button');
  logout.title = tr('Выйти','Шығу');
  logout.setAttribute('aria-label',logout.title);
  $('adminNav').setAttribute('aria-label',tr('Разделы панели','Панель бөлімдері'));
  for (const el of [$('finder'),$('globalSearch'),$('findAll')]) el.setAttribute('aria-label',tr('Поиск по панели','Панельден іздеу'));
  $('adminNav').innerHTML = Object.keys(titles()).map(key => {
    const group = {overview:tr('Управление','Басқару'), services:'Каталог', projects:'Сайт'}[key];
    return `${group ? `<small>${group}</small>` : ''}<button data-go="${key}">${icon(key)}${titles()[key]}${key==='requests'?'<b id="navCount"></b>':''}</button>`;
  }).join('');
}
$('adminLang').onclick = () => {
  selectedLanguage = true;
  lang = lang==='ru' ? 'kk' : 'ru';
  localizeNav();
  if (tab!=='requests') filter='';
  render();
};
localizeNav();

function toast(message) {
  clearTimeout(timer);
  $('adminToast').textContent = message;
  $('adminToast').hidden = false;
  timer = setTimeout(() => $('adminToast').hidden = true, 3200);
}

function commit(next, message) {
  if (!save(next)) {
    const error = tr('Не удалось сохранить. Проверьте доступ и свободное место в хранилище браузера.','Сақтау мүмкін болмады. Браузер қоймасындағы бос орынды және рұқсатты тексеріңіз.');
    if (editor.open) $('editorError').textContent = error;
    else toast(error);
    return false;
  }
  data = load();
  render();
  toast(message);
  return true;
}

function goto(key, status = '', range = '') {
  tab = key;
  filter = status;
  period = range;
  query = owner = '';
  $('menuAdmin').setAttribute('aria-expanded','false');
  render();
  window.scrollTo({top:0, behavior:'instant'});
  $('pageTitle')?.focus({preventScroll:true});
}

function dateFmt(value, options = {day:'numeric', month:'short', year:'numeric'}) {
  if (!value) return '—';
  const date = new Date(value.length === 10 ? value+'T12:00' : value);
  if (isNaN(date)) return '—';
  if (lang==='kk') {
    const month = I18n.t('contact.months','kk').split(' ')[date.getMonth()];
    const day = I18n.t('contact.weekdays','kk').split(' ')[(date.getDay()+6)%7];
    return (options.weekday ? day+', ' : '') + date.getDate()+' '+month+' '+date.getFullYear();
  }
  return date.toLocaleDateString(lang, options);
}

function inPeriod(r) {
  if (!period) return true;
  const start = new Date(), end = new Date();
  start.setHours(0,0,0,0);
  end.setHours(24,0,0,0);
  start.setDate(start.getDate() - ({today:0, week:6, month:29}[period]));
  const date = new Date(r.created);
  return date >= start && date < end;
}

function options(items, value) {
  return Object.entries(items).map(([key,label]) =>
    `<option value="${esc(key)}" ${value === key ? 'selected' : ''}>${esc(label)}</option>`).join('');
}
const rangeSelect = () => `<div class="range">${icon('calendar')}<select id="period" aria-label="${tr('Период создания заявок','Өтінім түскен кезең')}">${options(periods(),period)}</select></div>`;
const add = (kind,label) => `<button class="control solid" data-add="${kind}">${icon('add')}${label}</button>`;
const heading = (actions='', note='') => `<div class="page-head"><div><h1 tabindex="-1" id="pageTitle">${titles()[tab]}</h1>${note ? `<p>${note}</p>` : ''}</div><div class="actions">${actions}</div></div>`;
const go = (key,label) => `<button data-go="${key}" class="link">${label}${icon('arrow')}</button>`;
const edit = (kind,id) => `data-kind="${kind}" data-edit="${esc(id)}"`;
const editBtn = (kind,id,label) => `<button class="control" ${edit(kind,id)}>${label}</button>`;
const preview = (s,n=65) => esc(s?.length > n ? s.slice(0,n)+'…' : s);
const amounts = r => r.total == null ? '—' : money(r.total);

function overview() {
  const list = data.requests.filter(inPeriod);
  const open = list.filter(active);
  const estimates = open.filter(r => r.total != null);
  const total = estimates.reduce((sum,r) => sum + Number(r.total), 0);
  let angle = 0;
  const stops = [];
  const legend = statuses.map((status,i) => {
    const count = list.filter(r => r.status === status).length;
    if (count) {
      const start = angle;
      angle += count / list.length * 360;
      stops.push(`${colors[i]} ${start}deg ${angle}deg`);
    }
    return `<button data-status="${status}"><i style="background:${colors[i]}"></i>${statusOptions()[status]}<b>${count}</b></button>`;
  }).join('');
  const stats = [[tr('Активные','Белсенді'),open.length,'active'],[tr('Без сметы','Сметасыз'),open.length-estimates.length,'missing'],[tr('Завершены','Аяқталған'),list.filter(r=>r.status==='Завершена').length,'Завершена']];
  root.innerHTML = heading(rangeSelect()+add('requests',tr('Новая заявка','Жаңа өтінім')),dateFmt(new Date(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})) + `
    <div class="dashboard">
      <section class="summary">
        <h2>${icon('wallet')}${tr('Сумма активных смет','Белсенді сметалар сомасы')}</h2><strong>${money(total)}</strong>
        <div>${stats.map(([label,count,status])=>`<button data-status="${status}"><b>${count}</b>${label}</button>`).join('')}</div>
      </section>
      <section class="panel breakdown">
        <h2>${tr('Заявки по статусам','Өтінімдер мәртебесі')}</h2>
        <div class="distribution">
          <button class="ring" data-status="" style="background:conic-gradient(${stops.join(',') || 'var(--line) 0deg 360deg'})"><span><b>${list.length}</b>${tr('Всего','Барлығы')}</span></button>
          <div class="legend">${legend}</div>
        </div>
      </section>
    </div>
    <section class="panel"><div class="panel-head"><h2>${tr('Последние заявки','Соңғы өтінімдер')}</h2>${go('requests',tr('Все заявки','Барлық өтінімдер'))}</div>
      ${table('requests',list.slice(0,5))}
    </section>
    <section class="portfolio"><div class="panel-head"><h2>Портфолио</h2>${go('projects',tr('Все работы','Барлық жұмыс'))}</div>
      <div class="gallery">${data.projects.slice(0,4).map(p=>`<button ${edit('projects',p.id)}><img alt="" src="${image(p.image)}"><span>${esc(display(p).name)}${icon('external')}</span></button>`).join('') || add('projects',tr('Добавить работу','Жұмыс қосу'))}</div>
    </section>`;
}

const columns = () => ({
  requests:['Клиент',tr('Автомобиль','Көлік'),'Смета',tr('Статус','Мәртебе'),tr('Создана','Түскен күні')],
  employees:[tr('Сотрудник','Қызметкер'),tr('Должность','Лауазымы'),tr('Контакт','Байланыс'),tr('Активные заявки','Белсенді өтінімдер'),tr('Статус','Мәртебе')],
  services:[tr('Услуга','Қызмет'),tr('Категория','Санат'),tr('Цена от','Бастапқы баға'),tr('Срок','Мерзім'),tr('Видимость','Көрсетілуі')],
  projects:[tr('Проект','Жоба'),tr('Категория','Санат'),tr('Виды работ','Жұмыс түрлері'),tr('Срок','Мерзім')],
  reviews:[tr('Имя','Аты'),tr('Автомобиль','Көлік'),tr('Оценка','Баға'),tr('Отзыв','Пікір')],
  faqs:[tr('Вопрос','Сұрақ'),tr('Ответ','Жауап')],
  packages:['Пакет',tr('Детали','Бөлшектер'),tr('Множитель','Көбейткіш'),tr('Цена для седана','Седан бағасы')]
});
const labels = () => ({requests:tr('Новая заявка','Жаңа өтінім'),employees:tr('Добавить сотрудника','Қызметкер қосу'),services:tr('Добавить услугу','Қызмет қосу'),projects:tr('Добавить работу','Жұмыс қосу'),reviews:tr('Добавить отзыв','Пікір қосу'),faqs:tr('Добавить вопрос','Сұрақ қосу'),packages:tr('Добавить пакет','Пакет қосу')});
const ppf = () => data.services.find(s => s.id === 'ppf');
const filmCost = multiplier => ppf() ? money(Math.round(ppf().price*data.vehicleFactors.sedan*multiplier/1000)*1000) : '—';
const visibility = r => r.active === false ? tr('Скрыта','Жасырын') : tr('На сайте','Сайтта');
const availability = r => r.active === false ? tr('Неактивен','Белсенді емес') : tr('Активен','Белсенді');
const person = r => `<div class="person"><span class="avatar">${esc(r.name.slice(0,1).toUpperCase())}</span><div><b>${esc(r.name)}</b><small>${esc(r.phone)}</small></div></div>`;

function cells(kind,r) {
  const thumb = `<div class="person"><img src="${image(r.image)}" alt=""><b>${esc(r.name)}</b></div>`;
  switch (kind) {
    case 'requests': return [person(r),esc(r.car),`<b>${amounts(r)}</b>`,
      `<span class="state" style="--dot:${colors[statuses.indexOf(r.status)] || '#777'}"><i></i>${esc(statusOptions()[r.status]||r.status)}</span>`,dateFmt(r.created)];
    case 'employees': return [esc(r.name),esc(r.role),esc(r.phone||'—'),data.requests.filter(x=>active(x)&&x.employeeId===r.id).length,availability(r)];
    case 'services': return [thumb,esc(r.category),money(r.price),esc(r.duration),visibility(r)];
    case 'projects': return [thumb,esc(r.category),esc(r.service),esc(r.duration||'—')];
    case 'reviews': return [esc(r.name),esc(r.car),`<b>★ ${esc(r.rating)}</b>`,preview(r.text)];
    case 'faqs': return [esc(r.q),preview(r.a,95)];
    case 'packages': return [esc(r.name),`${coverage(r).size} / 17<small>${preview([...coverage(r)].map(part).join(', '))}</small>`,'× '+esc(r.factor),filmCost(r.factor)];
  }
}

function table(kind,list) {
  if (!list.length) return `<p class="nothing">${query || filter || owner || period ? tr('По заданным условиям ничего не найдено','Бұл шарттар бойынша ештеңе табылмады') : tr('Записей пока нет','Әзірге жазба жоқ')}</p>`;
  const heads = [...columns()[kind]];
  const showOwner = kind === 'requests' && tab === kind;
  if (showOwner) heads.push(tr('Ответственный','Жауапты'));
  return `<table><thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}<th aria-label="${tr('Действия','Әрекеттер')}"></th></tr></thead>
    <tbody>${list.map(r=>{
      const values = cells(kind,display(r));
      if (showOwner) values.push(esc(employee(r.employeeId)));
      const canDelete = tab !== 'overview' && r.id !== 'ppf' && !(kind==='packages' && data.packages.length===1);
      const title = esc(r.name || r.q);
      return `<tr>${values.map((v,i)=>`<td data-label="${heads[i]}">${v}</td>`).join('')}
        <td><div class="row-actions"><button ${edit(kind,r.id)} aria-label="${tr('Открыть · ','Ашу · ')}${title}">${icon(tab==='overview'?'right':'edit')}</button>
        ${canDelete ? `<button class="danger" data-kind="${kind}" data-delete="${esc(r.id)}" aria-label="${tr('Удалить · ','Жою · ')}${title}">${icon('remove')}</button>`:''}</div></td></tr>`;
    }).join('')}</tbody></table>`;
}

const by = {services:visibility, projects:r=>display(r).category, employees:availability, reviews:r=>r.rating+' ★', requests:r=>r.status};
const keyed = list => Object.fromEntries(list.map(value=>[value,value]));
const employees = (list=data.employees) => Object.fromEntries(list.map(r=>[r.id,r.name]));
function matches(kind,r,text) {
  if (!text.trim()) return true;
  const fields = Object.entries(r).filter(([k])=>!['image','detail','translations'].includes(k)).map(([,v])=>v);
  if (kind==='packages') fields.push(...[...coverage(r)].map(part));
  if (kind==='requests') fields.push(employee(r.employeeId));
  return [...fields,...Object.values(r.translations?.kk||{})].join(' ').toLowerCase().includes(text.toLowerCase().trim());
}

function filtered() {
  return data[tab].filter(r => {
    if (!matches(tab,r,query)) return false;
    if (tab==='requests') {
      if (!inPeriod(r) || (owner && (r.employeeId || 'none')!==owner)) return false;
      if (filter==='active') return active(r);
      if (filter==='missing') return active(r) && r.total==null;
    }
    return !filter || by[tab](r)===filter;
  });
}

function refreshRows() {
  const list = filtered();
  $('recordsTable').innerHTML = table(tab,list);
  $('recordCount').textContent = list.length+' / '+data[tab].length;
}

function listPage() {
  const requests = tab==='requests';
  const choices = requests ? {...statusOptions(),active:tr('Активные','Белсенді'),missing:tr('Активные без сметы','Сметасыз белсенді өтінімдер')} : by[tab] ? keyed(data[tab].map(by[tab])) : {};
  if (!Object.hasOwn(choices,filter)) filter='';
  if (owner && owner!=='none' && !data.employees.some(r=>r.id===owner)) owner='';
  const notes = {
    packages:tr('Пакет заменяет стоимость выбранных деталей. Для остальных действует цена по зонам.','Пакетке кіретін бөлшектерге ортақ баға қолданылады. Қалған бөлшектер бөлек есептеледі.'),
    services:tr('Базовые цены используются в каталоге и форме заявки. В калькуляторе учитывается класс автомобиля.','Каталог пен өтінімде базалық баға көрсетіледі. Калькулятор көлік класын ескереді.'),
    employees:tr('Внутренний список для назначения ответственных. Используйте вымышленные данные.','Жауапты қызметкерді тағайындауға арналған ішкі тізім. Ойдан шығарылған деректерді қолданыңыз.'),
    requests:tr('Заявки хранятся в этом браузере. Используйте вымышленные данные.','Өтінімдер осы браузерде сақталады. Ойдан шығарылған деректерді қолданыңыз.')
  };
  const extra = requests ? `<button class="control" data-csv>${tr('Экспорт CSV','CSV жүктеу')}</button>` :
    tab==='services' ? editBtn('vehicleFactors','classes',tr('Классы авто','Көлік кластары')) : '';
  root.innerHTML = heading(extra+add(tab,labels()[tab]), notes[tab]) + `
    <section class="panel"><div class="toolbar">
      <input id="searchRecords" type="search" placeholder="${tr('Поиск в разделе','Бөлімнен іздеу')}" aria-label="${tr('Поиск в разделе','Бөлімнен іздеу')}" value="${esc(query)}">
      ${by[tab]?`<select id="statusFilter" aria-label="${tr('Фильтр','Сүзгі')}">${options({'':requests?tr('Все статусы','Барлық мәртебелер'):tr('Все','Барлығы'),...choices},filter)}</select>`:''}
      ${requests ? `<select id="owner" aria-label="${tr('Ответственный','Жауапты')}">${options({'':tr('Все сотрудники','Барлық қызметкер'),none:tr('Не назначен','Тағайындалмаған'),...employees()},owner)}</select>${rangeSelect()}`:''}
      <span id="recordCount" aria-live="polite"></span>
    </div><div id="recordsTable"></div></section>`;
  refreshRows();
  if (tab==='packages') root.insertAdjacentHTML('beforeend',`<section class="panel">
    <div class="panel-head"><h2>${tr('Стоимость деталей','Бөлшек бағалары')}</h2>${editBtn('zoneWeights','parts',tr('Изменить цены','Бағаны өзгерту'))}</div>
    <p>${tr('Доля от базовой цены PPF','PPF базалық бағасынан үлесі')} (${ppf()?money(ppf().price):tr('услуга удалена','қызмет жойылды')}). ${tr('Пример для седана с округлением до 1 000 ₸.','Седан мысалы, 1 000 ₸ дейін дөңгелектелген.')}</p>
    <div class="parts">${Object.entries(data.zoneWeights).map(([id,w])=>`<div>${esc(part(id))}<small>${w}%</small><b>${filmCost(w/100)}</b></div>`).join('')}</div></section>`);
}

const groups = () => [
  [tr('Первый экран','Басты экран'),['heroTitle','heroText','hero.eyebrow','hero.bottom1','hero.bottom2','hero.bottom3','heroImage']],
  [tr('О студии','Студия туралы'),['aboutTitle','aboutText','experience','experienceLabel','about.steps','about.statsText','studioImage']],
  [tr('Рекомендации','Ұсыныстар'),[1,2,3].flatMap(i=>[`about.approach${i}.title`,`about.approach${i}.text`])],
  [tr('Каталог и калькулятор','Каталог пен калькулятор'),['services.title','services.subtitle','calc.title','calc.subtitle']],
  [tr('Портфолио и сравнение','Портфолио мен салыстыру'),['works.title','works.subtitle','comparison.title','comparison.lead','comparison.polish','comparison.lights','comparison.interior']],
  [tr('Полировка кузова','Кузовты жылтырату'),['beforeImage','afterImage']],
  [tr('Восстановление фар','Фараны қалпына келтіру'),['lightsBefore','lightsAfter']],
  [tr('Химчистка салона','Салонды химиялық тазалау'),['interiorBefore','interiorAfter']],
  [tr('Этапы работы','Жұмыс кезеңдері'),['process.title','process.subtitle',...[1,2,3,4].flatMap(i=>[`process.step${i}.title`,`process.step${i}.text`])]],
  [tr('Отзывы и вопросы','Пікірлер мен сұрақтар'),['reviews.title','reviews.subtitle','faq.title']],
  [tr('Контакты и подвал','Байланыс және төменгі бөлім'),['contact.title','contact.subtitle','city','address','hours','contact','footerText']]
];
const fieldLabels = () => ({
  heroTitle:tr('Заголовок','Тақырып'),heroText:tr('Описание','Сипаттама'),heroImage:tr('Обложка','Мұқаба'),studioImage:tr('Фото студии','Студия фотосы'),aboutTitle:tr('Заголовок','Тақырып'),aboutText:tr('Описание','Сипаттама'),
  experience:tr('Опыт','Тәжірибе'),experienceLabel:tr('Подпись','Жазу'),city:tr('Город','Қала'),address:tr('Адрес','Мекенжай'),hours:tr('График','Кесте'),contact:tr('Контакт','Байланыс'),footerText:tr('Подвал','Төменгі бөлім'),
  beforeImage:tr('До','Дейін'),afterImage:tr('После','Кейін'),lightsBefore:tr('До','Дейін'),lightsAfter:tr('После','Кейін'),interiorBefore:tr('До','Дейін'),interiorAfter:tr('После','Кейін'),
  name:tr('Название','Атауы'),category:tr('Категория','Санат'),duration:tr('Срок','Мерзім'),description:tr('Описание','Сипаттама'),service:tr('Виды работ','Жұмыс түрлері'),image:tr('Обложка','Мұқаба'),detail:tr('Второе фото','Екінші фото'),
  car:tr('Автомобиль','Көлік'),text:tr('Текст отзыва','Пікір мәтіні'),q:tr('Вопрос','Сұрақ'),a:tr('Ответ','Жауап'),'hero.eyebrow':tr('Над заголовком','Тақырыптың үсті'),'about.steps':tr('Этапы','Кезеңдер'),'about.statsText':tr('Подпись этапов','Кезеңдер жазуы')
});
const isImage = key => /Image$|Before$|After$|^image$|^detail$/.test(key);
function settings() {
  root.innerHTML = heading('', tr('Русская и казахская версии сайта. Фотографии общие для обоих языков.','Сайттың орысша және қазақша нұсқалары. Фотолар екі тілге ортақ.')) + `
    <section class="panel sections">${groups().map(([name,keys],i)=>{
      const photo = keys.find(isImage);
      return `<button ${edit('settings',i)}>
        ${photo ? `<img alt="" src="${image(data.settings[photo]||'assets/polish.webp')}">` : icon('settings')}
        <span>${name}<small>${keys.every(isImage)?tr('Фото до и после','Жұмысқа дейінгі және кейінгі фото'):'RU / KZ'}</small></span>${icon('right')}</button>`;
    }).join('')}</section>
    <section class="panel"><div class="panel-head"><h2>${tr('Локальные данные','Жергілікті деректер')}</h2></div>
    <p>${tr('JSON содержит все записи этого браузера. Импорт не предусмотрен.','JSON файлында осы браузердегі барлық жазба бар. Импорттау мүмкіндігі жоқ.')}</p>
    <div class="toolbar"><button class="control" data-export>${tr('Скачать JSON','JSON жүктеу')}</button><button class="control danger" data-reset>${tr('Сбросить демо-данные','Демо-деректерді қалпына келтіру')}</button></div></section>`;
}

function render() {
  if (!signedIn) return;
  $('navCount').textContent = data.requests.filter(r=>r.status==='Новая').length;
  $('adminNav').querySelectorAll('button').forEach(b=>{
    if (b.dataset.go===tab) b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  });
  if (tab==='overview') overview();
  else if (tab==='settings') settings();
  else listPage();
  root.insertAdjacentHTML('beforeend',`<p class="disclaimer">${tr('Демо-панель · Вход без проверки личности.','Демо-панель · Жеке басты тексермей кіру.')} ${Vanta.sessionOnly?tr('Хранилище недоступно, изменения сохраняются до закрытия страницы.','Қойма қолжетімсіз. Өзгерістер бет жабылғанға дейін сақталады.'):tr('Данные только в этом браузере.','Деректер тек осы браузерде сақталады.')} ${tr('Не вводите личные данные.','Жеке деректерді енгізбеңіз.')}</p>`);
}


function input(name,label,value='',type='text',attrs='required maxlength="160"') {
  return `<label>${esc(label)}<input name="${name}" type="${type}" value="${esc(value)}" ${attrs}></label>`;
}
function area(name,label,value,attrs='') {
  return `<label>${esc(label)}<textarea rows="3" name="${name}" maxlength="1500" ${attrs}>${esc(value)}</textarea></label>`;
}
function imageField(key,value) {
  const optional = key==='detail';
  return `<div class="image-field full">
    <img data-preview="${key}" alt="${tr('Предпросмотр','Алдын ала қарау')}" src="${image(value)}" ${optional&&!value?'hidden':''}>
    <div>${input(key,fieldLabels()[key],value || (optional?'':key==='studioImage'?'assets/polish.webp':'assets/hero.webp'),'text',optional?'data-image':'data-image required')}
    <label>${tr('JPG, PNG или WebP до 1 МБ','JPG, PNG немесе WebP, 1 МБ дейін')}<input type="file" accept="image/jpeg,image/png,image/webp" data-upload="${key}"></label></div></div>`;
}
const schemas = {
  services:['name','category','duration','description','image'],
  reviews:['name','car','text'], faqs:['q','a'], packages:['name','description'],
  projects:['name','category','service','duration','description','image','detail']
};
function paired(kind,keys,r) {
  const fields = keys.filter(k=>!isImage(k));
  return (fields.length ? `<p class="full">${tr('RU — русский, KZ — казахский. Если перевод пустой, на сайте появится русский текст.','RU — орысша, KZ — қазақша. Аударма болмаса, сайтта орысша мәтін көрсетіледі.')}</p>` : '') +
    fields.map(k=>{
      const label = kind==='reviews' && k==='name' ? tr('Имя','Аты') : fieldLabels()[k] || I18n.t(k,lang).slice(0,44);
      const field = ['text','description','q','a','heroTitle','heroText','aboutText','footerText'].includes(k) || k.includes('.') ? area :
        (key,label,value,attrs)=>input(key,label,value,'text',attrs);
      const required = !(kind==='projects' && k==='duration');
      const attrs = field!==area?'maxlength="160"':'';
      const ru = r[k] ?? (k.includes('.') ? I18n.t(k,'ru') : '');
      const kk = r.translations?.kk?.[k] ?? (k.includes('.') && r[k]==null ? I18n.t(k,'kk') : '');
      return field(k,label+' · RU',ru,'lang="ru" '+attrs+(required?' required':''))+
        field(k+'Kk',label+' · KZ',kk,'lang="kk" '+attrs);
    }).join('') + keys.filter(isImage).map(k=>imageField(k,r[k])).join('');
}
const check = (r,label) => `<label class="check full"><input type="checkbox" name="active" ${r.active===false?'':'checked'}>${label}</label>`;
const price = (value,required=true) => input('price',required?tr('Базовая цена, ₸','Базалық баға, ₸'):'Смета, ₸',value,'number','min="0" max="1000000000" '+(required?'required':''));
function requestFields(r) {
  const people = data.employees.filter(e=>e.active!==false || e.id===r.employeeId);
  return `<p class="full">${tr('Демо-заявка','Демо-өтінім')} · ${r.created?tr('Создана ','Түскен күні ')+dateFmt(r.created):tr('Используйте вымышленные данные','Ойдан шығарылған деректерді қолданыңыз')}</p>
    <label>${tr('Статус','Мәртебе')}<select name="status">${options(statusOptions(),r.status)}</select></label>
    <label>${tr('Ответственный','Жауапты')}<select name="employeeId">${options({'':tr('Не назначен','Тағайындалмаған'),...employees(people)},r.employeeId)}</select></label>
    ${input('name','Клиент',r.name)}${input('phone',tr('Контакт','Байланыс'),r.phone)}
    ${input('car',tr('Автомобиль','Көлік'),r.car)}${input('date',tr('Желаемая дата','Қалаған күні'),r.date,'date','')}
    <div class="full">${area('services',tr('Услуги и детали расчёта','Қызметтер мен есеп мәліметтері'),r.services)}</div>
    ${price(r.total,false)}${area('note',tr('Комментарий клиента','Клиент пікірі'),r.note)}
    <div class="full">${area('internalNote',tr('Заметка сотрудника','Қызметкер жазбасы'),r.internalNote)}</div>`;
}

function openEditor(kind,id) {
  const isGroup = !Array.isArray(data[kind]);
  const r = isGroup ? data[kind] : id ? data[kind].find(item=>item.id===id) : {};
  if (!r) return toast(tr('Запись уже удалена','Жазба жойылған'));
  const keys = kind==='settings' ? groups()[id][1] : schemas[kind] || [];
  editing = {kind,id,keys,original:r};
  $('editorTitle').textContent = kind==='settings' ? groups()[id][0] : ({
    vehicleFactors:tr('Коэффициенты классов','Класс коэффициенттері'),zoneWeights:tr('Цена деталей в % от базы PPF','Бөлшек бағасы, PPF базасының %-ы')
  })[kind] || (id ? kind==='requests'?tr('Детали заявки','Өтінім мәліметтері'):titles()[kind] : labels()[kind]);
  let html = '';
  if (kind==='requests') html = requestFields(r);
  if (kind==='employees') html = input('name',tr('Имя','Аты'),r.name)+input('role',tr('Должность','Лауазымы'),r.role)+
    input('phone',tr('Контакт','Байланыс'),r.phone,'text','maxlength="160"')+check(r,tr('Можно назначать на заявки','Өтінімге тағайындауға болады'));
  if (kind==='services' && !ppf() && !id) {
    html += `<label class="check full"><input type="checkbox" name="restoreFilm">${tr('Связать с зонами PPF','PPF аймақтарымен байланыстыру')}</label>`;
  }
  if (kind==='services') html = price(r.price??0)+check(r,tr('Показывать на сайте','Сайтта көрсету'));
  if (kind==='reviews') html = input('rating',tr('Оценка от 1 до 5','1-ден 5-ке дейінгі баға'),r.rating??5,'number','required min="1" max="5"');
  if (kind==='packages') html = input('factor',tr('Множитель цены','Баға көбейткіші'),r.factor??1,'number','required min="0.01" max="20" step="0.01"');
  if (['vehicleFactors','zoneWeights'].includes(kind)) {
    html = Object.entries(r).map(([k,v])=>input(k,kind==='zoneWeights'?part(k):vehicle(k),v,'number',
      `required min="0.01" step="0.01" max="${kind==='zoneWeights'?1000:20}"`)).join('');
  }
  html += paired(kind,keys,r);
  if (kind==='packages') {
    const selected = coverage(r.zones?r:{zones:[]});
    html += `<fieldset class="full"><legend>${tr('Детали пакета','Пакет бөлшектері')}</legend><div class="grid">${Object.keys(data.zoneWeights).map(k=>
      `<label class="check"><input type="checkbox" name="zones" value="${k}" ${selected.has(k)?'checked':''}>${esc(part(k))}</label>`).join('')}</div></fieldset>`;
  }
  form.innerHTML = `<div class="grid">${html}</div><div class="dialog-actions"><p id="editorError" role="alert"></p>
    <button class="control" type="button" data-close>${tr('Отмена','Бас тарту')}</button><button class="control solid">${tr('Сохранить','Сақтау')}</button></div>`;
  editor.showModal();
  editor.scrollTop=0;
}

form.addEventListener('submit',e=>{
  e.preventDefault();
  const error = text => $('editorError').textContent=text;
  const {kind,id,keys,original} = editing;
  const fresh = load();
  const group = !Array.isArray(fresh[kind]);
  const current = group ? fresh[kind] : fresh[kind].find(r=>r.id===id);
  if (id && JSON.stringify(current)!==JSON.stringify(original)) return error(tr('Запись изменилась. Откройте её заново.','Жазба өзгерді. Қайта ашыңыз.'));
  const fd = new FormData(form);
  const v = Object.fromEntries([...fd].map(([k,val])=>[k,val.trim()]));
  for (const el of form.querySelectorAll('[required]')) {
    if (!v[el.name]) { el.focus(); return error(tr('Заполните обязательное поле.','Міндетті өрісті толтырыңыз.')); }
  }
  for (const el of form.querySelectorAll('[data-image]')) {
    if (v[el.name] && rawImage(v[el.name])!==v[el.name]) return error(tr('Укажите путь assets/…, HTTPS-ссылку или загрузите фото.','assets/… жолын, HTTPS сілтемесін көрсетіңіз немесе фото жүктеңіз.'));
  }
  for (const el of form.querySelectorAll('[type=number]')) v[el.name] = v[el.name]===''?null:Number(v[el.name]);
  if (form.elements.active) v.active=fd.has('active');
  if (kind==='requests') {
    if (v.employeeId && !fresh.employees.some(r=>r.id===v.employeeId)) return error(tr('Сотрудник удалён.','Қызметкер жойылды.'));
    v.total = v.price;
    delete v.price;
    if (!id) Object.assign(v,{created:new Date().toISOString(),demo:true});
  }
  if (kind==='packages') {
    v.zones=fd.getAll('zones');
    if (!v.zones.length) return error(tr('Выберите хотя бы одну деталь.','Кемінде бір бөлшекті таңдаңыз.'));
    if (fresh.packages.some(p=>{
      const parts=coverage(p);
      return p.id!==id && parts.size===v.zones.length && v.zones.every(k=>parts.has(k));
    })) return error(tr('Такой набор деталей уже есть в другом пакете.','Мұндай бөлшектер жиынтығы басқа пакетте бар.'));
  }
  const localized = keys.filter(k=>!isImage(k));
  if (localized.length) {
    const kk = {...current?.translations?.kk};
    for (const key of localized) {
      if (v[key+'Kk']) kk[key]=v[key+'Kk'];
      else delete kk[key];
      delete v[key+'Kk'];
    }
    v.translations = {...current?.translations, kk};
  }
  if (current) Object.assign(current,v);
  else {
    const restoreFilm = kind==='services' && v.restoreFilm && !fresh.services.some(s=>s.id==='ppf');
    delete v.restoreFilm;
    const record={...v,id:restoreFilm?'ppf':uid()};
    if (kind==='requests') fresh.requests.unshift(record);
    else fresh[kind].push(record);
  }
  if (commit(fresh,tr('Изменения сохранены','Өзгерістер сақталды'))) editor.close();
});

function previewImage(el) {
  const img = form.querySelector(`[data-preview="${el.name}"]`);
  img.hidden=!el.value;
  img.src=rawImage(el.value);
}
form.addEventListener('change',e=>{
  const el = e.target;
  if (el.hasAttribute('data-image')) previewImage(el);
  if (!el.dataset.upload || !el.files.length) return;
  const file = el.files[0], input = form.elements[el.dataset.upload], submit = form.querySelector('.solid');
  el.value='';
  const error = $('editorError');
  if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>1048576) {
    error.textContent=tr('Выберите JPG, PNG или WebP до 1 МБ.','1 МБ дейінгі JPG, PNG немесе WebP таңдаңыз.');
    return;
  }
  const reader = new FileReader();
  submit.disabled=true;
  reader.onload=()=>{
    if (!input.isConnected) return;
    input.value=reader.result;
    previewImage(input);
    error.textContent='';
  };
  reader.onerror=()=>error.textContent=tr('Ошибка чтения файла','Файлды оқу қатесі');
  reader.onloadend=()=>submit.disabled=false;
  reader.readAsDataURL(file);
});

function download(name,content,type){const url=URL.createObjectURL(new Blob([content],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
const csv=s=>{let v=String(s??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"';};

function exportCsv() {
  const rows = [[tr('Имя','Аты'),tr('Контакт','Байланыс'),tr('Автомобиль','Көлік'),tr('Услуги','Қызметтер'),'Смета',tr('Дата','Күн'),tr('Статус','Мәртебе'),tr('Комментарий','Пікір'),tr('Создана','Түскен күні'),tr('Сотрудник','Қызметкер'),tr('Заметка','Жазба')],
    ...filtered().map(r=>[r.name,r.phone,r.car,r.services,r.total,r.date,statusOptions()[r.status],r.note,r.created,employee(r.employeeId),r.internalNote])];
  download('vanta-requests.csv','\ufeff'+rows.map(row=>row.map(csv).join(';')).join('\r\n'),'text/csv;charset=utf-8');
}

function ask(title,description,fn) {
  $('confirmTitle').textContent=title;
  $('confirmText').textContent=description;
  confirmFn=fn;
  $('confirmDialog').showModal();
}

function remove(kind,id) {
  ask(tr('Удалить запись?','Жазбаны жою керек пе?'),kind==='employees'?tr('Заявки сохранятся без ответственного.','Өтінімдер жауапты қызметкерсіз сақталады.'):tr('Запись исчезнет из локального хранилища.','Жазба жергілікті қоймадан жойылады.'),()=>{
    const fresh=load();
    if (kind==='packages' && fresh.packages.length<=1) return toast(tr('Нужен хотя бы один пакет','Кемінде бір пакет қажет'));
    fresh[kind]=fresh[kind].filter(r=>r.id!==id);
    if (kind==='employees') fresh.requests.forEach(r=>{if (r.employeeId===id) delete r.employeeId;});
    commit(fresh,tr('Запись удалена','Жазба жойылды'));
  });
}

function find() {
  const text = $('findAll').value.trim().toLowerCase();
  const results = Object.entries(titles()).filter(([,label])=>label.toLowerCase().includes(text)).map(([k,label])=>go(k,label));
  if (text) {
    for (const kind of Object.keys(columns())) {
      for (const r of data[kind]) {
        if (matches(kind,r,text)) results.push(`<button ${edit(kind,r.id)}>${preview(display(r).name||display(r).q)}<small>${titles()[kind]}</small></button>`);
      }
    }
    groups().forEach(([name,keys],i)=>{
      const items = [name,...keys.filter(k=>!isImage(k)).flatMap(k=>[data.settings[k]||I18n.t(k,'ru'),data.settings.translations?.kk?.[k]||I18n.t(k,'kk')])];
      if (items.join(' ').toLowerCase().includes(text)) results.push(editBtn('settings',i,name));
    });
  }
  $('results').innerHTML=results.join('') || `<p>${tr('Ничего не найдено','Ештеңе табылмады')}</p>`;
}
$('findAll').oninput=find;
$('globalSearch').onclick=()=>{
  $('findAll').value='';
  find();
  $('finder').showModal();
};
document.addEventListener('keydown',e=>{
  if (view.hidden || !signedIn || view.querySelector('dialog[open]')) return;
  if ((e.ctrlKey||e.metaKey) && e.code==='KeyK') {
    e.preventDefault();
    $('globalSearch').click();
  }
  if (e.key==='Escape') $('menuAdmin').setAttribute('aria-expanded','false');
});
$('menuAdmin').onclick=e=>{
  const b=e.currentTarget;
  b.setAttribute('aria-expanded',String(b.getAttribute('aria-expanded')!=='true'));
};

function session(login) {
  signedIn=login;
  view.querySelector('.admin-shell').hidden=!login;
  $('loginAdmin')?.remove();
  if (login) {
    data=load();
    goto('overview');
  } else {
    root.replaceChildren();
    form.replaceChildren();
    $('results').replaceChildren();
    view.insertAdjacentHTML('afterbegin',`<main id="loginAdmin"><section class="panel"><h1>VANTA</h1><h2>Демо-панель</h2>
      <p>${tr('Демонстрационная авторизация без пароля и проверки личности. Данные доступны в этом браузере. Не вводите личные данные.','Демо-кіру үшін құпиясөз бен жеке басты тексеру қажет емес. Деректер осы браузерде қолжетімді. Жеке деректерді енгізбеңіз.')}</p>
      <button class="control solid" data-login>${tr('Войти как администратор','Әкімші ретінде кіру')}</button><a href="#top">${tr('На сайт','Сайтқа')} ↗</a></section></main>`);
    $('loginAdmin').querySelector('button').focus();
  }
}

view.addEventListener('click',e=>{
  const dialog=e.target.closest('dialog');
  if (e.target.closest('[data-close]')) return dialog.close();
  const b=e.target.closest('button,[data-go]') || e.target.closest('tbody tr')?.querySelector('[data-edit]');
  if (!b) return;
  const d=b.dataset;
  if ('login' in d) return session(true);
  if (!signedIn) return;
  if (dialog===$('finder') && b.closest('#results')) dialog.close();
  if ('logout' in d) { dialog?.close(); session(false); }
  if ('demo' in d) $('demoInfo').showModal();
  if (d.go) { e.preventDefault(); goto(d.go,'',d.go==='requests' && tab==='overview'?period:''); }
  if ('status' in d) goto('requests',d.status,period);
  if (d.edit) openEditor(d.kind,d.edit);
  if (d.add) openEditor(d.add);
  if (d.delete) remove(d.kind,d.delete);
  if ('csv' in d) exportCsv();
  if ('export' in d) download('vanta-demo-data.json',JSON.stringify(load(),null,2),'application/json');
  if ('reset' in d) ask(tr('Сбросить все данные?','Барлық деректі қалпына келтіру керек пе?'),tr('Все изменения и заявки заменятся исходными демо-данными.','Барлық өзгерістер мен өтінімдер бастапқы демо-деректермен ауыстырылады.'),()=>{
    if (reset()) { data=load(); render(); toast(tr('Демо-данные восстановлены','Демо-деректер қалпына келтірілді')); }
    else toast(tr('Хранилище недоступно','Қойма қолжетімсіз'));
  });
  if (b.id==='confirmAction') {
    dialog.close();
    confirmFn?.();
    confirmFn=null;
  }
});

root.addEventListener('input',e=>{
  if (e.target.id==='searchRecords') { query=e.target.value; refreshRows(); }
});
root.addEventListener('change',({target})=>{
  if (target.id==='statusFilter') filter=target.value;
  if (target.id==='owner') owner=target.value;
  if (target.id==='period') period=target.value;
  if (tab==='overview') { render(); $('period').focus(); }
  else refreshRows();
});
view.addEventListener('error',e=>{
  if (e.target.tagName==='IMG' && e.target.getAttribute('src')!=='assets/hero.webp') e.target.src='assets/hero.webp';
},true);
function refresh() {
  if (view.hidden || !signedIn) return;
  if (!selectedLanguage && lang!==I18n.currentLang) {
    lang=I18n.currentLang;
    localizeNav();
  }
  data=load();
  render();
  if ($('finder').open) find();
}
window.addEventListener('storage',e=>{ if (e.key===KEY || e.key===null) refresh(); });
window.addEventListener('vanta:admin',refresh);
window.addEventListener('pageshow',e=>{ if (e.persisted) refresh(); });
})();

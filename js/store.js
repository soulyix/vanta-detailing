/* Shared demo data; served from the same origin for both pages. */
(() => {
  const KEY = 'vanta-detailing-v1';
  const projectsVersion = 2;
  const defaults = {
    projectsVersion,
    settings: {
      heroTitle: 'Кузов, который\nловит свет',
      heroText: 'Детейлинг, защита кузова и уход за салоном. Возвращаем автомобилю выразительность, которую хочется сохранить.',
      heroImage: 'assets/hero.webp',
      aboutTitle: 'Всё начинается с поверхности',
      aboutText: 'VANTA — концепт студии автомобильного ухода в Алматы. Сначала изучаем состояние покрытия, затем подбираем решение и согласовываем объём работ. От первого осмотра до финальной проверки — внимание к каждой детали.',
      experience: '5 лет · пример',
      experienceLabel: 'Опыт команды в демонстрационном сценарии',
      city: 'Алматы, Казахстан',
      address: 'Адрес студии пока не указан',
      hours: 'Пн–Сб · 10:00–20:00 (пример)',
      contact: 'Запись через демо-форму',
      beforeImage: 'assets/comparison/polish-before.webp',
      afterImage: 'assets/comparison/polish-after.webp',
      lightsBefore: 'assets/comparison/lights-before.webp',
      lightsAfter: 'assets/comparison/lights-after.webp',
      interiorBefore: 'assets/comparison/interior-before.webp',
      interiorAfter: 'assets/comparison/interior-after.webp',
      footerText: 'Демонстрационный проект. VANTA — вымышленная студия; услуги, цены, отзывы и работы приведены для примера.',
      translations: {
        kk: {
          heroTitle: 'Көлігіңізге мінсіз күтім',
          heroText: 'Детейлинг, кузов қорғауы және салон күтімі. Автомобильге мінсіз көрініс қайтарамыз.',
          aboutTitle: 'Әр бөлшек маңызды',
          aboutText: 'VANTA — Алматыдағы автомобиль күтімі студиясының концепті. Алдымен қаптама жағдайын зерттейміз, содан кейін шешімді таңдаймыз және жұмыс көлемін келісіміз. Бірінші қараудан соңғы тексеруге дейін — әрбір сипаттамаға назар.',
          experience: '5 жыл · мысал',
          experienceLabel: 'Команда тәжірибесі демонстрациялық сценарийде',
          city: 'Алматы, Қазақстан',
          address: 'Студия мекенжайы әзірше көрсетілмеген',
          hours: 'Дс–Сб · 10:00–20:00 (мысал)',
          contact: 'Жазылу демо-формасы арқылы',
          footerText: 'Демонстрациялық жоба. VANTA — вымышленная студия; қызметтер, бағалар, пікірлер және жұмыстар тек мысал ретінде көрсетілген.'
        }
      }
    },
    services: [
      {id:'ppf',name:'Антигравийная плёнка',category:'Защита',price:180000,duration:'1–5 дней',description:'Прозрачная полиуретановая плёнка для зон, которые чаще всего встречаются с дорожным песком и мелкими камнями. Выберите покрытие в конфигураторе.',image:'assets/hero.webp',active:true,translations:{kk:{name:'Антигравий пленкасы',category:'Қорғау',description:'Жол қымыры мен шағын тастарда жиі кездесетін учаскелерге арналған полиуретан пленкасы. Конфигураторда қаптаманы таңдаңыз.',duration:'1–5 күн'}}},
      {id:'ceramic',name:'Керамическое покрытие',category:'Защита',price:85000,duration:'1–2 дня',description:'Гидрофобное покрытие для выразительного блеска и более простого ежедневного ухода.',image:'assets/sedan.webp',active:true,translations:{kk:{name:'Керамикалық қаптама',category:'Қорғау',description:'Күнделікті күтімді оңайлату және тартымды блеск беру үшін гидрофобтік қаптама.',duration:'1–2 күн'}}},
      {id:'polish',name:'Коррекция ЛКП',category:'Восстановление',price:65000,duration:'1–2 дня',description:'Осмотр под направленным светом, подбор абразива и аккуратная коррекция мелких дефектов лакокрасочного покрытия.',image:'assets/polish.webp',active:true,translations:{kk:{name:'ЛКП түзетуі',category:'Қалпына келтіру',description:'Бағытталған жарықпен қарау, абразивті таңдау және лак-боя қаптамасының шағын дефекттерін дәл түзету.',duration:'1–2 күн'}}},
      {id:'interior',name:'Детейлинг салона',category:'Салон',price:45000,duration:'1 день',description:'Деликатная очистка кожи, текстиля, пластика и труднодоступных участков с подбором средств под материал.',image:'assets/interior.webp',active:true,translations:{kk:{name:'Салон детейлингі',category:'Салон',description:'Тері, текстиль, пластик және қиын жетілетін орындарды материалға сай құралдармен тәуелсіз тазалау.',duration:'1 күн'}}},
      {id:'glass',name:'Защита стёкол',category:'Защита',price:25000,duration:'2–3 часа',description:'Очистка и гидрофобная обработка наружных поверхностей стёкол.',image:'assets/sedan.webp',active:true,translations:{kk:{name:'Жаңыларды қорғау',category:'Қорғау',description:'Сыртқы жаңы беттерін тазалау және гидрофобтік өңдеу.',duration:'2–3 сағат'}}}
    ],
    packages: [
      {id:'front',name:'Фронт',factor:1,zones:['hood','bumper','fenders','mirrors'],description:'Капот, передний бампер, передние крылья и зеркала',translations:{kk:{name:'Фронт',description:'Капот, алдыңғы бампер, алдыңғы қанаттар мен айналар'}}},
      {id:'extended',name:'Фронт+',factor:1.65,zones:['hood','bumper','fenders','mirrors','sills','doors'],description:'Фронт, пороги и двери',translations:{kk:{name:'Фронт+',description:'Фронт, табалдырықтар мен есіктер'}}},
      {id:'full',name:'Весь кузов',factor:3.7,zones:['hood','bumper','fenders','mirrors','sills','doors','roof','rear'],description:'Все окрашенные наружные панели',translations:{kk:{name:'Барлық кузов',description:'Барлық бояуланған сыртқы панелдер'}}}
    ],
    projects: [
      {
        id:'p1', name:'Porsche 911', category:'Защита', service:'Оклейка передней части кузова', duration:'2 дня',
        image:'assets/works/porsche.webp', detail:'assets/works/porsche-detail.webp',
        description:'Очистили капот, бампер и передние крылья. Нанесли прозрачную полиуретановую плёнку и завернули края под панели, чтобы стыки оставались незаметными.',
        translations:{kk:{category:'Қорғаныс', service:'Көліктің алдыңғы бөлігіне үлдір жапсыру', duration:'2 күн',
          description:'Капотты, бамперді және алдыңғы қанаттарды тазаладық. Мөлдір полиуретан үлдірін жапсырып, шеттері көрінбеуі үшін ішке қарай қайырдық.'}}
      },
      {
        id:'p3', name:'Mercedes-Benz S-Class', category:'Салон', service:'Уход за кожей салона', duration:'6 часов',
        image:'assets/works/mercedes.webp', detail:'assets/works/mercedes-detail.webp',
        description:'Мягкой щёткой очистили швы и перфорацию сидений. Убрали жирный блеск с руля и подлокотников, затем обработали кожу защитным составом с матовым финишем.',
        translations:{kk:{category:'Салон', service:'Былғары салон күтімі', duration:'6 сағат',
          description:'Орындықтардың тігістері мен ұсақ тесіктерін жұмсақ щеткамен тазаладық. Руль мен шынтақ тіреуіштердегі майлы жылтырды кетіріп, былғарыға күңгірт реңк беретін қорғаныс құралын жақтық.'}}
      },
      {
        id:'p2', name:'BMW M4', category:'Восстановление', service:'Двухэтапная полировка', duration:'1 день',
        image:'assets/works/bmw.webp', detail:'assets/works/bmw-detail.webp',
        description:'Под направленным светом нашли круговые следы от моек. На первом проходе убрали мелкие царапины, на втором отполировали лак мягким кругом до ровного блеска.',
        translations:{kk:{category:'Қалпына келтіру', service:'Екі кезеңді жылтырату', duration:'1 күн',
          description:'Бағытталған жарықта жуудан қалған дөңгелек іздерді анықтадық. Алдымен ұсақ сызаттарды кетірдік, содан кейін лакты жұмсақ дискімен біркелкі жылтыраттық.'}}
      },
      {
        id:'p4', name:'Range Rover Sport', category:'Защита', service:'Керамическое покрытие', duration:'2 дня',
        image:'assets/works/range-rover.webp', detail:'assets/works/range-rover-detail.webp',
        description:'Удалили следы битума и обезжирили кузов. Нанесли керамическое покрытие, дали ему затвердеть и проверили, как вода собирается в капли на капоте.',
        translations:{kk:{category:'Қорғаныс', service:'Керамикалық жабын', duration:'2 күн',
          description:'Битум іздерін кетіріп, шанақты майсыздандырдық. Керамикалық жабын жағып, қатқанша күттік. Капотқа су сеуіп, тамшылардың қалай жиналатынын тексердік.'}}
      },
      {
        id:'p5', name:'Jaguar F-Type', category:'Восстановление', service:'Восстановление фар', duration:'4 часа',
        image:'assets/works/jaguar.webp', detail:'assets/works/jaguar-detail.webp',
        description:'Закрыли края крыльев и бампера защитной лентой. Отшлифовали помутневший пластик фар, отполировали его и нанесли покрытие с УФ-защитой.',
        translations:{kk:{category:'Қалпына келтіру', service:'Фараларды қалпына келтіру', duration:'4 сағат',
          description:'Қанаттар мен бампердің жиектерін қорғаныш таспамен жаптық. Фаралардың күңгірттенген пластигін тегістеп, жылтыраттық және ультракүлгін сәуледен қорғайтын жабын жақтық.'}}
      },
      {
        id:'p6', name:'Audi RS 6 Avant', category:'Салон', service:'Химчистка багажника', duration:'5 часов',
        image:'assets/works/audi.webp', detail:'assets/works/audi-detail.webp',
        description:'Сняли настил и вычистили песок из боковых ниш. Промыли ворс моющим пылесосом, просушили обивку и уложили ворс щёткой.',
        translations:{kk:{category:'Салон', service:'Жүксалғышты химиялық тазалау', duration:'5 сағат',
          description:'Төсенішті алып, бүйірдегі қуыстарды құмнан тазарттық. Түкті жабынды жуғыш шаңсорғышпен жуып, кептірдік те, щеткамен тарадық.'}}
      }
    ],
    reviews: [
      {id:'r1',name:'Алексей',car:'Porsche 911',text:'Понравилось, что до начала работ показали зоны покрытия и объяснили разницу между пакетами.',rating:5,translations:{kk:{name:'Алексей',car:'Porsche 911',text:'Жұмыс басталғанға дейін қаптама учаскелерін көрсетіп, пакеттер арасындағы айырмашылықты түсіндіргені.'}}},
      {id:'r2',name:'Дана',car:'BMW',text:'Хотелось вернуть глубину цвета без лишних услуг. Удобно, что стоимость можно предварительно рассчитать.',rating:5,translations:{kk:{name:'Дана',car:'BMW',text:'Түс құламысын артық қызметтерсіз қалпына келтіру арманы болды. Қолайлы: құнды алдын ала есептеуге болады.'}}},
      {id:'r3',name:'Марат',car:'Кроссовер',text:'Хороший пример того, как можно организовать запись и согласование работ онлайн.',rating:5,translations:{kk:{name:'Марат',car:'Кроссовер',text:'Жазылуды және жұмыстарды келісуді онлайн қалай ұйымдастыруға болатынын көрсететін жақсы мысал.'}}}
    ],
    faqs: [
      {id:'f1',q:'Цена в калькуляторе окончательная?',a:'Нет. Это демонстрационная ориентировочная стоимость. Реальная смета зависит от размера автомобиля, состояния покрытия и выбранных материалов.',translations:{kk:{q:'Калькулятордағы баға соңғы бағаныңыз ба?',a:'Жоқ. Бұл демонстрациялық баяндамалық құн. Нақты смета автомобиль өлшеміне, қаптама жағдайына және таңдалған материалдарға байланысты.'}}},
      {id:'f2',q:'Можно совместить плёнку и керамику?',a:'Да, такие услуги могут дополнять друг друга. Подходящий состав и порядок работ обычно согласовывают после осмотра.',translations:{kk:{q:'Пленка мен керамиканы бірге қолдануға болады ма?',a:'Иә, мұндай қызметтер бір-бірін толықтыра алады. Қараудан кейін қолайлы құрам және жұмыс тәртібі келісіледі.'}}},
      {id:'f3',q:'Сколько времени занимает детейлинг?',a:'Срок зависит от услуги и состояния автомобиля. В каталоге указаны ориентиры для демонстрации.',translations:{kk:{q:'Детейлинг неше уақытты қажет етеді?',a:'Мерзім қызметке және автомобиль жағдайына байланысты. Каталогта демонстрация үшін орташа мерзімдер көрсетілген.'}}},
      {id:'f4',q:'Как работает запись на этом сайте?',a:'Заявка сохраняется только в localStorage этого браузера. Она не отправляется менеджеру и не является реальным бронированием.',translations:{kk:{q:'Бұл сайтта жазылу қалай жұмыс істейді?',a:'Өтініш тек осы браузердің localStorage-ға сақталады. Ол менеджерге жіберілмейді және нақты брондау болып табылмайды.'}}}
    ],
    requests: [{id:'demo-1',name:'Демо-клиент',phone:'Демонстрационный контакт',car:'BMW M',services:'Коррекция ЛКП, керамика',total:150000,date:'2026-12-20',status:'Новая',note:'Пример заявки для проверки админ-панели',created:'2026-12-20T10:00:00Z',demo:true}]
  };
  const clone = x => JSON.parse(JSON.stringify(x));
  let memory = null;
  let sessionOnly = false;
  // A full store can still be read. Never hide saved requests after a quota error.
  try { localStorage.getItem(KEY); } catch { sessionOnly = true; }

  function migrateProjects(projects) {
    if (!Array.isArray(projects)) return clone(defaults.projects);
    // The six-project release was briefly unversioned. Respect deletions in it.
    if (projects.some(p => 'detail' in p || ['p4','p5','p6'].includes(p.id))) return projects;
    const original = [
      {id:'p1',name:'Porsche 911',category:'Защита',service:'PPF · фронт',description:'Пример оклейки передней части кузова прозрачной плёнкой с сохранением исходного оттенка.',image:'assets/hero.webp',translations:{kk:{name:'Porsche 911',category:'Қорғау',service:'PPF · фронт',description:'Кузов алдын ала бөлігінің мәзірлі пленкамен қаптылуы, бастапқы тоны сақталғанда.'}}},
      {id:'p2',name:'BMW M',category:'Восстановление',service:'Коррекция ЛКП · керамика',description:'Иллюстративный сценарий восстановления глубины блеска и нанесения защитного покрытия.',image:'assets/sedan.webp',translations:{kk:{name:'BMW M',category:'Қалпына келтіру',service:'ЛКП түзетуі · керамика',description:'Блеск құламының қалпына келтірілуі және қорғау қаптамасы салынуының иллюстративті сценарийі.'}}},
      {id:'p3',name:'Кожа и карбон',category:'Салон',service:'Детейлинг интерьера',description:'Пример комплексного ухода за кожаными поверхностями и декоративными элементами.',image:'assets/interior.webp',translations:{kk:{name:'Тері және карбон',category:'Салон',service:'Салон детейлингі',description:'Тері беттерге және декорлық элементтерге кешенді күтім мысалы.'}}}
    ];

    const legacyIds = new Set(original.map(p => p.id));
    if (!projects.some(p => legacyIds.has(p.id))) return projects;

    const updated = projects.map(project => {
      const legacy = original.find(p => p.id === project.id);
      if (!legacy) return project;
      // The earliest records had no translations. Preserve edited records as a whole.
      const unchanged = Object.keys(project).every(key =>
        key === 'translations'
          ? JSON.stringify(project[key]) === JSON.stringify(legacy[key])
          : project[key] === legacy[key]
      ) && Object.keys(legacy).every(key => key === 'translations' || key in project);
      return unchanged ? clone(defaults.projects.find(p => p.id === project.id)) : project;
    });
    if (updated.length === original.length && updated.every((p, i) =>
      p.id === original[i].id && p !== projects[i])) return clone(defaults.projects);

    const additions = defaults.projects.filter(p => !legacyIds.has(p.id));
    return updated.concat(clone(additions));
  }

  function load() {
    if (sessionOnly) return clone(memory || defaults);
    let p;
    try {
      const value = localStorage.getItem(KEY);
      if (!value) return clone(defaults);
      p = JSON.parse(value);
    } catch {
      return clone(memory || defaults);
    }
    if (!p || typeof p !== 'object' || Array.isArray(p)) return clone(defaults);
    if ((p.projectsVersion ?? 1) < projectsVersion) {
      p.projects = migrateProjects(p.projects);
      p.projectsVersion = projectsVersion;
      // A failed write leaves the original intact. Retry on the next load.
      save(p);
    }
    // Upgrade the original demo pair without overwriting custom photos.
    if (p.settings?.beforeImage === 'assets/before.webp' && p.settings.afterImage === 'assets/hero.webp') {
      p.settings.beforeImage = defaults.settings.beforeImage;
      p.settings.afterImage = defaults.settings.afterImage;
    }
    return {...clone(defaults), ...p, settings:{...defaults.settings, ...p.settings}};
  }
  function save(data){ if(sessionOnly){memory=clone(data);return true;} try{localStorage.setItem(KEY,JSON.stringify(data));memory=clone(data);return true;}catch(e){return false;} }
  function reset(){return save(clone(defaults));}
  const money=n=>new Intl.NumberFormat('ru-KZ',{maximumFractionDigits:0}).format(Number(n)||0)+' ₸';
  const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2,8);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rawImage=s=>{const v=String(s||'');return /^(assets\/[\w./-]+\.(webp|jpg|jpeg|png|svg)|https:\/\/[^\s]+|data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+)$/i.test(v)?v:'assets/hero.webp';};
  const image=s=>esc(rawImage(s));
  window.Vanta={KEY,sessionOnly,load,save,reset,money,uid,esc,image,rawImage,defaults:clone(defaults)};
})();
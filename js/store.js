/* Shared demo data; served from the same origin for both pages. */
(() => {
  const KEY = 'vanta-detailing-v1';
  const projectsVersion = 2;
  const pair = key => [key + 'Left', key + 'Right'];
  const groups = {
    fenders: pair('fender'), mirrors: pair('mirror'), sills: pair('sill'),
    doors: [...pair('frontDoor'), ...pair('backDoor')],
    rear: ['trunk', 'rearBumper', ...pair('rearFender')]
  };
  const coverage = pkg => new Set(pkg.zones.flatMap(key => groups[key] || [key]));
  const defaults = {
    employees: [],
    vehicleFactors: { compact: .9, sedan: 1, suv: 1.2, large: 1.4 },
    zoneWeights: {
      bumper: 30,
      hood: 36,
      roof: 60,
      trunk: 40,
      rearBumper: 45,
      fenderLeft: 13,
      fenderRight: 13,
      mirrorLeft: 4,
      mirrorRight: 4,
      frontDoorLeft: 13,
      frontDoorRight: 13,
      backDoorLeft: 13,
      backDoorRight: 13,
      sillLeft: 6.5,
      sillRight: 6.5,
      rearFenderLeft: 30,
      rearFenderRight: 30
    },
    projectsVersion,
    settings: {
      heroTitle: 'Кузов, который\nловит свет',
      heroText: 'Убираем мелкие царапины полировкой, защищаем кузов плёнкой и бережно чистим салон. Рассчитайте стоимость до визита.',
      heroImage: 'assets/hero.webp',
      aboutTitle: 'Что покажет свет лампы?',
      aboutText: 'Под направленным светом видны даже тонкие царапины и круговые следы от моек. В VANTA мы показываем их владельцу и на небольшом участке проверяем, какой результат даст полировка.',
      experience: '5 лет',
      experienceLabel: 'Опыт команды в демо-студии',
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
      footerText: 'VANTA — вымышленная студия. Услуги, цены, отзывы и проекты приведены для примера.',
      translations: {
        kk: {
          heroTitle: 'Көлігіңіз қайта\nжарқырайды',
          heroText: 'Кузовты жылтыратып, ұсақ сызаттарды кетіреміз. Бояуды қорғайтын үлдір жапсырамыз, салонды мұқият тазалаймыз.',
          aboutTitle: 'Жарықта не көрінеді?',
          aboutText: 'Шамның жарығында көлікті жуғаннан қалған іздер мен ұсақ сызаттар анық көрінеді. VANTA шебері оларды сізге көрсетіп, кузовтың шағын бөлігін жылтыратып көреді.',
          experience: '5 жыл',
          experienceLabel: 'Демо студия ұжымының тәжірибесі',
          city: 'Алматы, Қазақстан',
          address: 'Студия мекенжайы әзірше көрсетілмеген',
          hours: 'Дс–Сб · 10:00–20:00 (мысал)',
          contact: 'Жазылу демо-формасы арқылы',
          footerText: 'VANTA — ойдан шығарылған студия. Қызметтер, бағалар, пікірлер мен жобалар мысал ретінде берілген.'
        }
      }
    },
    services: [
      {id:'ppf',name:'Антигравийная плёнка',category:'Защита',price:180000,duration:'1–5 дней',description:'Прозрачная плёнка помогает защитить краску от сколов. Можно оклеить переднюю часть автомобиля, весь кузов или отдельные детали.',image:'assets/works/porsche-detail.webp',active:true,translations:{kk:{name:'Қорғаныш үлдір',category:'Қорғау',description:'Мөлдір үлдір бояуды ұсақ тастардан қорғайды. Оны көліктің алдыңғы бөлігіне, бүкіл кузовқа немесе жеке бөлшектерге жапсырамыз.',duration:'1–5 күн'}}},
      {id:'ceramic',name:'Керамическое покрытие',category:'Защита',price:85000,duration:'1–2 дня',description:'Наносим на подготовленный кузов состав, который усиливает блеск лака. Вода собирается в капли, и дорожную грязь легче смыть.',image:'assets/works/range-rover-detail.webp',active:true,translations:{kk:{name:'Керамикалық қаптама',category:'Қорғау',description:'Тазартылған кузовқа лактың жылтырын күшейтетін құрам жағамыз. Су тамшы болып домалап түседі, кір оңай жуылады.',duration:'1–2 күн'}}},
      {id:'polish',name:'Полировка кузова',category:'Восстановление',price:65000,duration:'1–2 дня',description:'После пробной полировки подбираем пасту и круг. Убираем матовость и мелкие риски. Глубокие сколы требуют подкраски.',image:'assets/polish.webp',active:true,translations:{kk:{name:'Кузовты жылтырату',category:'Қалпына келтіру',description:'Алдымен шағын бөлікті жылтыратып, паста мен диск таңдаймыз. Күңгірттенген лакты жылтыратып, ұсақ сызаттарды кетіреміз. Бояуы түскен жерді қайта бояу керек.',duration:'1–2 күн'}}},
      {id:'interior',name:'Детейлинг салона',category:'Салон',price:45000,duration:'1 день',description:'Чистим обивку, ковры и пластик, проходим швы и стыки. Для кожи и ткани подбираем разные средства, затем просушиваем салон.',image:'assets/interior.webp',active:true,translations:{kk:{name:'Салон детейлингі',category:'Салон',description:'Орындықтарды, кілемшелерді, пластик бөлшектер мен тігіс араларын тазалаймыз. Былғары мен матаға бөлек құрал қолданып, салонды кептіреміз.',duration:'1 күн'}}},
      {id:'glass',name:'Защита стёкол',category:'Защита',price:25000,duration:'2–3 часа',description:'Удаляем налёт с внешней стороны стёкол и наносим водоотталкивающий состав. Капли дождя легче скатываются со стекла.',image:'assets/sedan.webp',active:true,translations:{kk:{name:'Әйнекті қорғау',category:'Қорғау',description:'Әйнектің сыртындағы қақты кетіріп, су жұқтырмайтын құрам жағамыз. Жаңбыр тамшылары әйнектен оңай сырғиды.',duration:'2–3 сағат'}}}
    ],
    packages: [
      {id:'front',name:'Фронт',factor:1,zones:['hood','bumper','fenders','mirrors'],description:'Капот, передний бампер, передние крылья и зеркала',translations:{kk:{name:'Фронт',description:'Капот, алдыңғы бампер, алдыңғы қанаттар мен айналар'}}},
      {id:'extended',name:'Фронт+',factor:1.65,zones:['hood','bumper','fenders','mirrors','sills','doors'],description:'Фронт, пороги и двери',translations:{kk:{name:'Фронт+',description:'Фронт, табалдырықтар мен есіктер'}}},
      {id:'full',name:'Весь кузов',factor:3.7,zones:['hood','bumper','fenders','mirrors','sills','doors','roof','rear'],description:'Все окрашенные наружные панели',translations:{kk:{name:'Бүкіл кузов',description:'Кузовтың боялған сыртқы бөліктері'}}}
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
      {id:'r1',name:'Алексей',car:'Porsche 911',text:'Понравилось, что до начала работ показали зоны покрытия и объяснили разницу между пакетами.',rating:5,translations:{kk:{name:'Алексей',car:'Porsche 911',text:'Жұмысты бастамай тұрып, үлдірді қай жерге жапсыратынын көрсетті. Пакеттердің айырмасын да түсіндіріп берді.'}}},
      {id:'r2',name:'Дана',car:'BMW',text:'Хотелось вернуть глубину цвета без лишних услуг. Удобно, что стоимость можно предварительно рассчитать.',rating:5,translations:{kk:{name:'Дана',car:'BMW',text:'Бояудың қанық түсін қайтарғым келді. Қажетті қызметті ғана таңдап, бағасын алдын ала есептегенім ыңғайлы болды.'}}},
      {id:'r3',name:'Марат',car:'Кроссовер',text:'Перед поездкой хотел оклеить весь кузов. Посмотрел на схеме, что входит в пакет «Фронт», и решил начать с него.',rating:5,translations:{kk:{name:'Марат',car:'Кроссовер',text:'Сапар алдында бүкіл кузовқа үлдір жапсырғым келген. Сызбадан «Фронт» пакетіне не кіретінін көріп, содан бастайын деп шештім.'}}}
    ],
    faqs: [
      {id:'f1',q:'Что влияет на цену?',a:'Размер автомобиля, состояние лака и площадь оклейки. Например, перед нанесением керамики может понадобиться полировка. Калькулятор показывает примерную сумму по демо-ценам.',translations:{kk:{q:'Баға неге байланысты?',a:'Баға көліктің көлеміне, лактың күйіне және үлдір жапсырылатын аумаққа байланысты. Мысалы, керамика жағар алдында кузовты жылтырату қажет болуы мүмкін. Калькулятор үлгі бағамен есептейді.'}}},
      {id:'f2',q:'Можно совместить плёнку и керамику?',a:'Да. Например, бампер и капот можно оклеить плёнкой, а остальные детали покрыть керамикой. Для нанесения поверх плёнки нужен совместимый состав.',translations:{kk:{q:'Үлдір мен керамиканы бірге қолдануға бола ма?',a:'Иә. Мысалы, бампер мен капотқа үлдір жапсырып, қалған бөліктерге керамика жағуға болады. Үлдірдің үстіне жағатын құрам оған үйлесімді болуы керек.'}}},
      {id:'f3',q:'На сколько оставить машину?',a:'На обработку стёкол обычно закладывают 2–3 часа, на чистку салона — день, на оклейку — от одного до пяти дней. Точный срок зависит от объёма работ.',translations:{kk:{q:'Көлікті қанша уақытқа қалдырамын?',a:'Әйнекті өңдеуге шамамен 2–3 сағат, салонды тазалауға бір күн, үлдір жапсыруға 1–5 күн кетеді. Нақты мерзім жұмыс көлеміне байланысты.'}}},
      {id:'f4',q:'Форма бронирует время?',a:'Нет. Это демо-сайт. Заявка остаётся в вашем браузере. Используйте вымышленные имя и контакты.',translations:{kk:{q:'Өтінім жіберсем, уақыт белгілене ме?',a:'Жоқ. Бұл демо сайт. Өтінім тек браузеріңізде сақталады. Ойдан шығарылған есім мен байланыс деректерін енгізіңіз.'}}}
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
  window.Vanta={coverage,KEY,sessionOnly,load,save,reset,money,uid,esc,image,rawImage,defaults:clone(defaults)};
})();
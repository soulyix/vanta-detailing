/* Centralized i18n system for RU/KZ */
(() => {
  const LANG_KEY = 'vanta-lang';
  const DEFAULT_LANG = 'ru';
  const SUPPORTED = ['ru', 'kk'];

  const translations = {
    ru: {
      // Navigation
      nav: {
        studio: 'Студия',
        label: 'Основная навигация',
        home: 'Главная',
        language: 'Выбор языка',
        dark: 'Тёмная тема',
        enableLight: 'Включить светлую тему',
        enableDark: 'Включить тёмную тему',
        services: 'Услуги',
        works: 'Работы',
        contact: 'Контакты',
        book: 'Записаться',
        city: 'Алматы, KZ'
      },
      // Hero
      hero: {
        eyebrow: 'Автомобильный уход / Алматы',
        title: 'Кузов, который\nловит свет',
        description: 'Детейлинг, защита кузова и уход за салоном. Возвращаем автомобилю выразительность, которую хочется сохранить.',
        ctaCalc: 'Рассчитать стоимость',
        ctaWorks: 'Смотреть работы',
        note: 'Концепт студии · демонстрационный сайт',
        bottom1: '01 / Защита кузова',
        bottom2: '02 / Восстановление',
        bottom3: '03 / Уход за салоном'
      },
      // About
      about: {
        label: '01 / Студия',
        title: 'Всё начинается с поверхности',
        text: 'VANTA — концепт студии автомобильного ухода в Алматы. Сначала изучаем состояние покрытия, затем подбираем решение и согласовываем объём работ. От первого осмотра до финальной проверки — внимание к каждой детали.',
        experience: '5 лет · пример',
        experienceLabel: 'Опыт команды в демонстрационном сценарии',
        approach1: { title: 'Диагностика', text: 'Осмотр покрытия под светом' },
        approach2: { title: 'Материалы', text: 'Подбор под задачу и поверхность' },
        approach3: { title: 'Контроль', text: 'Проверка результата перед выдачей' }
      },
      // Services
      services: {
        label: '02 / Каталог',
        title: 'Уход по существу',
        subtitle: 'От защиты нового автомобиля до восстановления покрытия. Выберите направление.',
        addToCalc: 'Добавить в расчёт ↗',
        ppf: { name: 'Антигравийная плёнка', cat: 'Защита', desc: 'Прозрачная полиуретановая плёнка для зон, которые чаще всего встречаются с дорожным песком и мелкими камнями. Выберите покрытие в конфигураторе.', dur: '1–5 дней' },
        ceramic: { name: 'Керамическое покрытие', cat: 'Защита', desc: 'Гидрофобное покрытие для выразительного блеска и более простого ежедневного ухода.', dur: '1–2 дня' },
        polish: { name: 'Коррекция ЛКП', cat: 'Восстановление', desc: 'Осмотр под направленным светом, подбор абразива и аккуратная коррекция мелких дефектов лакокрасочного покрытия.', dur: '1–2 дня' },
        interior: { name: 'Детейлинг салона', cat: 'Салон', desc: 'Деликатная очистка кожи, текстиля, пластика и труднодоступных участков с подбором средств под материал.', dur: '1 день' },
        glass: { name: 'Защита стёкол', cat: 'Защита', desc: 'Очистка и гидрофобная обработка наружных поверхностей стёкол.', dur: '2–3 часа' }
      },
      // Calculator
      calc: {
        label: '03 / Конфигуратор',
        title: 'Соберите свой уход',
        subtitle: 'Выберите класс автомобиля, услуги и зоны защиты. Смета изменится сразу.',
        vehicleType: '01 / Класс автомобиля',
        vehicleModel: 'Марка и модель (необязательно)',
        vehicleModelPlaceholder: 'Например, BMW 5 Series',
        services: '02 / Услуги',
        zones: '03 / Зоны PPF',
        clear: 'Сбросить',
        hint: 'Нажмите на деталь, чтобы изменить выбор',
        chosen: 'Выбрано зон',
        custom: 'Свои зоны',
        added: 'Добавлено',
        removed: 'Убрано',
        unavailable: 'Оклейка временно недоступна',
        zoneDescDefault: 'Выберите пакет или деталь на схеме.',
        parts: {
          bumper: 'Передний бампер',
          hood: 'Капот',
          roof: 'Крыша',
          trunk: 'Крышка багажника',
          rearBumper: 'Задний бампер',
          fenderLeft: 'Левое переднее крыло',
          fenderRight: 'Правое переднее крыло',
          mirrorLeft: 'Левое зеркало',
          mirrorRight: 'Правое зеркало',
          frontDoorLeft: 'Передняя левая дверь',
          frontDoorRight: 'Передняя правая дверь',
          backDoorLeft: 'Задняя левая дверь',
          backDoorRight: 'Задняя правая дверь',
          sillLeft: 'Левый порог',
          sillRight: 'Правый порог',
          rearFenderLeft: 'Левое заднее крыло',
          rearFenderRight: 'Правое заднее крыло',
        },
        zoneDesc: 'Капот, передний бампер, передние крылья и зеркала',
        zoneDescExt: 'Фронт, пороги и двери',
        zoneDescFull: 'Все окрашенные наружные панели',
        priceLabel: 'Ориентировочная стоимость',
        total: '0 ₸',
        summaryEmpty: 'Выберите хотя бы одну услугу',
        applyQuote: 'Перенести в заявку',
        disclaimer: 'Демо-расчёт. Финальная цена зависит от осмотра и материалов.',
        carMapAria: 'Схема кузова сверху; цветом выделены зоны выбранного покрытия',
        carFront: 'Фронт',
        carRear: 'Корма',
        packages: {
          front: 'Фронт',
          extended: 'Фронт+',
          full: 'Весь кузов'
        },
        vehicleTypes: {
          compact: 'Компактный / купе',
          sedan: 'Седан / универсал',
          suv: 'Кроссовер',
          large: 'Большой внедорожник'
        }
      },
      // Works
      works: {
        label: '04 / Галерея',
        title: 'В фокусе — детали',
        subtitle: 'Иллюстративные проекты. Изображения сгенерированы и не являются работами реальной студии.',
        filterAll: 'Все',
        projectDialogTitle: 'Демонстрационный проект',
        filters: 'Фильтр работ', duration: 'Срок работы', photo: 'Фото',
        prev: 'Предыдущее фото', next: 'Следующее фото',
        discussBtn: 'Обсудить похожую работу',
        notePrefix: 'Интересует похожая работа: '
      },
      // Comparison
      comparison: {
        label: '05 / Сравнение',
        title: 'До и после',
        lead: 'Потяните за разделитель, чтобы сравнить снимки.',
        disclaimer: 'Демо · Изображения созданы с помощью ИИ',
        polish: 'Полировка кузова',
        lights: 'Восстановление фар',
        interior: 'Химчистка салона',
        before: 'До',
        after: 'После'
      },
      // Process
      process: {
        label: '06 / Процесс',
        title: 'Порядок имеет значение',
        subtitle: 'Четыре понятных шага — от оценки состояния до рекомендаций по уходу.',
        step1: { title: 'Осмотр', text: 'Фиксируем состояние и обсуждаем задачи.' },
        step2: { title: 'Согласование', text: 'Выбираем материалы, объём и сроки.' },
        step3: { title: 'Работа', text: 'Подготавливаем поверхность и выполняем услуги.' },
        step4: { title: 'Выдача', text: 'Проверяем результат и объясняем уход.' }
      },
      // Reviews & FAQ
      reviews: {
        label: '07 / Отзывы',
        title: 'Что важно клиенту',
        subtitle: 'Вымышленные отзывы для демонстрации интерфейса.',
        prev: 'Предыдущий отзыв',
        next: 'Следующий отзыв'
      },
      faq: {
        label: '08 / Вопросы',
        title: 'Перед визитом',
        q1: { q: 'Цена в калькуляторе окончательная?', a: 'Нет. Это демонстрационная ориентировочная стоимость. Реальная смета зависит от размера автомобиля, состояния покрытия и выбранных материалов.' },
        q2: { q: 'Можно совместить плёнку и керамику?', a: 'Да, такие услуги могут дополнять друг друга. Подходящий состав и порядок работ обычно согласовывают после осмотра.' },
        q3: { q: 'Сколько времени занимает детейлинг?', a: 'Срок зависит от услуги и состояния автомобиля. В каталоге указаны ориентиры для демонстрации.' },
        q4: { q: 'Как работает запись на этом сайте?', a: 'Заявка сохраняется только в localStorage этого браузера. Она не отправляется менеджеру и не является реальным бронированием.' }
      },
      // Contact & Booking
      contact: {
        label: '09 / Контакты',
        title: 'Начнём с автомобиля',
        subtitle: 'Алматы. Демо-студия без реального адреса и телефона.',
        city: 'Алматы, Казахстан',
        address: 'Адрес студии пока не указан',
        hours: 'Пн–Сб · 10:00–20:00 (пример)',
        contactText: 'Запись через демо-форму',
        mapLink: 'Открыть карту Алматы',
        bookingTitle: 'Записаться на осмотр',
        extra: 'Другая услуга или пожелание',
        estimate: 'Предварительно',
        unknown: 'По запросу',
        imported: 'Из калькулятора',
        base: 'Базовые цены',
        nameError: 'Укажите тестовое имя',
        phoneError: 'Укажите вымышленный номер или ник',
        carError: 'Укажите автомобиль',
        dateError: 'Выберите сегодня или более позднюю дату',
        saved: 'Заявка сохранена',
        local: 'Только в этом браузере. Данные не отправлены в студию.',
        bookingSubtitle: 'Не вводите реальные персональные данные. Форма сохраняется только в браузере.',
        nameLabel: 'Имя',
        namePlaceholder: 'Демо-клиент',
        phoneLabel: 'Телефон или ник в мессенджере',
        dateFormat: 'Выберите дату',
        prevMonth: 'Предыдущий месяц', nextMonth: 'Следующий месяц',
        today: 'Сегодня', clearDate: 'Очистить',
        phonePlaceholder: 'Например, @demo_client',
        carLabel: 'Автомобиль',
        carPlaceholder: 'Марка и модель',
        dateLabel: 'Желаемая дата',
        servicesLabel: 'Услуги',
        servicesPlaceholder: 'Выберите в калькуляторе или напишите вручную',
        noteLabel: 'Комментарий',
        notePlaceholder: 'Что нужно сделать?',
        submitBtn: 'Сохранить демо-заявку',
        quotePrefix: 'Предварительная смета: ',
        successMsg: 'Демо-заявка сохранена. Откройте админ-панель, чтобы увидеть её.',
        sessionMsg: 'Заявка сохранена до закрытия страницы. Она доступна в админке.',
        errorMsg: 'Заполните имя, контакт и автомобиль.',
        storageError: 'Браузер не разрешил localStorage. Заявка не сохранена постоянно.'
      },
      // Footer
      footer: {
        text: 'Демонстрационный проект. VANTA — вымышленная студия; услуги, цены, отзывы и работы приведены для примера.',
        adminLink: 'Демо-админка',
        topLink: 'Наверх'
      },
      // Admin
      admin: {
        brand: 'Studio management',
        workspace: 'Рабочее пространство',
        tabs: {
          overview: 'Обзор',
          requests: 'Заявки',
          services: 'Услуги и цены',
          projects: 'Портфолио',
          reviews: 'Отзывы',
          faqs: 'FAQ',
          settings: 'Контент сайта'
        },
        siteLink: 'Открыть сайт',
        localLabel: 'Локальная демо-панель',
        breadcrumb: 'VANTA / Управление',
        pageTitle: 'Обзор',
        notice: 'Демонстрационный режим. Нет авторизации, сервера и отправки заявок. Данные хранятся в localStorage этого браузера. Не вводите персональные данные.',
        stats: {
          requests: 'Заявки',
          services: 'Услуги',
          projects: 'Проекты',
          new: 'Новые',
          completed: 'Завершённые'
        },
        panels: {
          recentRequests: 'Последние заявки',
          servicesList: 'Список услуг',
          quickActions: 'Быстрые действия'
        },
        actions: {
          addService: 'Добавить услугу',
          addProject: 'Добавить проект',
          addReview: 'Добавить отзыв',
          addFaq: 'Добавить вопрос',
          exportData: 'Экспорт данных',
          resetData: 'Сбросить данные'
        },
        table: {
          name: 'Имя',
          phone: 'Контакт',
          car: 'Автомобиль',
          services: 'Услуги',
          total: 'Сумма',
          date: 'Дата',
          status: 'Статус',
          actions: 'Действия',
          view: 'Просмотр',
          delete: 'Удалить'
        },
        statuses: {
          new: 'Новая',
          done: 'Завершена'
        },
        editor: {
          title: 'Редактирование',
          save: 'Сохранить',
          cancel: 'Отмена',
          delete: 'Удалить',
          confirmDelete: 'Удалить эту запись?',
          fields: {
            name: 'Название',
            category: 'Категория',
            price: 'Цена',
            duration: 'Длительность',
            description: 'Описание',
            image: 'Изображение',
            active: 'Активна',
            text: 'Текст',
            rating: 'Оценка',
            question: 'Вопрос',
            answer: 'Ответ'
          }
        },
        settings: {
          title: 'Контент сайта',
          hero: 'Главный экран',
          about: 'О студии',
          contact: 'Контакты',
          footer: 'Подвал',
          saveBtn: 'Сохранить изменения'
        },
        storage: {
          title: 'Хранилище',
          used: 'Использовано',
          available: 'Доступно',
          clearBtn: 'Очистить всё',
          exportBtn: 'Экспорт JSON'
        }
      },
      // Common
      common: {
        loading: 'Загрузка…',
        error: 'Ошибка',
        close: 'Закрыть',
        confirm: 'Подтвердить',
        cancel: 'Отмена',
        save: 'Сохранить',
        delete: 'Удалить',
        edit: 'Редактировать',
        add: 'Добавить',
        search: 'Поиск',
        filter: 'Фильтр',
        all: 'Все',
        none: 'Нет данных',
        demo: 'Демо',
        from: 'от',
        days: 'дней',
        hours: 'часов',
        price: 'Цена',
        total: 'Итого',
        skip: 'К содержимому',
        menuOpen: 'Открыть меню',
        menuClose: 'Закрыть меню'
      },
      // Languages
      lang: {
        ru: 'РУС',
        kk: 'ҚАЗ'
      }
    },
    kk: {
      // Navigation
      nav: {
        studio: 'Студия',
        label: 'Негізгі навигация',
        home: 'Басты бет',
        language: 'Тілді таңдау',
        dark: 'Қараңғы тақырып',
        enableLight: 'Жарық тақырыпты қосу',
        enableDark: 'Қараңғы тақырыпты қосу',
        services: 'Қызметтер',
        works: 'Жұмыстар',
        contact: 'Байланыс',
        book: 'Жазылу',
        city: 'Алматы, ҚЗ'
      },
      // Hero
      hero: {
        eyebrow: 'Автомобиль күтімі / Алматы',
        title: 'Көлігіңізге мінсіз күтім',
        description: 'Детейлинг, кузов қорғауы және салон күтімі. Автомобильге мінсіз көрініс қайтарамыз.',
        ctaCalc: 'Құнын есептеу',
        ctaWorks: 'Жұмыстарды қарау',
        note: 'Студия концепті · демонстрациялық сайт',
        bottom1: '01 / Кузов қорғауы',
        bottom2: '02 / Қалпына келтіру',
        bottom3: '03 / Салон күтімі'
      },
      // About
      about: {
        label: '01 / Студия',
        title: 'Әр бөлшек маңызды',
        text: 'VANTA — Алматыдағы автомобиль күтімі студиясының концепті. Алдымен қаптама жағдайын зерттейміз, содан кейін шешімді таңдаймыз және жұмыс көлемін келісіміз. Бірінші қараудан соңғы тексеруге дейін — әрбір сипаттамаға назар.',
        experience: '5 жыл · мысал',
        experienceLabel: 'Команда тәжірибесі демонстрациялық сценарийде',
        approach1: { title: 'Диагностика', text: 'Жарықпен қаптама тексеру' },
        approach2: { title: 'Материалдар', text: 'Тапсырмаға және бетке сай таңдау' },
        approach3: { title: 'Бақылау', text: 'Беру алдында нәтиже тексеру' }
      },
      // Services
      services: {
        label: '02 / Каталог',
        title: 'Сутьінде күтім',
        subtitle: 'Жаңа автомобильді қорғаудан қаптаманы қалпына келтіруге дейін. Бағытты таңдаңыз.',
        addToCalc: 'Есепке қосу ↗',
        ppf: { name: 'Антигравий пленкасы', cat: 'Қорғау', desc: 'Жол қымыры мен шағын тастарда жиі кездесетін учаскелерге арналған полиуретан пленкасы. Конфигураторда қаптаманы таңдаңыз.', dur: '1–5 күн' },
        ceramic: { name: 'Керамикалық қаптама', cat: 'Қорғау', desc: 'Күнделікті күтімді оңайлату және тартымды блеск беру үшін гидрофобтік қаптама.', dur: '1–2 күн' },
        polish: { name: 'ЛКП түзетуі', cat: 'Қалпына келтіру', desc: 'Бағытталған жарықпен қарау, абразивті таңдау және лак-боя қаптамасының шағын дефекттерін дәл түзету.', dur: '1–2 күн' },
        interior: { name: 'Салон детейлингі', cat: 'Салон', desc: 'Тері, текстиль, пластик және қиын жетілетін орындарды материалға сай құралдармен тәуелсіз тазалау.', dur: '1 күн' },
        glass: { name: 'Жаңыларды қорғау', cat: 'Қорғау', desc: 'Сыртқы жаңы беттерін тазалау және гидрофобтік өңдеу.', dur: '2–3 сағат' }
      },
      // Calculator
      calc: {
        label: '03 / Конфигуратор',
        title: 'Өзіңіздің күтіміңізді жинаңыз',
        subtitle: 'Автомобиль сыныбын, қызметтерді және қорғау учаскелерін таңдаңыз. Смета бірден өзгереді.',
        vehicleType: '01 / Автомобиль сыныбы',
        vehicleModel: 'Марка және модель (міндетті емес)',
        vehicleModelPlaceholder: 'Мысалы, BMW 5 Series',
        services: '02 / Қызметтер',
        zones: '03 / PPF аймақтары',
        clear: 'Тазарту',
        hint: 'Таңдауды өзгерту үшін бөлшекті басыңыз',
        chosen: 'Таңдалған аймақтар',
        custom: 'Жеке таңдау',
        added: 'Қосылды',
        removed: 'Алып тасталды',
        unavailable: 'Қазір пленка жапсыру қолжетімсіз',
        zoneDescDefault: 'Пакетті немесе сызбадағы бөлшекті таңдаңыз.',
        parts: {
          bumper: 'Алдыңғы бампер',
          hood: 'Капот',
          roof: 'Төбе',
          trunk: 'Жүксалғыш қақпағы',
          rearBumper: 'Артқы бампер',
          fenderLeft: 'Алдыңғы сол жақ қанат',
          fenderRight: 'Алдыңғы оң жақ қанат',
          mirrorLeft: 'Сол жақ айна',
          mirrorRight: 'Оң жақ айна',
          frontDoorLeft: 'Алдыңғы сол жақ есік',
          frontDoorRight: 'Алдыңғы оң жақ есік',
          backDoorLeft: 'Артқы сол жақ есік',
          backDoorRight: 'Артқы оң жақ есік',
          sillLeft: 'Сол жақ табалдырық',
          sillRight: 'Оң жақ табалдырық',
          rearFenderLeft: 'Артқы сол жақ қанат',
          rearFenderRight: 'Артқы оң жақ қанат',
        },
        zoneDesc: 'Капот, алдын ала бампер, алдын ала крило және айналар',
        zoneDescExt: 'Фронт, үстелер және есіктер',
        zoneDescFull: 'Барлық бояуланған сыртқы панелдер',
        priceLabel: 'Болжамды құны',
        total: '0 ₸',
        summaryEmpty: 'Кемінде бір қызметті таңдаңыз',
        applyQuote: 'Өтінішке көшіру',
        disclaimer: 'Демо-есеп. Соңғы баға қарау және материалдарға байланысты.',
        carMapAria: 'Кузов жоғарыдан схемасы; таңдалған қаптама учаскелері түспен көрсетілген',
        carFront: 'Фронт',
        carRear: 'Арқа',
        packages: {
          front: 'Фронт',
          extended: 'Фронт+',
          full: 'Барлық кузов'
        },
        vehicleTypes: {
          compact: 'Компакт / купе',
          sedan: 'Седан / универсал',
          suv: 'Кроссовер',
          large: 'Үлкен кроссовер'
        }
      },
      // Works
      works: {
        label: '04 / Галерея',
        title: 'Басты назарда — бөлшектер',
        subtitle: 'Үлгі жобалар. Суреттер жасанды интеллект арқылы жасалған және нақты студияның жұмысын көрсетпейді.',
        filterAll: 'Барлығы',
        projectDialogTitle: 'Демонстрациялық жоба',
        filters: 'Жұмыстарды сүзу', duration: 'Жұмыс мерзімі', photo: 'Фото',
        prev: 'Алдыңғы фото', next: 'Келесі фото',
        discussBtn: 'Ұқсас жобаны талқылау',
        notePrefix: 'Мені осындай жұмыс қызықтырады: '
      },
      // Comparison
      comparison: {
        label: '05 / Салыстыру',
        title: 'Дейін және кейін',
        lead: 'Суреттерді салыстыру үшін бөлгішті жылжытыңыз.',
        disclaimer: 'Демо · Суреттерді жасанды интеллект жасаған',
        polish: 'Кузовты жылтырату',
        lights: 'Фараларды қалпына келтіру',
        interior: 'Салонды химиялық тазалау',
        before: 'Дейін',
        after: 'Кейін'
      },
      // Process
      process: {
        label: '06 / Процесс',
        title: 'Тартип маңызды',
        subtitle: 'Жағдайды бағалаудан күтім ұсыныстарына дейін — төрт түсінікті қадам.',
        step1: { title: 'Карау', text: 'Жағдайды тіркейміз және тапсырмаларды талқылаймыз.' },
        step2: { title: 'Келісу', text: 'Материалдарды, көлемді және мерзімдерді таңдаймыз.' },
        step3: { title: 'Жұмыс', text: 'Бетті дайындаймыз және қызметтерді орындаймыз.' },
        step4: { title: 'Беру', text: 'Нәтижені тексереміз және күтімді түсіндіреміз.' }
      },
      // Reviews & FAQ
      reviews: {
        label: '07 / Пікірлер',
        title: 'Клиент үшін маңызды нәрсе',
        subtitle: 'Интерфейсті көрсету үшін жасалған пікірлер.',
        prev: 'Алдыңғы пікір',
        next: 'Келесі пікір'
      },
      faq: {
        label: '08 / Сұрақтар',
        title: 'Келу алдында',
        q1: { q: 'Калькулятордағы баға соңғы бағаныңыз ба?', a: 'Жоқ. Бұл демонстрациялық баяндамалық құн. Нақты смета автомобиль өлшеміне, қаптама жағдайына және таңдалған материалдарға байланысты.' },
        q2: { q: 'Пленка мен керамиканы бірге қолдануға болады ма?', a: 'Иә, мұндай қызметтер бір-бірін толықтыра алады. Қараудан кейін қолайлы құрам және жұмыс тәртібі келісіледі.' },
        q3: { q: 'Детейлинг неше уақытты қажет етеді?', a: 'Мерзім қызметке және автомобиль жағдайына байланысты. Каталогта демонстрация үшін орташа мерзімдер көрсетілген.' },
        q4: { q: 'Бұл сайтта жазылу қалай жұмыс істейді?', a: 'Өтініш тек осы браузердің localStorage-ға сақталады. Ол менеджерге жіберілмейді және нақты брондау болып табылмайды.' }
      },
      // Contact & Booking
      contact: {
        label: '09 / Байланыс',
        title: 'Автомобильден бастаямыз',
        subtitle: 'Алматы. Нақты мекенжайы және телефоны жоқ демонстрациялық студия.',
        city: 'Алматы, Қазақстан',
        address: 'Студия мекенжайы әзірше көрсетілмеген',
        hours: 'Дс–Сб · 10:00–20:00 (мысал)',
        contactText: 'Жазылу демо-формасы арқылы',
        mapLink: 'Алматы картасын ашу',
        bookingTitle: 'Тексеруге жазылу',
        extra: 'Басқа қызмет немесе тілек',
        estimate: 'Алдын ала құны',
        unknown: 'Сұрау бойынша',
        imported: 'Калькулятордан',
        base: 'Базалық бағалар',
        nameError: 'Үлгі есім енгізіңіз',
        phoneError: 'Ойдан шығарылған нөмірді немесе лақап атты енгізіңіз',
        carError: 'Көлікті көрсетіңіз',
        dateError: 'Бүгінгі немесе кейінгі күнді таңдаңыз',
        saved: 'Өтінім сақталды',
        local: 'Тек осы браузерде сақталды. Деректер студияға жіберілген жоқ.',
        bookingSubtitle: 'Нақты жеке деректерді енгізбеңіз. Форма тек браузерде сақталады.',
        nameLabel: 'Аты',
        namePlaceholder: 'Демо-клиент',
        phoneLabel: 'Телефон немесе мессенджердегі ат',
        dateFormat: 'Күнді таңдаңыз',
        months: 'қаңтар ақпан наурыз сәуір мамыр маусым шілде тамыз қыркүйек қазан қараша желтоқсан',
        weekdays: 'Дс Сс Ср Бс Жм Сб Жс',
        prevMonth: 'Алдыңғы ай', nextMonth: 'Келесі ай',
        today: 'Бүгін', clearDate: 'Тазарту',
        phonePlaceholder: 'Мысалы, @demo_client',
        carLabel: 'Автомобиль',
        carPlaceholder: 'Марка және модель',
        dateLabel: 'Қалаған күн',
        servicesLabel: 'Қызметтер',
        servicesPlaceholder: 'Калькуляторда таңдаңыз немесе өзіңіз жазыңыз',
        noteLabel: 'Түсініктеме',
        notePlaceholder: 'Не жасау керек?',
        submitBtn: 'Демо-өтінімді сақтау',
        quotePrefix: 'Алдын ала есеп: ',
        successMsg: 'Демо-өтініш сақталды. Әкімші панелін ашып көріңіз.',
        sessionMsg: 'Өтініш бетті жабуға дейін сақталды. Ол әкімші панелінде қолжетімді.',
        errorMsg: 'Аты, байланыс және автомобильді толтырыңыз.',
        storageError: 'Браузер localStorage-ға рұқсат бермеді. Өтініш тұрақты сақталмады.'
      },
      // Footer
      footer: {
        text: 'Демонстрациялық жоба. VANTA — вымышленная студия; қызметтер, бағалар, пікірлер және жұмыстар тек мысал ретінде көрсетілген.',
        adminLink: 'Демо-әкімшілік',
        topLink: 'Жоғарыға'
      },
      // Admin
      admin: {
        brand: 'Studio management',
        workspace: 'Жұмыс астары',
        tabs: {
          overview: 'Жалпы көрініс',
          requests: 'Өтініштер',
          services: 'Қызметтер және бағалар',
          projects: 'Портфолио',
          reviews: 'Пікірлер',
          faqs: 'FAQ',
          settings: 'Сайт мазмұны'
        },
        siteLink: 'Сайтты ашу',
        localLabel: 'Жергілікті демо-панель',
        breadcrumb: 'VANTA / Басқару',
        pageTitle: 'Жалпы көрініс',
        notice: 'Демонстрациялық режим. Авторизация, сервер және өтініштер жіберу жоқ. Деректер осы браузердің localStorage-ында сақталады. Жеке деректерді енгізбеңіз.',
        stats: {
          requests: 'Өтініштер',
          services: 'Қызметтер',
          projects: 'Жобалар',
          new: 'Жаңа',
          completed: 'Аяқталған'
        },
        panels: {
          recentRequests: 'Соңғы өтініштер',
          servicesList: 'Қызметтер тізімі',
          quickActions: 'Жылдам әрекеттер'
        },
        actions: {
          addService: 'Қызмет қосу',
          addProject: 'Жоба қосу',
          addReview: 'Пікір қосу',
          addFaq: 'Сұрақ қосу',
          exportData: 'Деректерді экспорттау',
          resetData: 'Деректерді қалпына келтіру'
        },
        table: {
          name: 'Аты',
          phone: 'Байланыс',
          car: 'Автомобиль',
          services: 'Қызметтер',
          total: 'Сомасы',
          date: 'Күн',
          status: 'Статус',
          actions: 'Әрекеттер',
          view: 'Көру',
          delete: 'Жою'
        },
        statuses: {
          new: 'Жаңа',
          done: 'Аяқталған'
        },
        editor: {
          title: 'Өңдеу',
          save: 'Сақтау',
          cancel: 'Бас тарту',
          delete: 'Жою',
          confirmDelete: 'Бұл жазбаны жою керек пе?',
          fields: {
            name: 'Атауы',
            category: 'Санаты',
            price: 'Бағасы',
            duration: 'Үзілісі',
            description: 'Сипаттамасы',
            image: 'Суреті',
            active: 'Белсенді',
            text: 'Мәтін',
            rating: 'Баға',
            question: 'Сұрақ',
            answer: 'Жауап'
          }
        },
        settings: {
          title: 'Сайт мазмұны',
          hero: 'Басты экран',
          about: 'Студия туралы',
          contact: 'Байланыс',
          footer: 'Төменгі бөлім',
          saveBtn: 'Өзгерістерді сақтау'
        },
        storage: {
          title: 'Сақтау',
          used: 'Пайдаланылған',
          available: 'Қолжетімді',
          clearBtn: 'Барлығын тазалау',
          exportBtn: 'JSON экспорты'
        }
      },
      // Common
      common: {
        loading: 'Жүктелуде…',
        error: 'Қате',
        close: 'Жабу',
        confirm: 'Растау',
        cancel: 'Бас тарту',
        save: 'Сақтау',
        delete: 'Жою',
        edit: 'Өңдеу',
        add: 'Қосу',
        search: 'Іздеу',
        filter: 'Сүзгі',
        all: 'Барлығы',
        none: 'Дерек жоқ',
        demo: 'Демо',
        from: 'бастап',
        days: 'күн',
        hours: 'сағат',
        price: 'Баға',
        total: 'Барлығы',
        skip: 'Мазмұна өту',
        menuOpen: 'Меню ашу',
        menuClose: 'Меню жабу'
      },
      // Languages
      lang: {
        ru: 'РУС',
        kk: 'ҚАЗ'
      }
    }
  };

  let currentLang = DEFAULT_LANG;

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && SUPPORTED.includes(saved)) {
        return saved;
      }
    } catch (e) {}
    const browserLang = navigator.language.slice(0, 2).toLowerCase();
    if (SUPPORTED.includes(browserLang)) return browserLang;
    return DEFAULT_LANG;
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return false;
    currentLang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}
    document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru';
    return true;
  }

  function t(path) {
    const keys = path.split('.');
    let obj = translations[currentLang];
    for (const key of keys) {
      if (obj && typeof obj === 'object' && key in obj) {
        obj = obj[key];
      } else {
        // fallback to Russian
        obj = translations.ru;
        for (const k of keys) {
          if (obj && typeof obj === 'object' && k in obj) {
            obj = obj[k];
          } else {
            return path;
          }
        }
        break;
      }
    }
    return typeof obj === 'string' ? obj : path;
  }

  function tAll(obj, prefix = '') {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (typeof value === 'string') {
        result[key] = t(path);
      } else if (typeof value === 'object' && value !== null) {
        result[key] = tAll(value, path);
      }
    }
    return result;
  }

  function translatePage() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translation = t(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.hasAttribute('placeholder')) {
          el.placeholder = translation;
        } else {
          el.value = translation;
        }
      } else if (el.tagName === 'OPTION') {
        el.textContent = translation;
      } else {
        el.textContent = translation;
      }
    });

    // Update language switcher
    const langBtns = document.querySelectorAll('[data-lang-btn]');
    langBtns.forEach(btn => {
      const lang = btn.getAttribute('data-lang-btn');
      btn.classList.toggle('active', lang === currentLang);
      btn.setAttribute('aria-pressed', lang === currentLang);
    });

    // Update html lang
    document.documentElement.lang = currentLang === 'kk' ? 'kk' : 'ru';
  }

  function initLanguageSwitcher() {
    const container = document.querySelector('[data-lang-switcher]');
    if (!container) return;

    container.innerHTML = SUPPORTED.map(lang => `
      <button
        type="button"
        class="lang-btn${lang === currentLang ? ' active' : ''}"
        lang="${lang}"
        data-lang-btn="${lang}"
        aria-pressed="${lang === currentLang}"
        aria-label="${lang === 'kk' ? 'Қазақ тілі' : 'Русский язык'}"
      >${translations[lang].lang[lang]}</button>
    `).join('');

    container.addEventListener('click', e => {
      const btn = e.target.closest('[data-lang-btn]');
      if (!btn) return;
      const lang = btn.getAttribute('data-lang-btn');
      if (lang === currentLang) return;
      setLang(lang);
      translatePage();
      // Trigger custom event for dynamic content updates
      window.dispatchEvent(new CustomEvent('vanta:langchange', { detail: { lang } }));
    });
  }

  // Initialize
  currentLang = getLang();
  document.documentElement.lang = currentLang === 'kk' ? 'kk' : 'ru';

  window.I18n = {
    t,
    tAll,
    translatePage,
    initLanguageSwitcher,
    get currentLang() { return currentLang; },
    get supported() { return SUPPORTED; }
  };

  // Auto-init switcher when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
  } else {
    initLanguageSwitcher();
  }
})();
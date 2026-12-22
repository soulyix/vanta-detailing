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
        eyebrow: 'Детейлинг-студия / Алматы',
        title: 'Кузов, который\nловит свет',
        description: 'Убираем мелкие царапины полировкой, защищаем кузов плёнкой и бережно чистим салон. Рассчитайте стоимость до визита.',
        ctaCalc: 'Рассчитать стоимость',
        ctaWorks: 'Смотреть работы',
        note: 'VANTA — вымышленная студия. Сайт работает в деморежиме.',
        bottom1: '01 / Защита кузова',
        bottom2: '02 / Восстановление',
        bottom3: '03 / Уход за салоном'
      },
      // About
      about: {
        label: '01 / Студия',
        title: 'Что покажет свет лампы?',
        text: 'Под направленным светом видны даже тонкие царапины и круговые следы от моек. В VANTA мы показываем их владельцу и на небольшом участке проверяем, какой результат даст полировка.',
        experience: '5 лет',
        steps: '4 этапа',
        statsText: 'От осмотра до выдачи',
        experienceLabel: 'Опыт команды в демо-студии',
        approach1: { title: 'Следы от моек', text: 'Если на лаке видна тонкая «паутинка», начните с оценки глубины царапин. Для поверхностных следов часто хватает лёгкой полировки.' },
        approach2: { title: 'Частые поездки по трассе', text: 'Песок и мелкие камни чаще попадают в бампер, капот и зеркала. Эти зоны можно оклеить отдельно.' },
        approach3: { title: 'Пятна на сиденьях', text: 'Расскажите мастеру, от чего осталось пятно и чем его уже чистили. Это поможет подобрать средство для ткани или кожи.' }
      },
      // Services
      services: {
        label: '02 / Каталог',
        title: 'Услуги и цены',
        subtitle: 'Откройте услугу, чтобы узнать, что входит в работу и сколько времени она займёт.',
        addToCalc: 'Добавить в расчёт ↗',
        ppf: { name: 'Антигравийная плёнка', cat: 'Защита', desc: 'Прозрачная плёнка помогает защитить краску от сколов. Можно оклеить переднюю часть автомобиля, весь кузов или отдельные детали.', dur: '1–5 дней' },
        ceramic: { name: 'Керамическое покрытие', cat: 'Защита', desc: 'Наносим на подготовленный кузов состав, который усиливает блеск лака. Вода собирается в капли, и дорожную грязь легче смыть.', dur: '1–2 дня' },
        polish: { name: 'Полировка кузова', cat: 'Восстановление', desc: 'После пробной полировки подбираем пасту и круг. Убираем матовость и мелкие риски. Глубокие сколы требуют подкраски.', dur: '1–2 дня' },
        interior: { name: 'Детейлинг салона', cat: 'Салон', desc: 'Чистим обивку, ковры и пластик, проходим швы и стыки. Для кожи и ткани подбираем разные средства, затем просушиваем салон.', dur: '1 день' },
        glass: { name: 'Защита стёкол', cat: 'Защита', desc: 'Удаляем налёт с внешней стороны стёкол и наносим водоотталкивающий состав. Капли дождя легче скатываются со стекла.', dur: '2–3 часа' }
      },
      // Calculator
      calc: {
        label: '03 / Конфигуратор',
        title: 'Сколько стоит уход?',
        subtitle: 'Выберите класс автомобиля и услуги. Для оклейки отметьте детали на схеме или выберите пакет.',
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
        title: 'Кузов и салон в деталях',
        subtitle: 'Откройте проект, чтобы рассмотреть детали и узнать срок работ. Все проекты вымышлены, изображения созданы с помощью ИИ.',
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
        title: 'От осмотра до выдачи',
        subtitle: 'Перед визитом вспомните, какие детали перекрашивали и чем обрабатывали кузов. Это поможет мастеру при осмотре.',
        step1: { title: 'Осмотр', text: 'Вместе осматриваем автомобиль и отмечаем участки, которые вас беспокоят.' },
        step2: { title: 'Смета', text: 'Обсуждаем варианты, согласуем стоимость материалов и работ, назначаем время выдачи.' },
        step3: { title: 'Работа', text: 'Очищаем поверхность. Прежде чем обработать всю деталь, проверяем состав на небольшом участке.' },
        step4: { title: 'Выдача', text: 'Показываем результат при том же освещении. Рассказываем, когда можно мыть машину и как ухаживать за покрытием.' }
      },
      // Reviews & FAQ
      reviews: {
        label: '07 / Отзывы',
        title: 'Глазами владельцев',
        subtitle: 'Отзывы вымышлены для демо-версии сайта.',
        prev: 'Предыдущий отзыв',
        next: 'Следующий отзыв'
      },
      faq: {
        label: '08 / Вопросы',
        title: 'Перед визитом',
        q1: { q: 'Что влияет на цену?', a: 'Размер автомобиля, состояние лака и площадь оклейки. Например, перед нанесением керамики может понадобиться полировка. Калькулятор показывает примерную сумму по демо-ценам.' },
        q2: { q: 'Можно совместить плёнку и керамику?', a: 'Да. Например, бампер и капот можно оклеить плёнкой, а остальные детали покрыть керамикой. Для нанесения поверх плёнки нужен совместимый состав.' },
        q3: { q: 'На сколько оставить машину?', a: 'На обработку стёкол обычно закладывают 2–3 часа, на чистку салона — день, на оклейку — от одного до пяти дней. Точный срок зависит от объёма работ.' },
        q4: { q: 'Форма бронирует время?', a: 'Нет. Это демо-сайт. Заявка остаётся в вашем браузере. Используйте вымышленные имя и контакты.' }
      },
      // Contact & Booking
      contact: {
        label: '09 / Контакты',
        title: 'Обсудим ваш автомобиль',
        subtitle: 'Опишите задачу и укажите модель. В демо-режиме заявка остаётся в браузере и не бронирует время.',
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
        notePlaceholder: 'Например, на капоте видны следы от моек',
        submitBtn: 'Сохранить демо-заявку',
        quotePrefix: 'Предварительная смета: ',
        successMsg: 'Демо-заявка сохранена. Откройте админ-панель, чтобы увидеть её.',
        sessionMsg: 'Заявка сохранена до закрытия страницы. Она доступна в админке.',
        errorMsg: 'Заполните имя, контакт и автомобиль.',
        storageError: 'Браузер не разрешил localStorage. Заявка не сохранена постоянно.'
      },
      // Footer
      footer: {
        text: 'VANTA — вымышленная студия. Услуги, цены, отзывы и проекты приведены для примера.',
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
        startingPrice: 'от {price}',
        rating: '{score} из 5',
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
        eyebrow: 'Детейлинг студиясы / Алматы',
        title: 'Көлігіңіз қайта\nжарқырайды',
        description: 'Кузовты жылтыратып, ұсақ сызаттарды кетіреміз. Бояуды қорғайтын үлдір жапсырамыз, салонды мұқият тазалаймыз.',
        ctaCalc: 'Құнын есептеу',
        ctaWorks: 'Жұмыстарды қарау',
        note: 'VANTA — ойдан шығарылған студия. Сайт демо режимде жұмыс істейді.',
        bottom1: '01 / Кузовты қорғау',
        bottom2: '02 / Қалпына келтіру',
        bottom3: '03 / Салон күтімі'
      },
      // About
      about: {
        label: '01 / Студия',
        title: 'Жарықта не көрінеді?',
        text: 'Шамның жарығында көлікті жуғаннан қалған іздер мен ұсақ сызаттар анық көрінеді. VANTA шебері оларды сізге көрсетіп, кузовтың шағын бөлігін жылтыратып көреді.',
        experience: '5 жыл',
        steps: '4 кезең',
        statsText: 'Тексеруден көлікті тапсыруға дейін',
        experienceLabel: 'Демо студия ұжымының тәжірибесі',
        approach1: { title: 'Жуудан қалған іздер', text: 'Лакта өрмек тәрізді іздер болса, алдымен сызаттың тереңдігін тексереміз. Беткі іздерді жеңіл жылтыратумен кетіруге болады.' },
        approach2: { title: 'Тасжолда жиі жүрсеңіз', text: 'Құм мен ұсақ тас көбіне алдыңғы бамперге, капотқа және айналарға тиеді. Үлдірді осы бөліктерге ғана жапсыруға болады.' },
        approach3: { title: 'Орындықтағы дақтар', text: 'Шеберге дақтың неден қалғанын және оны немен тазалап көргеніңізді айтыңыз. Сонда ол матаға не былғарыға лайық құрал таңдайды.' }
      },
      // Services
      services: {
        label: '02 / Каталог',
        title: 'Қызметтер мен бағалар',
        subtitle: 'Қызметті таңдасаңыз, қандай жұмыс атқарылатынын және оған қанша уақыт кететінін көресіз.',
        addToCalc: 'Есепке қосу ↗',
        ppf: { name: 'Қорғаныш үлдір', cat: 'Қорғау', desc: 'Мөлдір үлдір бояуды ұсақ тастардан қорғайды. Оны көліктің алдыңғы бөлігіне, бүкіл кузовқа немесе жеке бөлшектерге жапсырамыз.', dur: '1–5 күн' },
        ceramic: { name: 'Керамикалық қаптама', cat: 'Қорғау', desc: 'Тазартылған кузовқа лактың жылтырын күшейтетін құрам жағамыз. Су тамшы болып домалап түседі, кір оңай жуылады.', dur: '1–2 күн' },
        polish: { name: 'Кузовты жылтырату', cat: 'Қалпына келтіру', desc: 'Алдымен шағын бөлікті жылтыратып, паста мен диск таңдаймыз. Күңгірттенген лакты жылтыратып, ұсақ сызаттарды кетіреміз. Бояуы түскен жерді қайта бояу керек.', dur: '1–2 күн' },
        interior: { name: 'Салон детейлингі', cat: 'Салон', desc: 'Орындықтарды, кілемшелерді, пластик бөлшектер мен тігіс араларын тазалаймыз. Былғары мен матаға бөлек құрал қолданып, салонды кептіреміз.', dur: '1 күн' },
        glass: { name: 'Әйнекті қорғау', cat: 'Қорғау', desc: 'Әйнектің сыртындағы қақты кетіріп, су жұқтырмайтын құрам жағамыз. Жаңбыр тамшылары әйнектен оңай сырғиды.', dur: '2–3 сағат' }
      },
      // Calculator
      calc: {
        label: '03 / Конфигуратор',
        title: 'Күтім қанша тұрады?',
        subtitle: 'Көлік санаты мен қызметтерді таңдаңыз. Үлдір жапсыру үшін сызбада бөлшектерді белгілеңіз немесе дайын пакетті таңдаңыз.',
        vehicleType: '01 / Көлік санаты',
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
        unavailable: 'Үлдір жапсыру қызметі уақытша қолжетімсіз',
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
        zoneDesc: 'Капот, алдыңғы бампер, алдыңғы қанаттар мен айналар',
        zoneDescExt: 'Фронт, табалдырықтар мен есіктер',
        zoneDescFull: 'Кузовтың боялған сыртқы бөліктері',
        priceLabel: 'Болжамды құны',
        total: '0 ₸',
        summaryEmpty: 'Кемінде бір қызметті таңдаңыз',
        applyQuote: 'Өтінімге қосу',
        disclaimer: 'Бұл үлгі есеп. Нақты баға көліктің күйіне және таңдалған материалдарға байланысты.',
        carMapAria: 'Кузовтың үстінен қарағандағы сызбасы. Таңдалған бөліктер түспен белгіленген.',
        carFront: 'Фронт',
        carRear: 'Арты',
        packages: {
          front: 'Фронт',
          extended: 'Фронт+',
          full: 'Бүкіл кузов'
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
        title: 'Кузов пен салон',
        subtitle: 'Жобаны ашып, бөлшектерді жақыннан көріңіз және жұмыс мерзімін біліңіз. Жобалар ойдан шығарылған, суреттерді жасанды интеллект жасаған.',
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
        title: 'Көлікті қалай дайындаймыз?',
        subtitle: 'Көліктің қай бөлігі қайта боялғанын және кузовқа қандай құрам жағылғанын алдын ала еске түсіріңіз.',
        step1: { title: 'Тексеру', text: 'Көлікті бірге қарап, сізді алаңдататын жерлерді белгілейміз.' },
        step2: { title: 'Есеп', text: 'Жұмыс пен материалдардың құнын келісіп, көлікті қай уақытта алатыныңызды белгілейміз.' },
        step3: { title: 'Өңдеу', text: 'Бетті тазалап, құралды алдымен шағын жерге жағып көреміз. Содан кейін бөлшекті толық өңдейміз.' },
        step4: { title: 'Тапсыру', text: 'Нәтижені бастапқы жарықта көрсетеміз. Көлікті қашан жууға болатынын және жабынға қалай күтім жасау керегін түсіндіреміз.' }
      },
      // Reviews & FAQ
      reviews: {
        label: '07 / Пікірлер',
        title: 'Көлік иелері не дейді?',
        subtitle: 'Пікірлер демо нұсқа үшін ойдан шығарылған.',
        prev: 'Алдыңғы пікір',
        next: 'Келесі пікір'
      },
      faq: {
        label: '08 / Сұрақтар',
        title: 'Келер алдында',
        q1: { q: 'Баға неге байланысты?', a: 'Баға көліктің көлеміне, лактың күйіне және үлдір жапсырылатын аумаққа байланысты. Мысалы, керамика жағар алдында кузовты жылтырату қажет болуы мүмкін. Калькулятор үлгі бағамен есептейді.' },
        q2: { q: 'Үлдір мен керамиканы бірге қолдануға бола ма?', a: 'Иә. Мысалы, бампер мен капотқа үлдір жапсырып, қалған бөліктерге керамика жағуға болады. Үлдірдің үстіне жағатын құрам оған үйлесімді болуы керек.' },
        q3: { q: 'Көлікті қанша уақытқа қалдырамын?', a: 'Әйнекті өңдеуге шамамен 2–3 сағат, салонды тазалауға бір күн, үлдір жапсыруға 1–5 күн кетеді. Нақты мерзім жұмыс көлеміне байланысты.' },
        q4: { q: 'Өтінім жіберсем, уақыт белгілене ме?', a: 'Жоқ. Бұл демо сайт. Өтінім тек браузеріңізде сақталады. Ойдан шығарылған есім мен байланыс деректерін енгізіңіз.' }
      },
      // Contact & Booking
      contact: {
        label: '09 / Байланыс',
        title: 'Көлігіңізге не қажет?',
        subtitle: 'Көліктің моделін және қандай жұмыс қажет екенін жазыңыз. Демо өтінім тек браузерде сақталады, уақыт брондалмайды.',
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
        notePlaceholder: 'Мысалы, капотта жуудан қалған іздер бар',
        submitBtn: 'Демо-өтінімді сақтау',
        quotePrefix: 'Алдын ала есеп: ',
        successMsg: 'Демо-өтініш сақталды. Әкімші панелін ашып көріңіз.',
        sessionMsg: 'Өтініш бетті жабуға дейін сақталды. Ол әкімші панелінде қолжетімді.',
        errorMsg: 'Аты, байланыс және автомобильді толтырыңыз.',
        storageError: 'Браузер localStorage-ға рұқсат бермеді. Өтініш тұрақты сақталмады.'
      },
      // Footer
      footer: {
        text: 'VANTA — ойдан шығарылған студия. Қызметтер, бағалар, пікірлер мен жобалар мысал ретінде берілген.',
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
        startingPrice: '{price}-ден бастап',
        rating: '5 ұпайдың {score} ұпайы',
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

  function t(path, lang = currentLang) {
    const keys = path.split('.');
    let obj = translations[lang];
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

    document.querySelectorAll('[data-i18n-label]').forEach(el => {
      el.setAttribute('aria-label', t(el.dataset.i18nLabel));
    });

    updateSwitcher(currentLang);

    // Update html lang
    document.documentElement.lang = currentLang === 'kk' ? 'kk' : 'ru';
  }

  function updateSwitcher(lang) {
    const switcher = document.querySelector('[data-lang-switcher]');
    if (!switcher) return;
    switcher.dataset.selected = lang;
    switcher.querySelectorAll('[data-lang-btn]').forEach(btn => {
      const active = btn.dataset.langBtn === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active);
    });
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let fades = [];

  function fadeText(out, resume = false) {
    const groups = document.querySelectorAll(`
      .nav-link, .nav-city, .nav-cta span, .hero-copy, .hero-photo-label span, .hero-bottom,
      .about-layout > div:last-child, .approach-strip, .section-head, .service-list,
      .service-caption span, .builder-controls, .map-head, #mapHint, .package-buttons, #zoneDescription,
      .builder-total, .filter-row, .work-info, .comparison-copy, .compare-tag, .compare-view figcaption,
      .process-list, .reviews-faq, .contact-card, #booking, .footer-inner
    `);
    const visible = Array.from(groups).filter(el => {
      const rect = el.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < innerHeight && rect.width;
    });
    const starts = visible.map(el => out || resume ? getComputedStyle(el).opacity : 0);
    fades.forEach(animation => animation.cancel());
    fades = visible.map((el, i) => el.animate(
      [{ opacity: starts[i] }, { opacity: out ? 0 : 1 }],
      { duration: out ? 145 : 265, easing: out ? 'ease-in' : 'ease-out', fill: out ? 'forwards' : 'none' }
    ));
    return Promise.all(fades.map(animation => animation.finished)).then(
      () => true,
      () => false
    );
  }

  async function changeLanguage(lang) {
    updateSwitcher(lang);
    const animate = !reduced.matches && Element.prototype.animate;
    if (lang === currentLang) {
      if (animate) await fadeText(false, true);
      return;
    }
    if (animate && !(await fadeText(true))) return;
    setLang(lang);
    window.dispatchEvent(new CustomEvent('vanta:langchange', { detail: { lang } }));
    if (animate && !reduced.matches) await fadeText(false);
    else fades.forEach(animation => animation.cancel());
  }

  reduced.addEventListener('change', () => {
    if (reduced.matches) fades.forEach(animation => animation.finish());
  });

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

    updateSwitcher(currentLang);
    container.addEventListener('click', e => {
      const btn = e.target.closest('[data-lang-btn]');
      if (!btn || btn.dataset.langBtn === container.dataset.selected) return;
      changeLanguage(btn.dataset.langBtn);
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
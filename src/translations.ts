export type Language = 'ru' | 'en' | 'ky';

export interface TranslationDict {
  header: {
    logoSubtitle: string;
    home: string;
    watches: string;
    diamonds: string;
    atelier: string;
    concierge: string;
    wishlist: string;
    vipSecure: string;
  };
  hero: {
    badge: string;
    title: string;
    titleItalic: string;
    subtitle: string;
    btnWatches: string;
    btnDiamonds: string;
    btnConcierge: string;
  };
  brandGrid: {
    title: string;
    subtitle: string;
    rolexDesc: string;
    patekDesc: string;
    omegaDesc: string;
    cartierDesc: string;
    balmainDesc: string;
    ebelDesc: string;
    originSwiss: string;
    originFrance: string;
    founded: string;
  };
  watches: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    searchPlaceholder: string;
    allBrands: string;
    noResults: string;
    specMovement: string;
    specCase: string;
    specDiameter: string;
    specDial: string;
    specBracelet: string;
    specWater: string;
    specGems: string;
    priceLabel: string;
    btnDetails: string;
    btnInquire: string;
    modalTitle: string;
    vipFormTitle: string;
    vipFormSubtitle: string;
    fieldName: string;
    fieldPhone: string;
    fieldEmail: string;
    fieldMessage: string;
    btnSubmitInquiry: string;
    btnSubmitting: string;
    successTitle: string;
    successText: string;
    btnClose: string;
  };
  diamonds: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    filterTitle: string;
    shapeLabel: string;
    colorLabel: string;
    clarityLabel: string;
    certLabel: string;
    allShapes: string;
    allColors: string;
    allClarities: string;
    allCerts: string;
    colorSuffix: string;
    noResults: string;
    priceLabel: string;
    btnCert: string;
    btnReserve: string;
    modalTitle: string;
    specCarat: string;
    specColor: string;
    specClarity: string;
    specCut: string;
    specPolish: string;
    specSymmetry: string;
    specFluor: string;
    specCert: string;
    belgianOrigin: string;
    successText: string;
    successTitle: string;
    filterShape: string;
    filterColor: string;
    filterClarity: string;
    filterCert: string;
    noResultsSub: string;
    btnDetails: string;
    btnBooking: string;
  };
  atelier: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    tabCustom: string;
    tabRing: string;
    cardWatchTitle: string;
    cardRingTitle: string;
    labelBaseWatch: string;
    labelIcrustation: string;
    labelMetal: string;
    labelEngraving: string;
    labelRingSize: string;
    labelDiamondCarat: string;
    labelClarity: string;
    optNone: string;
    optBezel: string;
    optDial: string;
    optFull: string;
    metalPlat: string;
    metalWhiteGold: string;
    metalRoseGold: string;
    metalYellowGold: string;
    placeholderEngraving: string;
    priceEstimate: string;
    btnOrder: string;
    formTitle: string;
    formSubtitle: string;
    step1: string;
    step1Title: string;
    step1NoWatch: string;
    step1NoWatchSub: string;
    step2: string;
    step2Title: string;
    step2NoDiamond: string;
    step2NoDiamondSub: string;
    step3: string;
    step3Title: string;
    step3Metal: string;
    step3MetalPlat: string;
    step3MetalPlatDesc: string;
    step3MetalRose: string;
    step3MetalRoseDesc: string;
    step3MetalWhite: string;
    step3MetalWhiteDesc: string;
    step3Engraving: string;
    step3EngravingPlaceholder: string;
    summaryTitle: string;
    summaryTotal: string;
    summaryFootnote: string;
    formSuccess: string;
    formSuccessText: string;
    formSubmit: string;
    formSubmitting: string;
  };
  concierge: {
    welcome: string;
    subtitle: string;
    placeholder: string;
    btnSend: string;
    suggestTitle: string;
    suggestRolex: string;
    suggestDiaPrice: string;
    suggestViewing: string;
    botDefaultResponse: string;
    botRolexResponse: string;
    botDiaResponse: string;
    botViewingResponse: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    colClient: string;
    colContact: string;
    colRequest: string;
    colDate: string;
    colStatus: string;
    colAction: string;
    statusPending: string;
    statusCompleted: string;
    btnComplete: string;
    filterAll: string;
    filterPending: string;
    filterCompleted: string;
    noInquiries: string;
  };
  wishlist: {
    title: string;
    empty: string;
    btnBuy: string;
  };
  promo: {
    badge: string;
    title: string;
    text: string;
    certText: string;
    insuranceText: string;
    scheduleTitle: string;
    scheduleText: string;
    daysWeek: string;
    sunday: string;
    sundaySpec: string;
    consultant: string;
    consultantTime: string;
  };
  footer: {
    description: string;
    addressLabel: string;
    addressGeneva: string;
    addressAntwerp: string;
    addressBishkek: string;
    phone: string;
    rights: string;
    confidential: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  ru: {
    header: {
      logoSubtitle: 'Haute Horlogerie & Diamants',
      home: 'Главная',
      watches: 'Часы',
      diamonds: 'Бриллианты',
      atelier: 'Ателье',
      concierge: 'AI-Консьерж',
      wishlist: 'Избранное',
      vipSecure: 'VIP SECURE',
    },
    hero: {
      badge: 'Превосходство времени, чистота вечности',
      title: 'Совершенство времени,',
      titleItalic: 'чистота вечности',
      subtitle: 'Добро пожаловать в Swiss Watch BBS — элитный часовой и ювелирный дом, объединяющий подлинные шедевры швейцарских мануфактур и редкие сертифицированные бельгийские бриллианты высочайшей пробы.',
      btnWatches: 'Каталог часов',
      btnDiamonds: 'Коллекция алмазов',
      btnConcierge: 'Связаться с AI-Консьержем',
    },
    brandGrid: {
      title: 'Легендарные Мануфактуры',
      subtitle: 'Официальные коллекции и редкие серии лучших часовых домов мира',
      rolexDesc: 'Мировой эталон престижа, точности и надежности хронометров.',
      patekDesc: 'Вершина часового искусства, семейные традиции и вечные ценности.',
      omegaDesc: 'Инновации, покорившие космос и глубины океана.',
      cartierDesc: 'Французский шик и безупречные геометрические формы.',
      balmainDesc: 'Высокая парижская мода в швейцарском исполнении.',
      ebelDesc: 'Изящный дизайн, культовые браслеты и мягкие линии.',
      originSwiss: 'Швейцария',
      originFrance: 'Франция',
      founded: 'С',
    },
    watches: {
      badge: 'Швейцарский Часовой Салон BBS',
      title: 'Оригинальные Хронометры',
      titleAccent: 'Швейцарских Мануфактур',
      subtitle: 'Мы предлагаем исключительно оригинальные шедевры чавого искусства. Каждая модель проходит тщательную экспертизу подлинности перед передачей клиенту.',
      searchPlaceholder: 'Поиск по марке, модели или референсу...',
      allBrands: 'Все марки',
      noResults: 'Модели по вашему запросу не найдены. Попробуйте изменить параметры поиска.',
      specMovement: 'Механизм',
      specCase: 'Материал корпуса',
      specDiameter: 'Диаметр корпуса',
      specDial: 'Цвет циферблата',
      specBracelet: 'Браслет / Ремешок',
      specWater: 'Водонепроницаемость',
      specGems: 'Инкрустация',
      priceLabel: 'Ориентировочная стоимость',
      btnDetails: 'Характеристики',
      btnInquire: 'VIP-показ',
      modalTitle: 'Детали хронометра',
      vipFormTitle: 'Запросить частный VIP-показ',
      vipFormSubtitle: 'Частная презентация проходит в нашем охраняемом шоуруме под сопровождением геммолога и профессионального оценщика. Мы гарантируем полную конфиденциальность.',
      fieldName: 'Ваше имя',
      fieldPhone: 'Номер телефона',
      fieldEmail: 'Электронная почта (необязательно)',
      fieldMessage: 'Особые пожелания',
      btnSubmitInquiry: 'Отправить запрос',
      btnSubmitting: 'Отправка...',
      successTitle: 'Запрос принят',
      successText: 'Наш VIP-менеджер свяжется с вами в течение 10 минут по защищенному каналу связи для согласования времени показа.',
      btnClose: 'Закрыть',
    },
    diamonds: {
      badge: 'Прямые поставки из Антверпена (Бельгия)',
      title: 'Бельгийские Бриллианты',
      titleAccent: 'Инвестиционного Класса',
      subtitle: 'Мы импортируем исключительно эталонные бесцветные алмазы высших мировых категорий D, E, F и безупречной чистоты VVS – FL с канонической огранкой Triple Excellent по классификации GIA / IGI.',
      filterTitle: 'Критерии поиска по классификации 4C',
      shapeLabel: 'Форма Огранки',
      colorLabel: 'Цветовая Группа (Color)',
      clarityLabel: 'Группа Чистоты (Clarity)',
      certLabel: 'Институт (Certificate)',
      allShapes: 'Все формы огранки',
      allColors: 'Все высшие цвета (D-F)',
      allClarities: 'Все уровни чистоты',
      allCerts: 'Все институты (GIA & IGI)',
      colorSuffix: '(Бесцветный)',
      noResults: 'Бриллианты с указанными критериями временно отсутствуют в сейфе. Пожалуйста, напишите консьержу.',
      priceLabel: 'Оценка инвестора',
      btnCert: 'Паспорт',
      btnReserve: 'Бронь',
      modalTitle: 'Сертификат алмаза GIA/IGI',
      specCarat: 'Вес (Карат)',
      specColor: 'Группа цвета',
      specClarity: 'Группа чистоты',
      specCut: 'Качество огранки',
      specPolish: 'Качество полировки',
      specSymmetry: 'Симметрия',
      specFluor: 'Флуоресценция',
      specCert: 'Лаборатория сертификации',
      belgianOrigin: 'Бельгийская огранка',
      successText: 'Ваша заявка на бриллиант успешно принята. Персональный геммолог свяжется с вами по закрытому каналу в течение 10 минут.',
      successTitle: 'Бронь подтверждена',
      filterShape: 'Форма огранки',
      filterColor: 'Цветовая группа (Color)',
      filterClarity: 'Чистота (Clarity)',
      filterCert: 'Институт (Certificate)',
      noResultsSub: 'Попробуйте изменить параметры или напишите консьержу.',
      btnDetails: 'Характеристики',
      btnBooking: 'Забронировать',
    },
    atelier: {
      badge: 'Индивидуальное Ателье «Swiss Watch BBS»',
      title: 'Индивидуальный Заказ',
      titleAccent: 'в Ювелирном Ателье',
      subtitle: 'Объедините непревзойденное часовое искусство Швейцарии с ослепительным сиянием сертифицированных бельгийских бриллиантов. Наше ателье инкрустирует безель, циферблат или изготовит уникальное платиновое кольцо-солитер по вашим меркам.',
      tabCustom: 'Кастомизация Часов',
      tabRing: 'Создание Кольца-Солитера',
      cardWatchTitle: 'Конфигуратор часов',
      cardRingTitle: 'Дизайн платинового кольца',
      labelBaseWatch: 'Базовая модель часов',
      labelIcrustation: 'Вариант инкрустации бриллиантами',
      labelMetal: 'Благородный металл',
      labelEngraving: 'Гравировка на внутренней стороне',
      labelRingSize: 'Размер кольца (EU)',
      labelDiamondCarat: 'Размер центрального бриллианта',
      labelClarity: 'Класс чистоты бриллианта',
      optNone: 'Без изменений (Заводской вид)',
      optBezel: 'Инкрустация безеля багетными алмазами (+8,500 ₣)',
      optDial: 'Замена часовых меток на бриллианты (+4,000 ₣)',
      optFull: 'Полное покрытие безеля и циферблата (+15,000 ₣)',
      metalPlat: 'Платина 950 пробы',
      metalWhiteGold: 'Белое Золото 18k (750 проба)',
      metalRoseGold: 'Розовое Золото 18k (750 проба)',
      metalYellowGold: 'Желтое Золото 18k (750 проба)',
      placeholderEngraving: 'Например, инициалы или дата...',
      priceEstimate: 'Предварительная стоимость заказа',
      btnOrder: 'Оформить заказ в ателье',
      formTitle: 'Подтверждение заказа в Ателье',
      formSubtitle: 'Каждое изделие создается вручную главным ювелиром BBS в Антверпене. Срок исполнения — от 14 до 30 рабочих дней.',
      step1: 'Шаг 1 из 3',
      step1Title: 'Выберите базовые часы для кастомизации',
      step1NoWatch: 'Без базовых часов',
      step1NoWatchSub: 'Создать только платиновое кольцо',
      step2: 'Шаг 2 из 3',
      step2Title: 'Выберите инкрустационный бриллиант',
      step2NoDiamond: 'Без бриллианта',
      step2NoDiamondSub: 'Кастомизация только корпуса часов',
      step3: 'Шаг 3 из 3',
      step3Title: 'Благородный металл и гравировка',
      step3Metal: 'Материал оправы',
      step3MetalPlat: 'Платина 950 пробы',
      step3MetalPlatDesc: 'Самый прочный и благородный гипоаллергенный металл.',
      step3MetalRose: 'Розовое Золото 18k',
      step3MetalRoseDesc: 'Классический теплый оттенок 750 пробы.',
      step3MetalWhite: 'Белое Золото 18k',
      step3MetalWhiteDesc: 'Изысканный холодный блеск родированного золота.',
      step3Engraving: 'Персональная внутренняя гравировка',
      step3EngravingPlaceholder: 'Введите надпись (инициалы, дата)...',
      summaryTitle: 'Смета вашего заказа',
      summaryTotal: 'Ориентировочная общая стоимость',
      summaryFootnote: 'Цены включают в себя работу мастеров BBS в Антверпене и страховку Brink\'s.',
      formSuccess: 'Заказ принят',
      formSuccessText: 'Спецификация передана ювелиру. Мы свяжемся с вами по закрытой линии в течение 10 минут.',
      formSubmit: 'Отправить заказ в ателье',
      formSubmitting: 'Передача данных...',
    },
    concierge: {
      welcome: 'Добро пожаловать в VIP Консьерж-Сервис Swiss Watch BBS',
      subtitle: 'Я — ваш персональный консьерж высокого часового и ювелирного искусства. Задайте любой вопрос о наших коллекциях часов, бриллиантов или условиях закрытой доставки.',
      placeholder: 'Задайте вопрос консьержу...',
      btnSend: 'Отправить',
      suggestTitle: 'Частые вопросы:',
      suggestRolex: 'Покажи мне платиновые часы Rolex',
      suggestDiaPrice: 'Какова цена бриллианта весом 3 карата?',
      suggestViewing: 'Как заказать приватную примерку в Бишкеке?',
      botDefaultResponse: 'Благодарю за обращение. Данный запрос направлен вашему личному эксперту-консультанту BBS. Мы подготовим развернутый ответ по закрытому каналу связи.',
      botRolexResponse: 'С удовольствием! Наш главный шедевр — Rolex Cosmograph Daytona референс 126506-0001 из платины 950-й пробы с ледяным голубым циферблатом. По вашему желанию ателье может инкрустировать его бельгийскими бриллиантами огранки багет. Желаете забронировать VIP-показ этого хронометра?',
      botDiaResponse: 'В нашем сейфе представлен изумительный изумрудный бриллиант (Emerald Cut) весом 3.12 карата, цвета F, чистоты FL (абсолютно чистый) с сертификатом GIA #1198402941. Его ориентировочная стоимость составляет $ 49,500. Камень находится на застрахованном хранении в Антверпене и готов к конфиденциальной доставке.',
      botViewingResponse: 'Мы организуем полностью защищенную доставку ценностей бронированными автомобилями спецсвязи. Показ может быть проведен в нашем VIP-зале, либо в охраняемом VIP-шоуруме в Бишкеке. Для этого оформите бронь на любой товар или напишите ваши контакты нашему VIP-менеджеру.',
    },
    dashboard: {
      title: 'Панель запросов VIP-клиентов',
      subtitle: 'Система защищенного мониторинга входящих бронирований и заказов в ателье',
      colClient: 'Клиент',
      colContact: 'Контакты',
      colRequest: 'Предмет запроса',
      colDate: 'Дата и Время',
      colStatus: 'Статус',
      colAction: 'Действие',
      statusPending: 'В обработке',
      statusCompleted: 'Согласовано',
      btnComplete: 'Подтвердить показ',
      filterAll: 'Все запросы',
      filterPending: 'Новые',
      filterCompleted: 'Согласованные',
      noInquiries: 'Активных запросов на показ пока нет.',
    },
    wishlist: {
      title: 'Ваша VIP коллекция',
      empty: 'Список избранного пуст. Добавьте понравившиеся хронометры из каталога.',
      btnBuy: 'Заказать показ',
    },
    promo: {
      badge: 'Закрытый показ',
      title: 'Эксклюзивная Логистика и Примерка',
      text: 'Наш бутик организует полностью конфиденциальную доставку забронированных ценностей под специализированной вооруженной охраной. Вы можете примерить понравившиеся модели часов или проверить характеристики бриллиантов геммологическим микроскопом в нашем охраняемом VIP-шоуруме.',
      certText: 'Сертифицировано GIA / IGI',
      insuranceText: "Страхование Brink's",
      scheduleTitle: 'График работы VIP-салона',
      scheduleText: 'Прием посетителей в Женеве и Антверпене осуществляется исключительно по предварительной записи для гарантирования безопасности.',
      daysWeek: 'Понедельник — Суббота:',
      sunday: 'Воскресенье:',
      sundaySpec: 'По специальному согласованию',
      consultant: 'Консультация эксперта:',
      consultantTime: 'Круглосуточно 24/7',
    },
    footer: {
      description: 'Официальный представитель швейцарских мануфактур и антверпенских алмазных бирж в Центральной Азии. Полная конфиденциальность транзакций и VIP-доставка под вооруженной охраной.',
      addressLabel: 'Бутики на карте:',
      addressGeneva: 'Женева: Rue du Rhône 42, 1204 Genève, Швейцария',
      addressAntwerp: 'Антверпен: Hoveniersstraat 30, 2018 Antwerpen, Бельгия',
      addressBishkek: 'Бишкек: VIP-салон Swiss BBS, бул. Эркиндик 21, Кыргызстан',
      phone: 'Телефон VIP-линии:',
      rights: 'Все права защищены. Показ осуществляется по предварительной записи.',
      confidential: 'Конфиденциальность гарантируется протоколами безопасности Brink\'s.',
    },
  },
  en: {
    header: {
      logoSubtitle: 'Haute Horlogerie & Diamonds',
      home: 'Home',
      watches: 'Watches',
      diamonds: 'Diamonds',
      atelier: 'Atelier',
      concierge: 'AI Concierge',
      wishlist: 'Wishlist',
      vipSecure: 'VIP SECURE',
    },
    hero: {
      badge: 'Excellence of time, purity of eternity',
      title: 'Perfection of Time,',
      titleItalic: 'Purity of Eternity',
      subtitle: 'Welcome to Swiss Watch BBS — an elite watch and jewelry house uniting authentic Swiss masterpieces and rare certified Belgian diamonds of the highest caliber.',
      btnWatches: 'Watch Catalog',
      btnDiamonds: 'Diamond Collection',
      btnConcierge: 'Contact AI Concierge',
    },
    brandGrid: {
      title: 'Legendary Manufactures',
      subtitle: 'Official collections and rare series from the world\'s finest watch houses',
      rolexDesc: 'The ultimate world standard for prestige, precision, and reliability of chronometers.',
      patekDesc: 'The pinnacle of fine watchmaking, family traditions, and timeless values.',
      omegaDesc: 'Pioneering innovations that conquered outer space and ocean depths.',
      cartierDesc: 'French chic and impeccable geometric designs.',
      balmainDesc: 'Haute Parisian fashion met with Swiss precision.',
      ebelDesc: 'Graceful designs, iconic wave bracelets, and elegant curves.',
      originSwiss: 'Switzerland',
      originFrance: 'France',
      founded: 'Since',
    },
    watches: {
      badge: 'Swiss Watch Salon BBS',
      title: 'Original Timepieces',
      titleAccent: 'Swiss Manufactures',
      subtitle: 'We offer exclusively authentic masterpieces of horological art. Every model undergoes meticulous authentication before presentation.',
      searchPlaceholder: 'Search by brand, model, or reference...',
      allBrands: 'All Brands',
      noResults: 'No watch models found matching your search. Please adjust your filters.',
      specMovement: 'Movement',
      specCase: 'Case Material',
      specDiameter: 'Diameter',
      specDial: 'Dial Color',
      specBracelet: 'Bracelet / Strap',
      specWater: 'Water Resistance',
      specGems: 'Diamond Setting',
      priceLabel: 'Approximate Value',
      btnDetails: 'Specifications',
      btnInquire: 'VIP Showing',
      modalTitle: 'Timepiece Details',
      vipFormTitle: 'Request a Private VIP Showing',
      vipFormSubtitle: 'Private presentations take place in our secured showroom accompanied by a certified gemologist and evaluator. Absolute confidentiality guaranteed.',
      fieldName: 'Your Name',
      fieldPhone: 'Phone Number',
      fieldEmail: 'Email Address (optional)',
      fieldMessage: 'Special Requests',
      btnSubmitInquiry: 'Submit Request',
      btnSubmitting: 'Submitting...',
      successTitle: 'Request Received',
      successText: 'Our VIP manager will contact you within 10 minutes via a secure channel to arrange your viewing.',
      btnClose: 'Close',
    },
    diamonds: {
      badge: 'Direct Import from Antwerp (Belgium)',
      title: 'Belgian Diamonds',
      titleAccent: 'Investment Grade',
      subtitle: 'We import exclusively immaculate D, E, F color and VVS – FL clarity colorless diamonds with Triple Excellent cut classification certified by GIA / IGI.',
      filterTitle: '4C Classification Search Criteria',
      shapeLabel: 'Shape Cut',
      colorLabel: 'Color Group',
      clarityLabel: 'Clarity Group',
      certLabel: 'Institute Certificate',
      allShapes: 'All Shape Cuts',
      allColors: 'All Top Colors (D-F)',
      allClarities: 'All Clarity Levels',
      allCerts: 'All Institutes (GIA & IGI)',
      colorSuffix: '(Colorless)',
      noResults: 'Diamonds with the specified criteria are currently unavailable in the vault. Please write to our concierge.',
      priceLabel: 'Investment Estimate',
      btnCert: 'Passport',
      btnReserve: 'Reserve',
      modalTitle: 'GIA/IGI Diamond Certificate',
      specCarat: 'Carat Weight',
      specColor: 'Color Grade',
      specClarity: 'Clarity Grade',
      specCut: 'Cut Grade',
      specPolish: 'Polish',
      specSymmetry: 'Symmetry',
      specFluor: 'Fluorescence',
      specCert: 'Certification Lab',
      belgianOrigin: 'Belgian Cut',
      successText: 'Your diamond reservation request has been submitted. A personal gemologist will contact you via a secure channel within 10 minutes.',
      successTitle: 'Reservation Confirmed',
      filterShape: 'Shape Cut',
      filterColor: 'Color Group (Color)',
      filterClarity: 'Clarity Group (Clarity)',
      filterCert: 'Institute (Certificate)',
      noResultsSub: 'Please try modifying filters or write to our concierge.',
      btnDetails: 'Specifications',
      btnBooking: 'Reserve Diamond',
    },
    atelier: {
      badge: 'Custom Atelier «Swiss Watch BBS»',
      title: 'Bespoke Order',
      titleAccent: 'in Jewelry Atelier',
      subtitle: 'Merge the incomparable watchmaking of Switzerland with the dazzling fire of certified Belgian diamonds. Our atelier will custom-set the bezel, dial, or craft a unique platinum solitaire ring to your exact measurements.',
      tabCustom: 'Watch Customization',
      tabRing: 'Solitaire Ring Design',
      cardWatchTitle: 'Watch Configurator',
      cardRingTitle: 'Platinum Ring Design',
      labelBaseWatch: 'Base Watch Model',
      labelIcrustation: 'Diamond Setting Option',
      labelMetal: 'Noble Metal',
      labelEngraving: 'Inner Side Engraving',
      labelRingSize: 'Ring Size (EU)',
      labelDiamondCarat: 'Center Diamond Size',
      labelClarity: 'Diamond Clarity Grade',
      optNone: 'No Changes (Factory look)',
      optBezel: 'Baguette Diamond Bezel Setting (+8,500 ₣)',
      optDial: 'Replace Hour Markers with Diamonds (+4,000 ₣)',
      optFull: 'Full Bezel & Dial Custom Setting (+15,000 ₣)',
      metalPlat: 'Platinum 950',
      metalWhiteGold: '18k White Gold (750 hallmark)',
      metalRoseGold: '18k Rose Gold (750 hallmark)',
      metalYellowGold: '18k Yellow Gold (750 hallmark)',
      placeholderEngraving: 'For example, initials or a date...',
      priceEstimate: 'Estimated Order Value',
      btnOrder: 'Place Order in Atelier',
      formTitle: 'Atelier Order Confirmation',
      formSubtitle: 'Every piece is hand-crafted by our master jeweler in Antwerp. Production time ranges from 14 to 30 business days.',
      step1: 'Step 1 of 3',
      step1Title: 'Select base timepiece for customization',
      step1NoWatch: 'Without base timepiece',
      step1NoWatchSub: 'Design a platinum solitaire ring only',
      step2: 'Step 2 of 3',
      step2Title: 'Select brilliant cut diamond setting',
      step2NoDiamond: 'Without diamond',
      step2NoDiamondSub: 'Customize timepiece casing only',
      step3: 'Step 3 of 3',
      step3Title: 'Noble metal setting & engraving',
      step3Metal: 'Casing Metal',
      step3MetalPlat: 'Platinum 950',
      step3MetalPlatDesc: 'The most durable, noble, hypoallergenic metal available.',
      step3MetalRose: '18k Rose Gold',
      step3MetalRoseDesc: 'Classic warm luxurious 750 gold tone.',
      step3MetalWhite: '18k White Gold',
      step3MetalWhiteDesc: 'Refined cold brightness of rhodium-plated gold.',
      step3Engraving: 'Personal Internal Engraving',
      step3EngravingPlaceholder: 'Enter inscription (initials, date)...',
      summaryTitle: 'Your Order Estimate',
      summaryTotal: 'Estimated Total Order Value',
      summaryFootnote: 'Pricing includes hand-craft by BBS master jewelers in Antwerp and fully secured Brink\'s insurance.',
      formSuccess: 'Order Placed',
      formSuccessText: 'Your bespoke specifications have been sent to our jeweler. We will contact you via secure VIP line within 10 minutes.',
      formSubmit: 'Submit Order to Atelier',
      formSubmitting: 'Submitting specifications...',
    },
    concierge: {
      welcome: 'Welcome to Swiss Watch BBS VIP Concierge Service',
      subtitle: 'I am your personal haute horlogerie and fine diamond concierge. Ask me anything about our collections, customized atelier, or secure private delivery.',
      placeholder: 'Ask our concierge...',
      btnSend: 'Send',
      suggestTitle: 'Common Questions:',
      suggestRolex: 'Show me the platinum Rolex watches',
      suggestDiaPrice: 'What is the price of a 3 carat diamond?',
      suggestViewing: 'How do I request a private showing?',
      botDefaultResponse: 'Thank you for reaching out. Your request has been forwarded to your dedicated BBS specialist. We will prepare a detailed response via our secure communication channel.',
      botRolexResponse: 'With pleasure! Our finest masterpiece is the Rolex Cosmograph Daytona reference 126506-0001, crafted in solid 950 platinum with an ice blue dial. On request, our custom atelier can set the bezel with baguette Belgian diamonds. Would you like to reserve a private VIP showing for this timepiece?',
      botDiaResponse: 'In our vault, we feature a stunning 3.12 Carat Emerald Cut diamond, F color, FL clarity (Flawless) with GIA Certificate #1198402941. Its estimated investment value is $ 49,500. This gemstone is securely stored in Antwerp and is ready for secure international transport.',
      botViewingResponse: 'We arrange fully secure delivery of valuable items in armored vehicles under armed guard. Viewings can be scheduled in our VIP salon or at your private secured location. To schedule, please reserve any catalog item or leave your contact details with us.',
    },
    dashboard: {
      title: 'VIP Client Inquiry Panel',
      subtitle: 'Secure monitoring system for pending bookings, showings, and atelier orders',
      colClient: 'Client',
      colContact: 'Contacts',
      colRequest: 'Requested Item',
      colDate: 'Date & Time',
      colStatus: 'Status',
      colAction: 'Action',
      statusPending: 'In Processing',
      statusCompleted: 'Approved',
      btnComplete: 'Approve Showing',
      filterAll: 'All Inquiries',
      filterPending: 'New',
      filterCompleted: 'Approved',
      noInquiries: 'No active requests at the moment.',
    },
    wishlist: {
      title: 'Your VIP Collection',
      empty: 'Your wishlist is empty. Add beautiful chronometers from our catalog.',
      btnBuy: 'Order Showing',
    },
    promo: {
      badge: 'Private Showing',
      title: 'Exclusive Logistics & Fitting',
      text: "Our boutique organizes completely confidential delivery of reserved values under specialized armed escort. You can try on your selected watch models or verify diamond specifications with a gemological microscope in our secured VIP showrooms.",
      certText: 'Certified GIA / IGI',
      insuranceText: "Brink's Insured Transport",
      scheduleTitle: 'VIP Salon Schedule',
      scheduleText: 'Visits to our Geneva and Antwerp salons are strictly by appointment only to guarantee maximum safety and exclusivity.',
      daysWeek: 'Monday — Saturday:',
      sunday: 'Sunday:',
      sundaySpec: 'By prior special arrangement',
      consultant: 'Expert Consultation:',
      consultantTime: 'Available 24/7',
    },
    footer: {
      description: 'Official representative of elite Swiss manufactures and Antwerp diamond bourses in Central Asia. Full transaction confidentiality and VIP delivery under armored guard.',
      addressLabel: 'Boutique Locations:',
      addressGeneva: 'Geneva: Rue du Rhône 42, 1204 Genève, Switzerland',
      addressAntwerp: 'Antwerp: Hoveniersstraat 30, 2018 Antwerpen, Belgium',
      addressBishkek: 'Bishkek: VIP-salon Swiss BBS, Erkindik Blvd 21, Kyrgyzstan',
      phone: 'VIP Line Phone:',
      rights: 'All rights reserved. Presentation strictly by prior appointment.',
      confidential: 'Confidentiality secured by Brink\'s safety protocols.',
    },
  },
  ky: {
    header: {
      logoSubtitle: 'Haute Horlogerie & Diamants',
      home: 'Башкы бет',
      watches: 'Сааттар',
      diamonds: 'Бриллианттар',
      atelier: 'Ателье',
      concierge: 'AI-Консьерж',
      wishlist: 'Тандалган',
      vipSecure: 'VIP SECURE',
    },
    hero: {
      badge: 'Убакыттын улуулугу, түбөлүктүүлүктүн тазалыгы',
      title: 'Убакыттын жеткилеңдиги,',
      titleItalic: 'түбөлүктүүлүктүн тазалыгы',
      subtitle: 'Swiss Watch BBS люкс чалуу жана зергер үйүнө кош келиңиз — швейцариялык мануфактуралардын түп нуска шедеврлерин жана жогорку пробадагы сейрек кездешүүчү тастыкталган бельгиялык бриллианттарды бириктирет.',
      btnWatches: 'Сааттар каталогу',
      btnDiamonds: 'Алмаз коллекциясы',
      btnConcierge: 'AI-Консьерж менен байланышуу',
    },
    brandGrid: {
      title: 'Легендарлуу Мануфактуралар',
      subtitle: 'Дүйнөдөгү эң мыкты саат үйлөрүнүн расмий коллекциялары жана сейрек сериялары',
      rolexDesc: 'Хронометрлердин абройлуулугунун, тактыгынын жана ишенимдүүлүгүнүн дүйнөлүк эталону.',
      patekDesc: 'Саат жасоо өнөрүнүн туу чокусу, үй-бүлөлүк салттар жана түбөлүктүү баалуулуктар.',
      omegaDesc: 'Космосту жана океан тереңдиктерин багындырган инновациялар.',
      cartierDesc: 'Француздук кооздук жана кемчиликсиз геометриялык формалар.',
      balmainDesc: 'Швейцариялык деңгээлде жасалган жогорку Париж модасы.',
      ebelDesc: 'Назик дизайн, атактуу толкун сымал билериктер жана жумшак сызыктар.',
      originSwiss: 'Швейцария',
      originFrance: 'Франция',
      founded: 'Жылдан бери',
    },
    watches: {
      badge: 'Швейцария Саат Салону BBS',
      title: 'Түп Нуска Сааттар',
      titleAccent: 'Швейцария Мануфактуралары',
      subtitle: 'Биз саат өнөрүнүн оригиналдуу гана шедеврлерин сунуштайбыз. Ар бир модель кардардын колуна тийгенге чейин кылдат экспертизадан өткөрүлөт.',
      searchPlaceholder: 'Маркасы, модели же референси боюнча издөө...',
      allBrands: 'Бардык бренддер',
      noResults: 'Сиздин издөөңүз боюнча моделдер табылган жок. Издөө шарттарын өзгөртүп көрүңүз.',
      specMovement: 'Механизм',
      specCase: 'Корпустун материалы',
      specDiameter: 'Диаметри',
      specDial: 'Циферблаттын түсү',
      specBracelet: 'Браслет / Боо',
      specWater: 'Суу өткөрбөөчүлүгү',
      specGems: 'Бриллиант чөгөрүү',
      priceLabel: 'Болжолдуу баасы',
      btnDetails: 'Мүнөздөмөсү',
      btnInquire: 'VIP-көрсөтүү',
      modalTitle: 'Сааттын мүнөздөмөлөрү',
      vipFormTitle: 'Жеке VIP-көрсөтүүгө суроо-талап жөнөтүү',
      vipFormSubtitle: 'Жеке көрсөтүү биздин кайтарылган VIP-шоурумда геммолог жана кесипкөй баалоочунун коштоосунда өтөт. Толук купуялуулукка кепилдик беребиз.',
      fieldName: 'Атыңыз',
      fieldPhone: 'Телефон номериңиз',
      fieldEmail: 'Электрондук почта (милдеттүү эмес)',
      fieldMessage: 'Өзгөчө каалоолор',
      btnSubmitInquiry: 'Суроо-талапты жөнөтүү',
      btnSubmitting: 'Жөнөтүлүүдө...',
      successTitle: 'Суроо-талап кабыл алынды',
      successText: 'Биздин VIP-менеджер көрсөтүү убактысын макулдашуу үчүн коопсуз байланыш каналы аркылуу 10 мүнөттүн ичинде сиз менен байланышат.',
      btnClose: 'Жабуу',
    },
    diamonds: {
      badge: 'Антверпенден түз жеткирүү (Бельгия)',
      title: 'Бельгия Бриллианттары',
      titleAccent: 'Инвестициялык Класстагы',
      subtitle: 'Биз GIA / IGI классификациясы боюнча эң жогорку Triple Excellent кесилишиндеги D, E, F түстүү жана VVS – FL тазалыктагы гана өзгөчө табигый алмаздарды импорттойбуз.',
      filterTitle: '4C классификациясы боюнча издөө шарттары',
      shapeLabel: 'Кесүү формасы',
      colorLabel: 'Түс тобу (Color)',
      clarityLabel: 'Тазалык тобу (Clarity)',
      certLabel: 'Институт (Certificate)',
      allShapes: 'Бардык кесүү формалары',
      allColors: 'Бардык жогорку түстөр (D-F)',
      allClarities: 'Бардык тазалык деңгээлдери',
      allCerts: 'Бардык институттар (GIA & IGI)',
      colorSuffix: '(Түссүз)',
      noResults: 'Көрсөтүлгөн критерийлердеги бриллианттар сейфте убактылуу жок. Консьержге жазыңыз.',
      priceLabel: 'Инвестордук баалоо',
      btnCert: 'Паспорт',
      btnReserve: 'Брондоо',
      modalTitle: 'GIA/IGI бриллиант сертификаты',
      specCarat: 'Салмагы (Карат)',
      specColor: 'Түс тобу',
      specClarity: 'Тазалык тобу',
      specCut: 'Кесүү сапаты',
      specPolish: 'Жылтыратуу сапаты',
      specSymmetry: 'Симметриясы',
      specFluor: 'Флуоресценция',
      specCert: 'Сертификаттоо лабораториясы',
      belgianOrigin: 'Бельгиялык кесилиш',
      successText: 'Бриллиантка суроо-талабыңыз ийгиликтүү кабыл алынды. Жеке геммолог сиз менен 10 мүнөттүн ичинде коопсуз байланыш каналы аркылуу байланышат.',
      successTitle: 'Брондоо тастыкталды',
      filterShape: 'Кесүү формасы',
      filterColor: 'Түс тобу (Color)',
      filterClarity: 'Тазалык тобу (Clarity)',
      filterCert: 'Институт (Certificate)',
      noResultsSub: 'Чыпкаларды өзгөртүп көрүңүз же консьержге жазыңыз.',
      btnDetails: 'Мүнөздөмөсү',
      btnBooking: 'Алмазды Брондоо',
    },
    atelier: {
      badge: 'Жеке Ателье «Swiss Watch BBS»',
      title: 'Жеке Буйрутма',
      titleAccent: 'Зергердик Ательеде',
      subtitle: 'Швейцариянын теңдешсиз саат өнөрүн бельгиялык бриллианттардын укмуштуудай жаркыроосу менен айкалыштырыңыз. Биздин ателье сааттын безелин, циферблатын кооздойт же сиздин өлчөмүңүз боюнча уникалдуу платина шакегин жасайт.',
      tabCustom: 'Сааттарды кастомизациялоо',
      tabRing: 'Солитер Шакегин Жасоо',
      cardWatchTitle: 'Сааттардын конфигуратору',
      cardRingTitle: 'Платина шакегинин дизайны',
      labelBaseWatch: 'Сааттын базалык модели',
      labelIcrustation: 'Бриллиант чөгөрүү варианты',
      labelMetal: 'Асыл металл',
      labelEngraving: 'Ички жагына гравировка',
      labelRingSize: 'Шакек өлчөмү (EU)',
      labelDiamondCarat: 'Негизги бриллианттын өлчөмү',
      labelClarity: 'Бриллианттын тазалык классы',
      optNone: 'Өзгөртүүсүз (Заводдук көрүнүш)',
      optBezel: 'Безелди багет бриллианттары менен кооздоо (+8,500 ₣)',
      optDial: 'Убакыт белгилерин бриллианттарга алмаштыруу (+4,000 ₣)',
      optFull: 'Безель жана циферблатты толук бриллиант менен каптоо (+15,000 ₣)',
      metalPlat: 'Платина 950 пробасы',
      metalWhiteGold: 'Ак Алтын 18k (750 проба)',
      metalRoseGold: 'Кызгылт Алтын 18k (750 проба)',
      metalYellowGold: 'Сары Алтын 18k (750 проба)',
      placeholderEngraving: 'Мисалы, баш тамгалар же дата...',
      priceEstimate: 'Буйрутманын болжолдуу баасы',
      btnOrder: 'Ательеге буйрутма берүү',
      formTitle: 'Ательедеги буйрутманы тастыктоо',
      formSubtitle: 'Ар бир буюм Антверпендеги башкы BBS зергери тарабынан кол менен жасалат. Даярдоо мөөнөтү — 14 жумушчу күндөн 30 жумушчу күнгө чейин.',
      step1: 'Кадам 1 из 3',
      step1Title: 'Кастомизация үчүн базалык саатты тандаңыз',
      step1NoWatch: 'Базалык саатсыз',
      step1NoWatchSub: 'Платина солитер шакегин гана жасоо',
      step2: 'Кадам 2 из 3',
      step2Title: 'Кесилген бриллиантты тандаңыз',
      step2NoDiamond: 'Бриллиантсыз',
      step2NoDiamondSub: 'Сааттын корпусун гана кастомизациялоо',
      step3: 'Кадам 3 из 3',
      step3Title: 'Асыл металл жана гравировка',
      step3Metal: 'Алкактын материалы',
      step3MetalPlat: 'Платина 950 пробасы',
      step3MetalPlatDesc: 'Эң бышык жана эң асыл гипоаллергендүү металл.',
      step3MetalRose: 'Кызгылт Алтын 18k',
      step3MetalRoseDesc: 'Классикалык жылуу кооз 750 проба.',
      step3MetalWhite: 'Ак Алтын 18k',
      step3MetalWhiteDesc: 'Родий капталган алтындын жагымдуу муздак жылтырагы.',
      step3Engraving: 'Жеке ички гравировка',
      step3EngravingPlaceholder: 'Жазууну киргизиңиз (инициалдар, дата)...',
      summaryTitle: 'Буйрутмаңыздын сметасы',
      summaryTotal: 'Болжолдуу жалпы баасы',
      summaryFootnote: 'Баага Антверпендеги BBS зергерлеринин кол эмгеги жана Brink\'s камсыздандыруусу кирет.',
      formSuccess: 'Буйрутма кабыл алынды',
      formSuccessText: 'Спецификация зергерге берилди. Биз сиз менен 10 мүнөттүн ичинде коопсуз VIP линия аркылуу байланышабыз.',
      formSubmit: 'Ательеге буйрутма жөнөтүү',
      formSubmitting: 'Мүнөздөмөлөр жөнөтүлүүдө...',
    },
    concierge: {
      welcome: 'Swiss Watch BBS VIP Консьерж-Кызматына кош келиңиз',
      subtitle: 'Мен сиздин жеке жогорку саат жана зергердик өнөр боюнча консьержиңизмин. Сааттар, бриллианттар же коопсуз жеткирүү шарттары тууралуу суроолоруңузду бериңиз.',
      placeholder: 'Консьержге суроо бериңиз...',
      btnSend: 'Жөнөтүү',
      suggestTitle: 'Көп берилүүчү суроолор:',
      suggestRolex: 'Мага платинадан жасалган Rolex сааттарын көрсөт',
      suggestDiaPrice: 'Салмагы 3 карат бриллианттын баасы канча?',
      suggestViewing: 'Бишкекте жеке көрсөтүүнү кантип уюштурса болот?',
      botDefaultResponse: 'Кайрылууңуз үчүн рахмат. Бул суроо-талап сиздин жеке BBS адисиңизге жөнөтүлдү. Биз коопсуз байланыш каналы аркылуу кенен жооп даярдайбыз.',
      botRolexResponse: 'Кубаныч менен! Биздин башкы шедеврибиз — муздак көк циферблаты бар, 950 пробадагы платинадан жасалган Rolex Cosmograph Daytona сааты (референс 126506-0001). Сиздин каалооңуз боюнча, биздин ателье безелин бельгиялык багет бриллианттары менен кооздоп бере алат. Бул саатты көрүү үчүн брондоону каалайсызбы?',
      botDiaResponse: 'Биздин сейфте салмагы 3.12 карат, F түстүү, FL тазалыгындагы (абсолюттук таза) жана GIA #1198402941 тастыктамасы бар өзгөчө "Изумруд" формасындагы бриллиант бар. Анын болжолдуу инвестициялык баасы $ 49,500 түзөт. Алмаз Антверпенде камсыздандырылган сактоодо турат жана коопсуз жеткирүүгө даяр.',
      botViewingResponse: 'Биз баалуулуктарды куралдуу коопсуздук кызматкерлеринин коштоосунда атайын унаалар менен толук коопсуз жеткирип беребиз. Көрсөтүү биздин Бишкектеги VIP залыбызда же сиз көрсөткөн коопсуз жайда өткөрүлүшү мүмкүн. Бул үчүн каалаган саатты брондоңуз же байланыш маалыматыңызды калтырыңыз.',
    },
    dashboard: {
      title: 'VIP-Кардарлардын суроо-талаптар панели',
      subtitle: 'Кирүүчү брондоолорду жана ательедеги буйрутмаларды коопсуз көзөмөлдөө тутуму',
      colClient: 'Кардар',
      colContact: 'Байланыш',
      colRequest: 'Суралган буюм',
      colDate: 'Күнү жана Убактысы',
      colStatus: 'Статус',
      colAction: 'Аракет',
      statusPending: 'Каралууда',
      statusCompleted: 'Макулдашылды',
      btnComplete: 'Көрсөтүүнү тастыктоо',
      filterAll: 'Бардык суроолор',
      filterPending: 'Жаңы',
      filterCompleted: 'Макулдашылган',
      noInquiries: 'Учурда активдүү суроо-талаптар жок.',
    },
    wishlist: {
      title: 'Сиздин VIP коллекцияңыз',
      empty: 'Тандалган сааттардын тизмеси бош. Каталогдон каалаган моделдерди кошуңуз.',
      btnBuy: 'Көрсөтүүнү брондоо',
    },
    promo: {
      badge: 'Жабык көрсөтүү',
      title: 'Эксклюзивдүү Логистика жана Көрсөтүү',
      text: 'Биздин бутик буйрутма берилген баалуулуктарды атайын куралдуу күзөттүн коштоосунда толук купуялуулук менен жеткирүүнү уюштурат. Сиз тандаган сааттарды кийип көрө аласыз же геммологиялык микроскоп менен бриллианттардын мүнөздөмөлөрүн текшере аласыз.',
      certText: 'GIA / IGI тастыкталган',
      insuranceText: "Brink's камсыздандыруусу",
      scheduleTitle: 'VIP Салондун иш графиги',
      scheduleText: 'Коопсуздукту жана купуялуулукту камсыз кылуу үчүн Женева жана Антверпен салондорунда кардарларды алдын ала жазылуу боюнча гана кабыл алабыз.',
      daysWeek: 'Дүйшөмбү — Ишемби:',
      sunday: 'Жекшемби:',
      sundaySpec: 'Атайын макулдашуу боюнча',
      consultant: 'Адистин кеңеши:',
      consultantTime: 'Түнү-күнү 24/7',
    },
    footer: {
      description: 'Борбордук Азиядагы расмий швейцариялык мануфактуралардын жана Антверпен алмаз биржаларынын өкүлү. Куралдуу күзөт алдында толук купуялуулук жана VIP жеткирүү.',
      addressLabel: 'Бутиктердин даректери:',
      addressGeneva: 'Женева: Rue du Rhône 42, 1204 Genève, Швейцария',
      addressAntwerp: 'Антверпен: Hoveniersstraat 30, 2018 Antwerpen, Бельгия',
      addressBishkek: 'Бишкек: Swiss BBS VIP-салону, Эркиндик бул. 21, Кыргызстан',
      phone: 'VIP-байланыш телефону:',
      rights: 'Бардык укуктар корголгон. Көрсөтүү алдын ала жазылуу боюнча гана жүргүзүлөт.',
      confidential: 'Купуялуулук Brink\'s коопсуздук протоколдору менен камсыз кылынат.',
    },
  },
};

// Mappings for Watch specifications translations
export const getLocalizedWatchSpecs = (specs: any, lang: Language) => {
  const t = TRANSLATIONS[lang].watches;
  const labels: Record<string, string> = {
    movement: t.specMovement,
    caseMaterial: t.specCase,
    diameter: t.specDiameter,
    dialColor: t.specDial,
    bracelet: t.specBracelet,
    waterResistance: t.specWater,
    gems: t.specGems,
  };

  // Specs value translations map
  const valueTranslations: Record<string, Record<Language, string>> = {
    // Movements
    'Автоматический хронограф, Калибр 4131 (COSC)': {
      ru: 'Автоматический хронограф, Калибр 4131 (COSC)',
      en: 'Automatic chronograph, Caliber 4131 (COSC)',
      ky: 'Автоматтык хронограф, Калибр 4131 (COSC)'
    },
    'Автоматический, Калибр 26-330 S C': {
      ru: 'Автоматический, Калибр 26-330 S C',
      en: 'Automatic, Caliber 26-330 S C',
      ky: 'Автоматтык саат, Калибр 26-330 S C'
    },
    'Ручной завод, Коаксиальный Master Chronometer Калибр 3861': {
      ru: 'Ручной завод, Коаксиальный Master Chronometer Калибр 3861',
      en: 'Manual winding, Co-Axial Master Chronometer Calibre 3861',
      ky: 'Кол менен толтурулуучу, Коаксиалдуу Master Chronometer Калибр 3861'
    },
    'Ручной завод, Калибр 9611 MC (скелетон)': {
      ru: 'Ручной завод, Калибр 9611 MC (скелетон)',
      en: 'Manual winding, Caliber 9611 MC (skeleton)',
      ky: 'Кол менен толтурулуучу, Калибр 9611 MC (скелетон)'
    },
    'Кварцевый высокоточный швейцарский калибр ETA': {
      ru: 'Кварцевый высокоточный швейцарский калибр ETA',
      en: 'High-precision Swiss quartz ETA caliber',
      ky: 'ETA кварцтык жогорку тактыктагы швейцариялык калибри'
    },
    'Швейцарский кварцевый механизм высокой точности': {
      ru: 'Швейцарский кварцевый механизм высокой точности',
      en: 'Swiss high-precision quartz movement',
      ky: 'Жогорку тактыктагы швейцариялык кварц механизми'
    },
    // Case materials
    'Платина 950 пробы': {
      ru: 'Платина 950 пробы',
      en: 'Platinum 950',
      ky: '950 пробадагы платина'
    },
    'Высокопрочная сталь 316L': {
      ru: 'Высокопрочная сталь 316L',
      en: 'High-strength steel 316L',
      ky: 'Жогорку бышыктыктагы болот 316L'
    },
    'Благородная сталь': {
      ru: 'Благородная сталь',
      en: 'Noble stainless steel',
      ky: 'Асыл болот'
    },
    'Розовое золото 18 карат (750 проба)': {
      ru: 'Розовое золото 18 карат (750 проба)',
      en: '18k Pink Gold (750 hallmark)',
      ky: '18 карат кызгылт алтын (750 проба)'
    },
    'Полированная нержавеющая сталь с PVD-напылением золота': {
      ru: 'Полированная нержавеющая сталь с PVD-напылением золота',
      en: 'Polished stainless steel with gold PVD coating',
      ky: 'Алтын PVD-жалатылган жалтыратылган дат баспас болот'
    },
    'Нержавеющая сталь и желтое золото 18 карат': {
      ru: 'Нержавеющая сталь и желтое золото 18 карат',
      en: 'Stainless steel and 18k yellow gold',
      ky: 'Дат баспас болот жана 18 караттык сары алтын'
    },
    // Dial colors
    'Ледяной голубой (Ice Blue)': {
      ru: 'Ледяной голубой (Ice Blue)',
      en: 'Ice Blue',
      ky: 'Муздак көк (Ice Blue)'
    },
    'Глубокий сине-черный градиент': {
      ru: 'Глубокий сине-черный градиент',
      en: 'Deep blue-black gradient',
      ky: 'Терең көк-кара градиент'
    },
    'Серебряный с синими счетчиками': {
      ru: 'Серебряный с синими счетчиками',
      en: 'Silver with blue subdials',
      ky: 'Көк эсептегичтери бар күмүш'
    },
    'Скелетонизированный циферблат': {
      ru: 'Скелетонизированный циферблат',
      en: 'Skeletonized dial',
      ky: 'Скелетон циферблат'
    },
    'Серебристый с узором арабески и бриллиантами': {
      ru: 'Серебристый с узором арабески и бриллиантами',
      en: 'Silver with arabesque pattern and diamonds',
      ky: 'Арабеска оюмдары жана бриллианттар менен кооздолгон күмүш циферблат'
    },
    'Белый перламутр (Mother of Pearl) с 8 бриллиантами': {
      ru: 'Белый перламутр (Mother of Pearl) с 8 бриллиантами',
      en: 'White mother of pearl with 8 diamonds',
      ky: '8 бриллиант менен ак перламутр (Mother of Pearl)'
    },
    // Bracelets
    'Oyster, платина 950 пробы': {
      ru: 'Oyster, платина 950 пробы',
      en: 'Oyster, platinum 950',
      ky: 'Oyster, 950 пробадагы платина'
    },
    'Стальной интегрированный браслет': {
      ru: 'Стальной интегрированный браслет',
      en: 'Steel integrated bracelet',
      ky: 'Болоттон жасалган интеграцияланган браслет'
    },
    'Нейлоновый ремешок синего цвета с белой строчкой': {
      ru: 'Нейлоновый ремешок синего цвета с белой строчкой',
      en: 'Blue nylon strap with white stitching',
      ky: 'Ак тигиштери бар көк нейлон боо'
    },
    'Золото 18 карат с системой QuickSwitch + кожаный ремешок аллигатора': {
      ru: 'Золото 18 карат с системой QuickSwitch + кожаный ремешок аллигатора',
      en: '18k gold with QuickSwitch system + alligator leather strap',
      ky: 'QuickSwitch системасы бар 18 карат алтын + аллигатор терисинен жасалган боо'
    },
    'Стальной браслет с золотыми вставками': {
      ru: 'Стальной браслет с золотыми вставками',
      en: 'Steel bracelet with gold inserts',
      ky: 'Алтын кошумчалары бар болот браслет'
    },
    'Сталь / 18k золото Wave браслет': {
      ru: 'Сталь / 18k золото Wave браслет',
      en: 'Steel / 18k gold Wave bracelet',
      ky: 'Болот / 18k алтын Wave браслети'
    },
    // Water resistances
    '100 метров (330 футов)': {
      ru: '100 метров (330 футов)',
      en: '100 meters (330 feet)',
      ky: '100 метр (330 фут)'
    },
    '120 метров (400 футов)': {
      ru: '120 метров (400 футов)',
      en: '120 meters (400 feet)',
      ky: '120 метр (400 фут)'
    },
    '50 метров (167 футов)': {
      ru: '50 метров (167 футов)',
      en: '50 meters (167 feet)',
      ky: '50 метр (167 фут)'
    },
    // Optional gems
    'Опционально: безель, инкрустированный бельгийскими багетными бриллиантами': {
      ru: 'Опционально: безель, инкрустированный бельгийскими багетными бриллиантами',
      en: 'Optional: bezel set with Belgian baguette diamonds',
      ky: 'Кошумча: бельгиялык багет бриллианттары менен кооздолгон безель'
    },
  };

  const formatted: Record<string, { label: string; value: string }> = {};

  Object.entries(specs).forEach(([key, value]) => {
    if (typeof value === 'string') {
      const transLabel = labels[key] || key;
      const valStr = value as string;
      const transVal = valueTranslations[valStr]?.[lang] || valStr;
      formatted[key] = { label: transLabel, value: transVal };
    }
  });

  return formatted;
};

// Localized Watch or Diamond Description
export const getLocalizedDescription = (itemId: string, defaultDesc: string, lang: Language): string => {
  const itemTranslations: Record<string, Record<Language, string>> = {
    'rolex-daytona': {
      ru: 'Легендарный хронограф из платины 950-й пробы с циферблатом ледяного голубого цвета (Ice Blue) и каштаново-коричневым керамическим безелем Cerachrom. Оснащен калибром 4131 собственной разработки Rolex.',
      en: 'The legendary chronograph in 950 platinum with an ice blue dial and chestnut brown Cerachrom ceramic bezel. Powered by the caliber 4131 developed in-house by Rolex.',
      ky: 'Ролекстин өзү иштеп чыккан 4131 калибри менен жабдылган, муздак көк түстөгү (Ice Blue) циферблаты жана каштан-күрөң Cerachrom керамикалык безели бар 950-пробадагы платинадан жасалган легендарлуу хронограф.'
    },
    'patek-nautilus': {
      ru: 'Икона спортивной элегантности высокого часового искусства. Нержавеющая сталь с сине-черным градиентным циферблатом. Обладает фирменным восьмиугольным безелем со скругленными углами и горизонтальным рельефным тиснением.',
      en: 'An icon of high horology sports elegance. Stainless steel with a blue-black gradient dial. Features the signature rounded octagonal bezel and horizontal embossed dial pattern.',
      ky: 'Жогорку саат өнөрүнүн спорттук элиганттуулугунун иконасы. Көк-кара градиенттүү циферблаты бар дат баспас болот. Ал тегеректелген бурчтары жана горизонталдуу рельефтүү оюмдары бар фирмалык сегиз бурчтуу безелге ээ.'
    },
    'omega-speedmaster': {
      ru: 'Специальная серия легендарных часов Speedmaster в честь 50-летия получения брендом награды NASA "Silver Snoopy Award". На задней крышке изображен анимационный Снупи в космическом корабле, совершающий орбитальный полет при запуске хронографа.',
      en: 'Special edition of the legendary Speedmaster celebrating the 50th anniversary of the NASA "Silver Snoopy Award". The caseback features an animated Snoopy in a spacecraft, taking an orbital flight when the chronograph is activated.',
      ky: 'НАСАнын "Silver Snoopy Award" сыйлыгын алгандыгынын 50 жылдыгына карата легендарлуу Speedmaster сааттарынын атайын сериясы. Арткы капкагында хронограф ишке киргизилгенде орбиталык учуу жасаган космос кемесиндеги анимациялык Снупи тартылган.'
    },
    'cartier-santos': {
      ru: 'Скелетонизированная модель Santos в корпусе из розового золота 18 карат. Мосты механизма выполнены в форме римских цифр, заменяя собой традиционный циферблат. Сочетает авангардный дизайн с классическим наследием.',
      en: 'Skeletonized Santos model in 18k pink gold. The movement bridges are shaped as Roman numerals, acting as the dial itself. Blends avant-garde design with classic heritage.',
      ky: '18 караттык кызгылт алтын корпустагы Santos скелетон сааты. Механизм көпүрөлөрү рим цифралары түрүндө жасалып, циферблаттын ролун аткарат. Авангарддык дизайнды классикалык мурас менен айкалыштырат.'
    },
    'balmain-ii': {
      ru: 'Изящные женские часы от знаменитого парижского бренда в швейцарском исполнении. Циферблат украшен традиционным арабесковым узором и инкрустирован чистейшими бельгийскими бриллиантами Wesselton в качестве часовых меток.',
      en: 'Elegant ladies\' watch from the famous Parisian fashion house, Swiss made. The dial features a traditional arabesque motif and is set with flawless Belgian Wesselton diamonds as hour markers.',
      ky: 'Париждеги белгилүү брендден швейцариялык дизайн менен жасалган назик аялдардын сааты. Циферблат салттуу арабеска оюму менен кооздолуп, убакыт белгилери катары таза бельгиялык Wesselton бриллианттары менен капталган.'
    },
    'ebel-wave': {
      ru: 'Элегантные женские часы с культовым волнистым браслетом Wave. Роскошный перламутровый циферблат украшен 8 сверкающими бриллиантами. Безель из желтого золота закреплен винтами, подчеркивая классический стиль Ebel.',
      en: 'Elegant ladies\' watch with the iconic wavy Wave bracelet. The luxurious mother-of-pearl dial is adorned with 8 sparkling diamonds. The 18k yellow gold bezel is secured with screws, highlighting Ebel\'s classic style.',
      ky: 'Культтуу толкун сыяктуу Wave браслети бар жарашыктуу аялдардын сааты. Кереметтүү перламутр циферблаты 8 жалтыраган бриллиант менен кооздолгон. Сары алтындан жасалган безель бурамалар менен бекитилип, Ebelдин классикалык стилин баса белгилейт.'
    },
    'patek-aquanaut': {
      ru: 'Спортивный шик в сочетании с высокой функциональностью. Модель Aquanaut с функцией индикации времени второго часового пояса (Dual Time). Корпус из нержавеющей стали дополнен ультрапрочным черным ремешком "Tropical" из композитного материала.',
      en: 'Sporty chic combined with high functionality. The Aquanaut model with a dual time zone function (Travel Time). The stainless steel case is paired with an ultra-durable black "Tropical" composite strap.',
      ky: 'Жогорку функционалдуулук менен спорттук шиктин айкалышы. Экинчи убакыт алкагын көрсөтүү функциясы бар Aquanaut модели. Дат баспас болоттон жасалган корпус композиттик материалдан жасалган өтө бышык кара "Tropical" боосу менен толукталган.'
    },
    'dia-round-150': {
      ru: 'Идеальный круглый бриллиант бельгийской огранки Triple Excellent (Огранка, Полировка, Симметрия). Безупречный высший цвет D и потрясающая чистота VVS1.',
      en: 'Perfect round Belgian cut diamond of Triple Excellent quality (Cut, Polish, Symmetry). Flawless top color D and stunning clarity VVS1.',
      ky: 'Triple Excellent (Кесүү, Жылтыратуу, Симметрия) деңгээлиндеги бельгиялык кесилиштеги идеалдуу тегерек бриллиант. Кынтыксыз жогорку D түсү жана укмуштуудай VVS1 тазалыгы.'
    },
    'dia-princess-205': {
      ru: 'Бриллиант формы "Принцесса" с исключительной дисперсией света и ярким блеском. Прямо из Антверпена. Сопровождается строгим международным сертификатом IGI.',
      en: 'Princess cut diamond with exceptional fire and brilliance. Sourced directly from Antwerp. Accompanied by a strict international IGI certificate.',
      ky: 'Жарыкты чагылдыруусу өзгөчө жана жаркыраган "Принцесса" формасындагы бриллиант. Түз эле Антверпенден келген. Катуу эл аралык IGI сертификаты менен коштолот.'
    },
    'dia-emerald-310': {
      ru: 'Абсолютно чистый изумрудный бриллиант (Flawless) весом более 3 карат. Ступенчатая огранка подчеркивает глубину камня и его совершенную ледяную чистоту цвета F.',
      en: 'Flawless emerald cut diamond weighing over 3 carats. The step cut emphasizes the stone\'s depth and its perfect icy clarity of F color.',
      ky: 'Салмагы 3 караттан ашкан толук таза изумруд бриллианты (Flawless). Баскычтуу кесүү таштын тереңдигин жана анын F түстөгү сонун муздак тазалыгын баса белгилейт.'
    },
    'dia-oval-250': {
      ru: 'Очаровательный овальный бриллиант цвета D. Такая огранка визуально удлиняет палец при посадке на кольцо и создает эффектную игру света на гранях.',
      en: 'Charming oval cut diamond of D color. This cut visually elongates the finger when set on a ring and creates a spectacular play of light on the facets.',
      ky: 'Жагымдуу сопак (овал) формасындагы D түстүү бриллиант. Мындай кесүү шакекке салынганда бармакты визуалдык түрдө узартып, кырларында өзгөчө жарык оюнун жаратат.'
    },
    'dia-cushion-180': {
      ru: 'Бриллиант огранки "Кушон" (подушка) с мягкими закругленными углами. Антверпенский блеск, сочетающий винтажный характер с современным совершенством Triple Excellent.',
      en: 'Cushion cut diamond with soft rounded corners. Antwerp brilliance combining vintage character with modern Triple Excellent perfection.',
      ky: 'Жумшак тегеректелген бурчтары бар "Кушон" (жаздыкча) кесиминдеги бриллиант. Винтаждык мүнөздү заманбап Triple Excellent кемчиликсиздиги менен айкалыштырган Антверпен жаркыроосу.'
    },
    'dia-pear-280': {
      ru: 'Роскошный бриллиант огранки "Груша" (Pear Cut) исключительной чистоты Internally Flawless (внутренне безупречный). Каплевидная форма сочетает округлый блеск с изящным заостренным краем, создавая неповторимую игру света.',
      en: 'A luxurious Pear cut diamond of exceptional Internally Flawless clarity. The teardrop shape blends round brilliance with an elegant tapered point, creating a unique and breathtaking play of light.',
      ky: 'Өзгөчө Internally Flawless (ички кемчиликсиз) тазалыктагы "Алмурут" (Pear Cut) кесилишиндеги кымбат баалуу бриллиант. Тамчы формасы тегерек жалтыракты жарашыктуу учтуу кыры менен айкалыштырып, өзгөчө жарык оюнун жаратат.'
    }
  };

  return itemTranslations[itemId]?.[lang] || defaultDesc;
};

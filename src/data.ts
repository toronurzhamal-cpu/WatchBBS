import { Watch, Diamond, Currency } from './types';

export const WATCHES: Watch[] = [
  {
    id: 'rolex-daytona',
    brand: 'Rolex',
    model: 'Cosmograph Daytona',
    reference: '126506-0001',
    price: 78200, // CHF
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80',
    description: 'Легендарный хронограф из платины 950-й пробы с циферблатом ледяного голубого цвета (Ice Blue) и каштаново-коричневым керамическим безелем Cerachrom. Оснащен калибром 4131 собственной разработки Rolex.',
    specs: {
      movement: 'Автоматический хронограф, Калибр 4131 (COSC)',
      caseMaterial: 'Платина 950 пробы',
      diameter: '40 мм',
      dialColor: 'Ледяной голубой (Ice Blue)',
      bracelet: 'Oyster, платина 950 пробы',
      waterResistance: '100 метров (330 футов)'
    },
    featured: true,
    gems: 'Опционально: безель, инкрустированный бельгийскими багетными бриллиантами'
  },
  {
    id: 'patek-nautilus',
    brand: 'Patek Philippe',
    model: 'Nautilus',
    reference: '5711/1A-010',
    price: 110000, // CHF
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80',
    description: 'Икона спортивной элегантности высокого часового искусства. Нержавеющая сталь с сине-черным градиентным циферблатом. Обладает фирменным восьмиугольным безелем со скругленными углами и горизонтальным рельефным тиснением.',
    specs: {
      movement: 'Автоматический, Калибр 26-330 S C',
      caseMaterial: 'Высокопрочная сталь 316L',
      diameter: '40 мм',
      dialColor: 'Глубокий сине-черный градиент',
      bracelet: 'Стальной интегрированный браслет',
      waterResistance: '120 метров (400 футов)'
    },
    featured: true
  },
  {
    id: 'omega-speedmaster',
    brand: 'Omega',
    model: 'Speedmaster "Silver Snoopy Award"',
    reference: '310.32.42.50.02.001',
    price: 14800, // CHF
    image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80',
    description: 'Специальная серия легендарных часов Speedmaster в честь 50-летия получения брендом награды NASA "Silver Snoopy Award". На задней крышке изображен анимационный Снупи в космическом корабле, совершающий орбитальный полет при запуске хронографа.',
    specs: {
      movement: 'Ручной завод, Коаксиальный Master Chronometer Калибр 3861',
      caseMaterial: 'Благородная сталь',
      diameter: '42 мм',
      dialColor: 'Серебряный с синими счетчиками',
      bracelet: 'Нейлоновый ремешок синего цвета с белой строчкой',
      waterResistance: '50 метров (167 футов)'
    },
    featured: true
  },
  {
    id: 'cartier-santos',
    brand: 'Cartier',
    model: 'Santos de Cartier Skeleton',
    reference: 'WHSA0015',
    price: 32500, // CHF
    image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80',
    description: 'Скелетонизированная модель Santos в корпусе из розового золота 18 карат. Мосты механизма выполнены в форме римских цифр, заменяя собой традиционный циферблат. Сочетает авангардный дизайн с классическим наследием.',
    specs: {
      movement: 'Ручной завод, Калибр 9611 MC (скелетон)',
      caseMaterial: 'Розовое золото 18 карат (750 проба)',
      diameter: '39.8 мм',
      dialColor: 'Скелетонизированный циферблат',
      bracelet: 'Золото 18 карат с системой QuickSwitch + кожаный ремешок аллигатора',
      waterResistance: '100 метров (330 футов)'
    },
    featured: false
  },
  {
    id: 'balmain-ii',
    brand: 'Balmain',
    model: 'Balmain de Balmain II Diamonds',
    reference: 'B4911.33.62',
    price: 1650, // CHF
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80',
    description: 'Изящные женские часы от знаменитого парижского бренда в швейцарском исполнении. Циферблат украшен традиционным арабесковым узором и инкрустирован чистейшими бельгийскими бриллиантами Wesselton в качестве часовых меток.',
    specs: {
      movement: 'Кварцевый высокоточный швейцарский калибр ETA',
      caseMaterial: 'Полированная нержавеющая сталь с PVD-напылением золота',
      diameter: '31 мм',
      dialColor: 'Серебристый с узором арабески и бриллиантами',
      bracelet: 'Стальной браслет с золотыми вставками',
      waterResistance: '50 метров (167 футов)'
    },
    featured: false
  },
  {
    id: 'ebel-wave',
    brand: 'Ebel',
    model: 'Wave Lady Mother of Pearl',
    reference: '1216198',
    price: 2450, // CHF
    image: 'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=800&q=80',
    description: 'Элегантные женские часы с культовым волнистым браслетом Wave. Роскошный перламутровый циферблат украшен 8 сверкающими бриллиантами. Безель из желтого золота закреплен винтами, подчеркивая классический стиль Ebel.',
    specs: {
      movement: 'Швейцарский кварцевый механизм высокой точности',
      caseMaterial: 'Нержавеющая сталь и желтое золото 18 карат',
      diameter: '30 мм',
      dialColor: 'Белый перламутр (Mother of Pearl) с 8 бриллиантами',
      bracelet: 'Сталь / 18k золото Wave браслет',
      waterResistance: '50 метров (167 футов)'
    },
    featured: false
  },
  {
    id: 'patek-aquanaut',
    brand: 'Patek Philippe',
    model: 'Aquanaut Travel Time',
    reference: '5164A-001',
    price: 52000,
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80',
    description: 'Спортивный шик в сочетании с высокой функциональностью. Модель Aquanaut с функцией индикации времени второго часового пояса (Dual Time). Корпус из нержавеющей стали дополнен ультрапрочным черным ремешком "Tropical" из композитного материала.',
    specs: {
      movement: 'Автоматический, Калибр 324 S C FUS',
      caseMaterial: 'Высокопрочная сталь 316L',
      diameter: '40.8 мм',
      dialColor: 'Черный тисненый циферблат',
      bracelet: 'Черный ремешок Tropical из композита',
      waterResistance: '120 метров (400 футов)'
    },
    featured: true
  }
];

export const DIAMONDS: Diamond[] = [
  {
    id: 'dia-round-150',
    shape: 'Round',
    carat: 1.52,
    color: 'D',
    clarity: 'VVS1',
    cut: 'Excellent',
    polish: 'Excellent',
    symmetry: 'Excellent',
    fluorescence: 'None',
    certificate: 'GIA',
    certNumber: '6482910482',
    price: 18500, // USD
    image: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80',
    isBelgian: true,
    description: 'Идеальный круглый бриллиант бельгийской огранки Triple Excellent (Огранка, Полировка, Симметрия). Безупречный высший цвет D и потрясающая чистота VVS1.'
  },
  {
    id: 'dia-princess-205',
    shape: 'Princess',
    carat: 2.05,
    color: 'E',
    clarity: 'VVS2',
    cut: 'Excellent',
    polish: 'Excellent',
    symmetry: 'Excellent',
    fluorescence: 'None',
    certificate: 'IGI',
    certNumber: '5928104812',
    price: 22400, // USD
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    isBelgian: true,
    description: 'Бриллиант формы "Принцесса" с исключительной дисперсией света и ярким блеском. Прямо из Антверпена. Сопровождается строгим международным сертификатом IGI.'
  },
  {
    id: 'dia-emerald-310',
    shape: 'Emerald',
    carat: 3.12,
    color: 'F',
    clarity: 'FL',
    cut: 'Excellent',
    polish: 'Excellent',
    symmetry: 'Excellent',
    fluorescence: 'None',
    certificate: 'GIA',
    certNumber: '1198402941',
    price: 49500, // USD
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
    isBelgian: true,
    description: 'Абсолютно чистый изумрудный бриллиант (Flawless) весом более 3 карат. Ступенчатая огранка подчеркивает глубину камня и его совершенную ледяную чистоту цвета F.'
  },
  {
    id: 'dia-oval-250',
    shape: 'Oval',
    carat: 2.50,
    color: 'D',
    clarity: 'VVS2',
    cut: 'Excellent',
    polish: 'Excellent',
    symmetry: 'Excellent',
    fluorescence: 'None',
    certificate: 'GIA',
    certNumber: '7342901849',
    price: 38200, // USD
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    isBelgian: true,
    description: 'Очаровательный овальный бриллиант цвета D. Такая огранка визуально удлиняет палец при посадке на кольцо и создает эффектную игру света на гранях.'
  },
  {
    id: 'dia-cushion-180',
    shape: 'Cushion',
    carat: 1.80,
    color: 'F',
    clarity: 'VVS1',
    cut: 'Excellent',
    polish: 'Excellent',
    symmetry: 'Excellent',
    fluorescence: 'None',
    certificate: 'IGI',
    certNumber: '5012849103',
    price: 19800, // USD
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
    isBelgian: true,
    description: 'Бриллиант огранки "Кушон" (подушка) с мягкими закругленными углами. Антверпенский блеск, сочетающий винтажный характер с современным совершенством Triple Excellent.'
  },
  {
    id: 'dia-pear-280',
    shape: 'Pear',
    carat: 2.85,
    color: 'E',
    clarity: 'IF',
    cut: 'Excellent',
    polish: 'Excellent',
    symmetry: 'Excellent',
    fluorescence: 'None',
    certificate: 'GIA',
    certNumber: '8391048201',
    price: 34500, // USD
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80',
    isBelgian: true,
    description: 'Роскошный бриллиант огранки "Груша" (Pear Cut) исключительной чистоты Internally Flawless (внутренне безупречный). Каплевидная форма сочетает округлый блеск с изящным заостренным краем, создавая неповторимую игру света.'
  }
];

export const CURRENCIES: Currency[] = [
  { code: 'CHF', symbol: '₣', rateToCHF: 1.0, rateToUSD: 0.88 },
  { code: 'USD', symbol: '$', rateToCHF: 1.14, rateToUSD: 1.0 },
  { code: 'EUR', symbol: '€', rateToCHF: 1.06, rateToUSD: 0.93 },
  { code: 'RUB', symbol: '₽', rateToCHF: 102.5, rateToUSD: 90.0 }
];

export const formatPrice = (valueInCHFOrUSD: number, fromCurrency: 'CHF' | 'USD', targetCode: 'CHF' | 'USD' | 'EUR' | 'RUB'): string => {
  const targetCurrency = CURRENCIES.find(c => c.code === targetCode) || CURRENCIES[0];
  let chfValue = 0;
  
  if (fromCurrency === 'CHF') {
    chfValue = valueInCHFOrUSD;
  } else {
    // USD to CHF
    chfValue = valueInCHFOrUSD / CURRENCIES.find(c => c.code === 'USD')!.rateToCHF;
  }

  const result = targetCode === 'CHF'
    ? chfValue
    : targetCode === 'USD'
      ? (fromCurrency === 'USD' ? valueInCHFOrUSD : chfValue * 1.14)
      : chfValue * (targetCode === 'EUR' ? 1.06 : 102.5);

  return `${targetCurrency.symbol} ${Math.round(result).toLocaleString('ru-RU')}`;
};

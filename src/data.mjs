// Single source of truth for the site and the Telegram bot.

export const company = {
  name: 'ВертЛаб',
  phone: '+79068977924',
  phoneText: '+7 906 897-79-24',
  telegram: 'https://t.me/+79068977924',
  bot: 'https://t.me/vertlab_bot',
  city: 'Ижевск',
  street: 'ул. Буммашевская, 3а',
  address: 'Ижевск, ул. Буммашевская, 3а',
  lat: 56.882068,
  lon: 53.226512,
  map2gis: 'https://2gis.ru/izhevsk/firm/70000001037240729',
  yandex: 'https://yandex.ru/maps/org/vertlab/127759247037/',
  mapYandex: 'https://yandex.ru/maps/?rtext=~56.882068%2C53.226512&rtt=auto',
  // Monday = 1 ... Sunday = 7; Izhevsk time is UTC+4
  hours: { 1: [9, 19], 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19] },
  // Public holidays (MM-DD) are days off; openDates are exceptions when the service works on a holiday
  holidays: ['01-01', '01-02', '01-03', '01-04', '01-05', '01-06', '01-07', '01-08', '02-23', '03-08', '05-01', '05-09', '06-12', '11-04'],
  openDates: ['2027-01-05'],
  hoursText: 'Пн–Пт 9:00–19:00',
  tzOffset: 4,
  rating: { value: '4,9', count: 20, source: '2ГИС' },
  brands: ['BMW', 'Lixiang', 'Zeekr', 'Mercedes-Benz'],
};

// Prices: list from WERTlab, December 2026. [name, price] is shown as "от N ₽"; [name, price, true] is an exact price.
export const groups = [
  { id: 'maintenance', name: 'Техническое обслуживание', short: 'ТО', intro: 'Плановое ТО с учётом модели и пробега. Цены без расходных материалов.', when: 'Подошёл срок ТО, купили автомобиль с пробегом или собираетесь в дальнюю поездку.',
    items: [['Замена моторного масла и фильтра', 3000], ['Замена воздушного фильтра', 1500], ['Замена салонного фильтра', 1800], ['Замена топливного фильтра', 2400], ['Замена свечей зажигания', 3600], ['Замена антифриза', 6000], ['Замена тормозной жидкости', 4200], ['Замена приводного ремня', 6000]] },
  { id: 'diagnostics', name: 'Диагностика и электрика', short: 'Диагностика', intro: 'Ищем причину неисправности, а не меняем всё подряд.', when: 'Горит ошибка, не работает оборудование или нужна проверка перед покупкой.',
    items: [['Компьютерная диагностика', 1800], ['Поиск неисправности электрики', 3600], ['Проверка и зарядка АКБ', 1800], ['Замена АКБ и регистрация замены', 3600], ['Комплексная диагностика перед покупкой', 9000, true]] },
  { id: 'engine', name: 'Двигатель', short: 'Двигатель', intro: 'Объём ремонта определяем по результатам диагностики.', when: 'Двигатель работает неровно, расходует масло, перегревается или теряет мощность.',
    items: [['Диагностика двигателя', 1800], ['Замена цепи ГРМ', 60000], ['Замена ремня ГРМ', 12000], ['Замена термостата', 9000], ['Устранение течи масла', 6000], ['Капитальный ремонт двигателя', 150000]] },
  { id: 'transmission', name: 'АКПП, МКПП и редукторы', short: 'АКПП', intro: 'Диагностика, замена масла и ремонт. Цены без расходных материалов.', when: 'Рывки, задержки переключения, пробуксовка, гул или вибрации.',
    items: [['Диагностика АКПП', 1800], ['Замена масла в АКПП', 7200], ['Ремонт АКПП', 50000], ['Ремонт МКПП', 50000], ['Замена масла в раздаточной коробке', 4800, true], ['Замена масла в переднем редукторе', 5400, true], ['Замена масла в заднем редукторе', 5400, true]] },
  { id: 'suspension', name: 'Подвеска и рулевое', short: 'Подвеска', intro: 'Проверка ходовой и замена изношенных деталей.', when: 'Стуки, люфт руля, вибрация, автомобиль хуже держит дорогу.',
    items: [['Диагностика ходовой части', 1800], ['Замена рычагов подвески (в паре)', 7200], ['Замена сайлентблоков', 9000], ['Замена шаровых опор', 9000], ['Замена рулевых тяг (в паре)', 7200], ['Замена амортизационных стоек (перед или зад)', 15000], ['Замена ступичных подшипников', 9000]] },
  { id: 'brakes', name: 'Тормозная система', short: 'Тормоза', intro: 'Колодки, диски и суппорты.', when: 'Скрип или биение, увеличился ход педали, загорелся индикатор износа.',
    items: [['Замена тормозных колодок', 5400], ['Замена тормозных колодок и дисков', 6600], ['Обслуживание суппорта', 3600]] },
  { id: 'tires', name: 'Шиномонтаж', short: 'Шиномонтаж', intro: 'Цена зависит от диаметра диска и типа шины.', when: 'Сезонная смена шин или вибрация на скорости.',
    items: [['Балансировка колёс', 4200], ['Комплексный шиномонтаж R19–R21', 7200], ['Комплексный шиномонтаж R22–R23', 8400], ['Замена датчиков давления шин', 4200]] },
  { id: 'alignment', name: 'Развал-схождение', short: 'Развал-схождение', intro: 'Проверка и регулировка углов установки колёс.', when: 'Автомобиль уводит, руль стоит криво, шины изнашиваются неравномерно.',
    items: [['Проверка углов установки колёс', 3600], ['Развал-схождение', 6000]] },
];

export const money = n => new Intl.NumberFormat('ru-RU').format(n).replace(/\s/g, ' ') + ' ₽';
export const priceText = (n, exact) => (n ? (exact ? '' : 'от ') + money(n) : 'по запросу');
export const minPrice = g => Math.min(...g.items.map(i => i[1]));
export const findWork = name => { for (const g of groups) for (const i of g.items) if (i[0] === name) return { group: g, name: i[0], price: i[1] }; return null; };

// Working-day helpers in Izhevsk time
export function localNow(d = new Date()) { return new Date(d.getTime() + company.tzOffset * 3600e3); } // use getUTC* on the result
export function isoDow(d) { return ((d.getUTCDay() + 6) % 7) + 1; }
// Opening hours for a date from localNow(), undefined on days off
export function hoursOn(d) { const iso = d.toISOString().slice(0, 10); return company.holidays.includes(iso.slice(5)) && !company.openDates.includes(iso) ? undefined : company.hours[isoDow(d)]; }
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
export function openState(d = new Date()) {
  const n = localNow(d), h = n.getUTCHours() + n.getUTCMinutes() / 60, today = hoursOn(n);
  if (today && h >= today[0] && h < today[1]) return { open: true, text: `Открыто до ${today[1]}:00` };
  for (let i = 0; i < 15; i++) {
    const x = new Date(n.getTime() + i * 864e5), w = hoursOn(x);
    if (!w || (i === 0 && h >= w[0])) continue;
    const day = i === 0 ? 'сегодня' : i === 1 ? 'завтра' : i > 3 ? `${x.getUTCDate()} ${MONTHS[x.getUTCMonth()]}` : ['в понедельник', 'во вторник', 'в среду', 'в четверг', 'в пятницу', 'в субботу', 'в воскресенье'][isoDow(x) - 1];
    return { open: false, text: `Откроемся ${day} в ${w[0]}:00` };
  }
  return { open: false, text: company.hoursText };
}
// Next N working days as {iso:'2026-11-17', label:'Пн, 17 ноября', short:'Пн 17.11'}
export function workingDays(n = 6, d = new Date()) {
  const out = [], now = localNow(d), M = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], W = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const lateToday = now.getUTCHours() >= 17;
  for (let i = lateToday ? 1 : 0; out.length < n && i < 30; i++) {
    const x = new Date(now.getTime() + i * 864e5), dow = isoDow(x);
    if (!hoursOn(x)) continue;
    const dd = x.getUTCDate(), mm = x.getUTCMonth();
    out.push({ iso: x.toISOString().slice(0, 10), label: `${i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : W[dow - 1]}, ${dd} ${M[mm]}`, short: `${W[dow - 1]} ${String(dd).padStart(2, '0')}.${String(mm + 1).padStart(2, '0')}` });
  }
  return out;
}
export const timeSlots = [['morning', '9:00–12:00'], ['day', '12:00–15:00'], ['evening', '15:00–19:00']];

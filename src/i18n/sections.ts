import type { Locale } from './ui';

/**
 * Copy of the new-design home blocks (components/proto: DeltaSections + blocks/SelfWashScrub, Tariffs, Benefits,
 * Reviews, ContactsMap, GtaMap). UA is the source; RU and EL are working translations — review with a native
 * speaker before launch. Strings with <small> are display headings rendered with set:html.
 * `draft` strings are notes for the client (shown small and italic) and disappear once the facts arrive.
 */
type Pack = [name: string, time: string, included: string[]];

export interface SectionsCopy {
  selfWash: {
    progs: [name: string, caption: string][];   // foam · water · wax · osmosis
    time: string; bill: string; dock: string;
    note: string; draft: string;
    welcome: string;
    end: [string, string];
    cta: string;
  };
  garage: { title: string; lead: string; portfolio: string };
  tariffs: {
    title: string;
    sets: Record<'wash' | 'studio' | 'lounge' | 'self', { name: string; packs: Pack[] }>;
    hot: string; price: string; afterInspection: string; pick: string;
    hint: string; call: string; draft: string;
    close: string; ticket: string; formTitle: string; formLead: string; name: string; phone: string;
    send: string; or: string; thanks: string; thanksText: string; done: string;
    country: string; namePh: string; comment: string; commentPh: string; consent: string;
    errName: string; errPhone: string; errConsent: string; writeUs: string; msgHello: string;
  };
  benefits: { t1: string; t2: string; lead: string; cta: string; items: [string, string, string][] };
  reviews: {
    label: string; count: string; write: string; prevAria: string; nextAria: string;
    guides: string[]; when: string[];     // per review, in the order of Reviews.astro
    owner: string; helpful: string; share: string; dot: string; draft: string;
  };
  contacts: {
    eyebrow: string; title: string;
    address: string; addressValue: string; addressDraft: string;
    phone: string; hours: string; daily: string; hoursDraft: string;
    call: string; route: string; formPlaceholder: string; formAria: string; send: string; sent: string;
  };
  map: {
    from: string; pois: [string, string, string, string];
    aria: string; legend: string; fromLabel: string; me: string; route: string;
    zoomIn: string; zoomOut: string; fit: string;
    // client-side strings (GtaMap script)
    h: string; min: string; km: string; noGeo: string; notCyprus: string; here: string; update: string; denied: string; failed: string;
  };
  place: { eyebrow: string; title: string };
  /** phone bottom bar (BottomNav): the key home sections + booking + WhatsApp */
  bnav: { aria: string; services: string; pricing: string; book: string; contacts: string; whatsapp: string };
  /** calls to action added to every block (client, 2026-12-14) + the desktop contact button (ContactFab) */
  cta: {
    book: string; inspect: string; same: string; price: string; note: string;
    fab: string; fabTitle: string; request: string; call: string; close: string;
  };
  footer: {
    tagline: string;   // HTML (<br />)
    cols: [title: string, links: [label: string, href: string][]][];
    phone: string; hours: string; daily: string; address: string; addressValue: string;
  };
}

const uk: SectionsCopy = {
  selfWash: {
    progs: [
      ['Піна', 'Активна піна розм’якшує бруд без контакту'],
      ['Вода', 'Високий тиск змиває все разом із піною'],
      ['Віск', 'Блиск і тонка захисна плівка'],
      ['Осмос', 'Чиста вода — висихає без розводів'],
    ],
    time: 'Час на посту', bill: 'До сплати', dock: 'Програми самомийки',
    note: 'хвилини рахуються лише поки працює програма', draft: 'тариф уточнюється',
    welcome: 'Ласкаво просимо до VIK Cars',
    end: ['5 хвилин <small>і ви</small>', 'на дорозі'],
    cta: 'Як це працює',
  },
  garage: {
    title: 'Гараж <small>від</small> VIK',
    lead: 'Суперкари, класика й щоденні авто — з однаковим рівнем уваги. Показуємо роботи до і після, з деталями кожного проєкту: плівка, кераміка, тонування, тюнінг.',
    portfolio: 'Портфоліо',
  },
  tariffs: {
    title: 'Витягніть <small>свій</small> квиток',
    sets: {
      wash: { name: 'Ручна мийка', packs: [
        ['Express', '≈ 40 хв', ['Двофазна мийка кузова', 'Диски й арки', 'Сушіння мікрофіброю']],
        ['Premium', '≈ 90 хв', ['Все з Express', 'Салон: пилосос і пластик', 'Скло всередині й зовні', 'Швидкий віск']],
        ['Signature', '≈ 3 год', ['Все з Premium', 'Глибока чистка салону', 'Очищення бітуму й металу', 'Захисний сілант']],
      ] },
      studio: { name: 'Детейлінг', packs: [
        ['Кераміка', 'від 1 дня', ['Підготовка й полірування', 'Кераміка 1 шар', 'Гарантія 1 рік']],
        ['PPF Front', 'від 2 днів', ['Капот, бампер, фари, дзеркала', 'Плівка з самовідновленням', 'Гарантія 5 років']],
        ['PPF Full', 'від 4 днів', ['Повне оклеювання кузова', 'Матова або глянцева', 'Гарантія 10 років']],
      ] },
      lounge: { name: 'Лаунж', packs: [
        ['Гість', 'під час обслуговування', ['Кава, чай і вода', 'Wi-Fi і зарядки', 'Фото процесу в месенджер']],
        ['Робочий візит', 'до 3 год', ['Тиха робоча зона', 'Переговорна на 4 місця', 'Кава без обмежень']],
        ['Презентація', 'за домовленістю', ['Авто в шоурумі', 'Світло й фотозона', 'Приватний вечір']],
      ] },
      self: { name: 'Самомийка', packs: [
        ['Старт', '5 хв', ['Піна + вода', 'Оплата карткою на посту']],
        ['Повний цикл', '10 хв', ['Піна, вода, віск, осмос', 'Висихає без розводів']],
        ['Абонемент', '10 візитів', ['Знижка на хвилини', 'Пріоритет у вихідні']],
      ] },
    },
    hot: 'Найчастіше', price: 'Ціна', afterInspection: 'після огляду', pick: 'Обрати',
    hint: 'Натисніть на квиток, щоб витягнути його', call: 'або подзвоніть', draft: 'ціни підставимо, коли клієнт надішле',
    close: 'Закрити', ticket: 'Ваш квиток', formTitle: 'Запис на огляд',
    formLead: 'Залиште номер — передзвонимо за 15 хвилин і підберемо зручний час.',
    name: 'Ім’я', phone: 'Телефон', send: 'Записатися', or: 'або',
    thanks: 'Дякуємо!', thanksText: 'Передзвонимо найближчим часом, щоб підтвердити час.', done: 'Готово',
    country: 'Країна номера', namePh: 'Як до вас звертатися', comment: 'Коментар', commentPh: 'Марка й модель авто, побажання — за бажанням', consent: 'Погоджуюсь з політикою конфіденційності та обробкою моїх даних', errName: 'Вкажіть, будь ласка, імʼя', errPhone: 'Введіть номер повністю', errConsent: 'Поставте галочку, щоб надіслати заявку',
    writeUs: 'або напишіть у месенджер', msgHello: 'Добрий день! Хочу записатися',
  },
  benefits: {
    t1: 'Що ви', t2: 'отримаєте',
    lead: 'Стандарт VIK — однаковий для кожного авто, незалежно від послуги й чека.',
    cta: 'Залишити заявку',
    items: [
      ['Фотоогляд при прийомі', 'Фіксуємо стан авто до роботи — фото надсилаємо вам у месенджер.', 'cam'],
      ['Лаунж замість табуретки', 'Кава, Wi-Fi і тиша на другому поверсі, поки працюємо з авто.', 'cup'],
      ['Відповідальний майстер', 'Одна людина веде ваше авто від прийому до видачі й підписує чек-лист.', 'user'],
      ['Без черги', 'Шість постів і запис на час — приїжджаєте у своє вікно.', 'clock'],
      ['Чесна ціна після огляду', 'Називаємо вартість до старту робіт і не змінюємо її по ходу.', 'tag'],
      ['Гарантія на захист', 'PPF і кераміка — з гарантійним талоном і графіком догляду.', 'shield'],
    ],
  },
  reviews: {
    label: 'Відгуки Google', count: '6 відгуків', write: 'Написати відгук',
    prevAria: 'Попередні відгуки', nextAria: 'Наступні відгуки',
    guides: ['Місцевий експерт · 34 відгуки', '12 відгуків', 'Місцевий експерт · 58 відгуків', '7 відгуків', 'Місцевий експерт · 21 відгук', '19 відгуків'],
    when: ['2 тижні тому', 'місяць тому', 'місяць тому', '2 місяці тому', '2 місяці тому', '3 місяці тому'],
    owner: 'Відповідь власника', helpful: 'Корисно', share: 'Поділитися', dot: 'Відгук',
    draft: 'Приклад вигляду — перед запуском підтягнемо реальні відгуки з Google',
  },
  contacts: {
    eyebrow: 'Лімасол · Кіпр', title: '<small>Де</small> ми на карті',
    address: 'Адреса', addressValue: 'Лімасол, Кіпр', addressDraft: 'точна адреса уточнюється',
    phone: 'Телефон', hours: 'Графік', daily: 'Щодня', hoursDraft: 'попередньо',
    call: 'Подзвонити', route: 'Маршрут', formPlaceholder: 'Ваш номер — передзвонимо', formAria: 'Телефон',
    send: 'Надіслати', sent: 'Дякуємо! Передзвонимо.',
  },
  map: {
    from: 'Старий порт', pois: ['Марина Лімасолу', 'Лімасольський замок', 'Міський сад', 'Набережна Молос'],
    aria: 'Карта: маршрут від Старого порту до VIK Cars', legend: 'Мітка · VIK Cars', fromLabel: 'від:',
    me: 'Маршрут від мене', route: 'Маршрут', zoomIn: 'Наблизити', zoomOut: 'Віддалити', fit: 'Показати весь маршрут',
    h: 'год', min: 'хв', km: 'км',
    noGeo: 'Ваш браузер не підтримує геолокацію.',
    notCyprus: 'Схоже, ви зараз не на Кіпрі — показуємо маршрут від Старого порту.',
    here: 'ваше місце', update: 'Оновити',
    denied: 'Доступ до геолокації заборонено — дозвольте його в налаштуваннях браузера.',
    failed: 'Не вдалося визначити місце. Спробуйте ще раз.',
  },
  place: { eyebrow: 'Детейлінг-центр · Лімасол', title: '<small>Перший</small> на Кіпрі' },
  bnav: { aria: 'Швидка навігація', services: 'Детейлінг', pricing: 'Тарифи', book: 'Запис', contacts: 'Контакти', whatsapp: 'WhatsApp' },
  cta: {
    book: 'Записатися', inspect: 'Записатися на огляд', same: 'Хочу так само', price: 'Дізнатися ціну',
    note: 'Передзвонимо за 15 хвилин',
    fab: 'Зв’язатися з нами', fabTitle: 'Як вам зручніше?', request: 'Залишити заявку', call: 'Подзвонити', close: 'Закрити',
  },
  footer: {
    tagline: 'Преміум-мийка<br />та детейлінг',
    cols: [
      ['Комплекс', [['Про комплекс', '/levels/lounge-showroom/'], ['Кейси', '#cases'], ['Самомийка', '/levels/self-wash/']]],
      ['Рівні', [['00 · Ручна мийка', '/levels/car-wash/'], ['−01 · Детейлінг', '/levels/detailing-studio/'], ['+01 · Лаунж', '/levels/lounge-showroom/']]],
      ['Сервіс', [['Ціни', '#pricing'], ['Клубні карти', '#cards'], ['Запис', '#booking']]],
    ],
    phone: 'Телефон', hours: 'Графік', daily: 'Щодня', address: 'Адреса', addressValue: 'Лімасол · маршрут ↗',
  },
};

const ru: SectionsCopy = {
  selfWash: {
    progs: [
      ['Пена', 'Активная пена размягчает грязь без контакта'],
      ['Вода', 'Высокое давление смывает всё вместе с пеной'],
      ['Воск', 'Блеск и тонкая защитная плёнка'],
      ['Осмос', 'Чистая вода — высыхает без разводов'],
    ],
    time: 'Время на посту', bill: 'К оплате', dock: 'Программы самомойки',
    note: 'минуты считаются, только пока работает программа', draft: 'тариф уточняется',
    welcome: 'Добро пожаловать в VIK Cars',
    end: ['5 минут <small>и вы</small>', 'в пути'],
    cta: 'Как это работает',
  },
  garage: {
    title: 'Гараж <small>от</small> VIK',
    lead: 'Суперкары, классика и повседневные авто — с одинаковым уровнем внимания. Показываем работы до и после, с деталями каждого проекта: плёнка, керамика, тонировка, тюнинг.',
    portfolio: 'Портфолио',
  },
  tariffs: {
    title: 'Вытяните <small>свой</small> билет',
    sets: {
      wash: { name: 'Ручная мойка', packs: [
        ['Express', '≈ 40 мин', ['Двухфазная мойка кузова', 'Диски и арки', 'Сушка микрофиброй']],
        ['Premium', '≈ 90 мин', ['Всё из Express', 'Салон: пылесос и пластик', 'Стёкла внутри и снаружи', 'Быстрый воск']],
        ['Signature', '≈ 3 ч', ['Всё из Premium', 'Глубокая чистка салона', 'Очистка битума и металла', 'Защитный силант']],
      ] },
      studio: { name: 'Детейлинг', packs: [
        ['Керамика', 'от 1 дня', ['Подготовка и полировка', 'Керамика в 1 слой', 'Гарантия 1 год']],
        ['PPF Front', 'от 2 дней', ['Капот, бампер, фары, зеркала', 'Самовосстанавливающаяся плёнка', 'Гарантия 5 лет']],
        ['PPF Full', 'от 4 дней', ['Полная оклейка кузова', 'Матовая или глянцевая', 'Гарантия 10 лет']],
      ] },
      lounge: { name: 'Лаунж', packs: [
        ['Гость', 'во время обслуживания', ['Кофе, чай и вода', 'Wi-Fi и зарядки', 'Фото процесса в мессенджер']],
        ['Рабочий визит', 'до 3 ч', ['Тихая рабочая зона', 'Переговорная на 4 места', 'Кофе без ограничений']],
        ['Презентация', 'по договорённости', ['Авто в шоуруме', 'Свет и фотозона', 'Частный вечер']],
      ] },
      self: { name: 'Самомойка', packs: [
        ['Старт', '5 мин', ['Пена + вода', 'Оплата картой на посту']],
        ['Полный цикл', '10 мин', ['Пена, вода, воск, осмос', 'Высыхает без разводов']],
        ['Абонемент', '10 визитов', ['Скидка на минуты', 'Приоритет в выходные']],
      ] },
    },
    hot: 'Чаще всего', price: 'Цена', afterInspection: 'после осмотра', pick: 'Выбрать',
    hint: 'Нажмите на билет, чтобы вытянуть его', call: 'или позвоните', draft: 'цены подставим, когда клиент пришлёт',
    close: 'Закрыть', ticket: 'Ваш билет', formTitle: 'Запись на осмотр',
    formLead: 'Оставьте номер — перезвоним за 15 минут и подберём удобное время.',
    name: 'Имя', phone: 'Телефон', send: 'Записаться', or: 'или',
    thanks: 'Спасибо!', thanksText: 'Перезвоним в ближайшее время, чтобы подтвердить время.', done: 'Готово',
    country: 'Страна номера', namePh: 'Как к вам обращаться', comment: 'Комментарий', commentPh: 'Марка и модель авто, пожелания — по желанию', consent: 'Соглашаюсь с политикой конфиденциальности и обработкой моих данных', errName: 'Укажите, пожалуйста, имя', errPhone: 'Введите номер полностью', errConsent: 'Поставьте галочку, чтобы отправить заявку',
    writeUs: 'или напишите в мессенджер', msgHello: 'Здравствуйте! Хочу записаться',
  },
  benefits: {
    t1: 'Что вы', t2: 'получите',
    lead: 'Стандарт VIK — одинаковый для каждого авто, независимо от услуги и чека.',
    cta: 'Оставить заявку',
    items: [
      ['Фотоосмотр при приёме', 'Фиксируем состояние авто до работы — фото отправляем вам в мессенджер.', 'cam'],
      ['Лаунж вместо табуретки', 'Кофе, Wi-Fi и тишина на втором этаже, пока мы работаем с авто.', 'cup'],
      ['Ответственный мастер', 'Один человек ведёт ваше авто от приёма до выдачи и подписывает чек-лист.', 'user'],
      ['Без очереди', 'Шесть постов и запись на время — приезжаете в своё окно.', 'clock'],
      ['Честная цена после осмотра', 'Называем стоимость до начала работ и не меняем её по ходу.', 'tag'],
      ['Гарантия на защиту', 'PPF и керамика — с гарантийным талоном и графиком ухода.', 'shield'],
    ],
  },
  reviews: {
    label: 'Отзывы Google', count: '6 отзывов', write: 'Написать отзыв',
    prevAria: 'Предыдущие отзывы', nextAria: 'Следующие отзывы',
    guides: ['Местный эксперт · 34 отзыва', '12 отзывов', 'Местный эксперт · 58 отзывов', '7 отзывов', 'Местный эксперт · 21 отзыв', '19 отзывов'],
    when: ['2 недели назад', 'месяц назад', 'месяц назад', '2 месяца назад', '2 месяца назад', '3 месяца назад'],
    owner: 'Ответ владельца', helpful: 'Полезно', share: 'Поделиться', dot: 'Отзыв',
    draft: 'Пример вида — перед запуском подтянем реальные отзывы из Google',
  },
  contacts: {
    eyebrow: 'Лимасол · Кипр', title: '<small>Где</small> мы на карте',
    address: 'Адрес', addressValue: 'Лимасол, Кипр', addressDraft: 'точный адрес уточняется',
    phone: 'Телефон', hours: 'График', daily: 'Ежедневно', hoursDraft: 'предварительно',
    call: 'Позвонить', route: 'Маршрут', formPlaceholder: 'Ваш номер — перезвоним', formAria: 'Телефон',
    send: 'Отправить', sent: 'Спасибо! Перезвоним.',
  },
  map: {
    from: 'Старый порт', pois: ['Марина Лимасола', 'Лимасольский замок', 'Городской сад', 'Набережная Молос'],
    aria: 'Карта: маршрут от Старого порта до VIK Cars', legend: 'Метка · VIK Cars', fromLabel: 'от:',
    me: 'Маршрут от меня', route: 'Маршрут', zoomIn: 'Приблизить', zoomOut: 'Отдалить', fit: 'Показать весь маршрут',
    h: 'ч', min: 'мин', km: 'км',
    noGeo: 'Ваш браузер не поддерживает геолокацию.',
    notCyprus: 'Похоже, вы сейчас не на Кипре — показываем маршрут от Старого порта.',
    here: 'ваше место', update: 'Обновить',
    denied: 'Доступ к геолокации запрещён — разрешите его в настройках браузера.',
    failed: 'Не удалось определить место. Попробуйте ещё раз.',
  },
  place: { eyebrow: 'Детейлинг-центр · Лимасол', title: '<small>Первый</small> на Кипре' },
  bnav: { aria: 'Быстрая навигация', services: 'Детейлинг', pricing: 'Тарифы', book: 'Запись', contacts: 'Контакты', whatsapp: 'WhatsApp' },
  cta: {
    book: 'Записаться', inspect: 'Записаться на осмотр', same: 'Хочу так же', price: 'Узнать цену',
    note: 'Перезвоним за 15 минут',
    fab: 'Связаться с нами', fabTitle: 'Как вам удобнее?', request: 'Оставить заявку', call: 'Позвонить', close: 'Закрыть',
  },
  footer: {
    tagline: 'Премиум-мойка<br />и детейлинг',
    cols: [
      ['Комплекс', [['О комплексе', '/ru/levels/lounge-showroom/'], ['Кейсы', '#cases'], ['Самомойка', '/ru/levels/self-wash/']]],
      ['Уровни', [['00 · Ручная мойка', '/ru/levels/car-wash/'], ['−01 · Детейлинг', '/ru/levels/detailing-studio/'], ['+01 · Лаунж', '/ru/levels/lounge-showroom/']]],
      ['Сервис', [['Цены', '#pricing'], ['Клубные карты', '#cards'], ['Запись', '#booking']]],
    ],
    phone: 'Телефон', hours: 'График', daily: 'Ежедневно', address: 'Адрес', addressValue: 'Лимасол · маршрут ↗',
  },
};

const el: SectionsCopy = {
  selfWash: {
    progs: [
      ['Αφρός', 'Ο ενεργός αφρός μαλακώνει τη βρωμιά χωρίς επαφή'],
      ['Νερό', 'Η υψηλή πίεση ξεπλένει τα πάντα μαζί με τον αφρό'],
      ['Κερί', 'Λάμψη και λεπτό προστατευτικό φιλμ'],
      ['Όσμωση', 'Καθαρό νερό — στεγνώνει χωρίς σημάδια'],
    ],
    time: 'Χρόνος στη θέση', bill: 'Προς πληρωμή', dock: 'Προγράμματα αυτοεξυπηρέτησης',
    note: 'τα λεπτά μετρούν μόνο όσο λειτουργεί το πρόγραμμα', draft: 'η τιμή θα οριστικοποιηθεί',
    welcome: 'Καλώς ήρθατε στο VIK Cars',
    end: ['5 λεπτά <small>και είστε</small>', 'στον δρόμο'],
    cta: 'Πώς λειτουργεί',
  },
  garage: {
    title: 'Γκαράζ <small>από</small> VIK',
    lead: 'Supercars, κλασικά και καθημερινά αυτοκίνητα — με την ίδια προσοχή. Δείχνουμε δουλειές πριν και μετά, με τις λεπτομέρειες κάθε έργου: μεμβράνη, κεραμικό, φιμέ, tuning.',
    portfolio: 'Portfolio',
  },
  tariffs: {
    title: 'Τραβήξτε <small>το</small> εισιτήριό σας',
    sets: {
      wash: { name: 'Πλύσιμο', packs: [
        ['Express', '≈ 40 λεπ.', ['Πλύσιμο αμαξώματος σε δύο φάσεις', 'Ζάντες και θόλοι', 'Στέγνωμα με μικροΐνες']],
        ['Premium', '≈ 90 λεπ.', ['Όλα του Express', 'Εσωτερικό: σκούπισμα και πλαστικά', 'Τζάμια μέσα και έξω', 'Γρήγορο κερί']],
        ['Signature', '≈ 3 ώρες', ['Όλα του Premium', 'Βαθύς καθαρισμός εσωτερικού', 'Αφαίρεση πίσσας και μεταλλικών ρύπων', 'Προστατευτικό sealant']],
      ] },
      studio: { name: 'Detailing', packs: [
        ['Κεραμικό', 'από 1 ημέρα', ['Προετοιμασία και γυάλισμα', 'Κεραμικό 1 στρώση', 'Εγγύηση 1 έτους']],
        ['PPF Front', 'από 2 ημέρες', ['Καπό, προφυλακτήρας, φανάρια, καθρέφτες', 'Αυτοεπουλούμενη μεμβράνη', 'Εγγύηση 5 ετών']],
        ['PPF Full', 'από 4 ημέρες', ['Πλήρης επένδυση αμαξώματος', 'Ματ ή γυαλιστερή', 'Εγγύηση 10 ετών']],
      ] },
      lounge: { name: 'Lounge', packs: [
        ['Επισκέπτης', 'κατά την εξυπηρέτηση', ['Καφές, τσάι και νερό', 'Wi-Fi και φορτιστές', 'Φωτογραφίες της διαδικασίας στο messenger']],
        ['Επαγγελματική επίσκεψη', 'έως 3 ώρες', ['Ήσυχος χώρος εργασίας', 'Αίθουσα συσκέψεων 4 ατόμων', 'Απεριόριστος καφές']],
        ['Παρουσίαση', 'κατόπιν συνεννόησης', ['Αυτοκίνητο στο showroom', 'Φωτισμός και photo zone', 'Ιδιωτική βραδιά']],
      ] },
      self: { name: 'Αυτοεξυπηρέτηση', packs: [
        ['Start', '5 λεπ.', ['Αφρός + νερό', 'Πληρωμή με κάρτα στη θέση']],
        ['Πλήρης κύκλος', '10 λεπ.', ['Αφρός, νερό, κερί, όσμωση', 'Στεγνώνει χωρίς σημάδια']],
        ['Συνδρομή', '10 επισκέψεις', ['Έκπτωση στα λεπτά', 'Προτεραιότητα τα Σαββατοκύριακα']],
      ] },
    },
    hot: 'Πιο δημοφιλές', price: 'Τιμή', afterInspection: 'μετά τον έλεγχο', pick: 'Επιλογή',
    hint: 'Πατήστε ένα εισιτήριο για να το τραβήξετε', call: 'ή καλέστε', draft: 'οι τιμές θα μπουν όταν τις στείλει ο πελάτης',
    close: 'Κλείσιμο', ticket: 'Το εισιτήριό σας', formTitle: 'Ραντεβού για έλεγχο',
    formLead: 'Αφήστε τον αριθμό σας — θα σας καλέσουμε σε 15 λεπτά για να βρούμε την κατάλληλη ώρα.',
    name: 'Όνομα', phone: 'Τηλέφωνο', send: 'Κλείστε ραντεβού', or: 'ή',
    thanks: 'Ευχαριστούμε!', thanksText: 'Θα σας καλέσουμε σύντομα για να επιβεβαιώσουμε την ώρα.', done: 'Έτοιμο',
    country: 'Χώρα αριθμού', namePh: 'Πώς να σας αποκαλούμε', comment: 'Σχόλιο', commentPh: 'Μάρκα και μοντέλο αυτοκινήτου, επιθυμίες — προαιρετικά', consent: 'Συμφωνώ με την πολιτική απορρήτου και την επεξεργασία των δεδομένων μου', errName: 'Συμπληρώστε το όνομά σας', errPhone: 'Συμπληρώστε ολόκληρο τον αριθμό', errConsent: 'Τσεκάρετε το κουτάκι για να στείλετε το αίτημα',
    writeUs: 'ή στείλτε μας μήνυμα', msgHello: 'Γεια σας! Θα ήθελα να κλείσω ραντεβού',
  },
  benefits: {
    t1: 'Τι', t2: 'κερδίζετε',
    lead: 'Το πρότυπο VIK — ίδιο για κάθε αυτοκίνητο, ανεξάρτητα από την υπηρεσία και το ποσό.',
    cta: 'Αφήστε αίτημα',
    items: [
      ['Φωτογραφικός έλεγχος στην παραλαβή', 'Καταγράφουμε την κατάσταση του αυτοκινήτου πριν από τη δουλειά — σας στέλνουμε τις φωτογραφίες στο messenger.', 'cam'],
      ['Lounge αντί για σκαμπό', 'Καφές, Wi-Fi και ησυχία στον πρώτο όροφο, όσο δουλεύουμε το αυτοκίνητο.', 'cup'],
      ['Υπεύθυνος τεχνικός', 'Ένας άνθρωπος αναλαμβάνει το αυτοκίνητό σας από την παραλαβή ως την παράδοση και υπογράφει τη λίστα ελέγχου.', 'user'],
      ['Χωρίς ουρά', 'Έξι θέσεις και ραντεβού σε συγκεκριμένη ώρα — έρχεστε στο δικό σας παράθυρο.', 'clock'],
      ['Δίκαιη τιμή μετά τον έλεγχο', 'Λέμε το κόστος πριν ξεκινήσει η δουλειά και δεν το αλλάζουμε στην πορεία.', 'tag'],
      ['Εγγύηση προστασίας', 'PPF και κεραμικό — με κουπόνι εγγύησης και πρόγραμμα φροντίδας.', 'shield'],
    ],
  },
  reviews: {
    label: 'Κριτικές Google', count: '6 κριτικές', write: 'Γράψτε κριτική',
    prevAria: 'Προηγούμενες κριτικές', nextAria: 'Επόμενες κριτικές',
    guides: ['Τοπικός οδηγός · 34 κριτικές', '12 κριτικές', 'Τοπικός οδηγός · 58 κριτικές', '7 κριτικές', 'Τοπικός οδηγός · 21 κριτικές', '19 κριτικές'],
    when: ['πριν από 2 εβδομάδες', 'πριν από έναν μήνα', 'πριν από έναν μήνα', 'πριν από 2 μήνες', 'πριν από 2 μήνες', 'πριν από 3 μήνες'],
    owner: 'Απάντηση από τον ιδιοκτήτη', helpful: 'Χρήσιμη', share: 'Κοινοποίηση', dot: 'Κριτική',
    draft: 'Δείγμα εμφάνισης — πριν από την έναρξη θα φορτώσουμε τις πραγματικές κριτικές από το Google',
  },
  contacts: {
    eyebrow: 'Λεμεσός · Κύπρος', title: '<small>Πού</small> είμαστε',
    address: 'Διεύθυνση', addressValue: 'Λεμεσός, Κύπρος', addressDraft: 'η ακριβής διεύθυνση θα οριστικοποιηθεί',
    phone: 'Τηλέφωνο', hours: 'Ωράριο', daily: 'Καθημερινά', hoursDraft: 'προσωρινά',
    call: 'Κλήση', route: 'Διαδρομή', formPlaceholder: 'Ο αριθμός σας — θα σας καλέσουμε', formAria: 'Τηλέφωνο',
    send: 'Αποστολή', sent: 'Ευχαριστούμε! Θα σας καλέσουμε.',
  },
  map: {
    from: 'Παλιό Λιμάνι', pois: ['Μαρίνα Λεμεσού', 'Κάστρο Λεμεσού', 'Δημοτικός Κήπος', 'Παραλία Μόλος'],
    aria: 'Χάρτης: διαδρομή από το Παλιό Λιμάνι ως το VIK Cars', legend: 'Σημείο · VIK Cars', fromLabel: 'από:',
    me: 'Διαδρομή από εμένα', route: 'Διαδρομή', zoomIn: 'Μεγέθυνση', zoomOut: 'Σμίκρυνση', fit: 'Εμφάνιση όλης της διαδρομής',
    h: 'ώρ.', min: 'λεπ.', km: 'χλμ',
    noGeo: 'Ο browser σας δεν υποστηρίζει γεωεντοπισμό.',
    notCyprus: 'Φαίνεται ότι δεν είστε στην Κύπρο — δείχνουμε τη διαδρομή από το Παλιό Λιμάνι.',
    here: 'η θέση σας', update: 'Ανανέωση',
    denied: 'Η πρόσβαση στην τοποθεσία δεν επιτρέπεται — ενεργοποιήστε την στις ρυθμίσεις του browser.',
    failed: 'Δεν ήταν δυνατός ο εντοπισμός. Δοκιμάστε ξανά.',
  },
  place: { eyebrow: 'Κέντρο detailing · Λεμεσός', title: '<small>Το πρώτο</small> στην Κύπρο' },
  bnav: { aria: 'Γρήγορη πλοήγηση', services: 'Detailing', pricing: 'Τιμές', book: 'Ραντεβού', contacts: 'Επαφή', whatsapp: 'WhatsApp' },
  cta: {
    book: 'Κλείστε ραντεβού', inspect: 'Ραντεβού για έλεγχο', same: 'Θέλω κι εγώ', price: 'Μάθετε την τιμή',
    note: 'Σας καλούμε σε 15 λεπτά',
    fab: 'Επικοινωνία', fabTitle: 'Πώς σας βολεύει;', request: 'Αφήστε αίτημα', call: 'Καλέστε', close: 'Κλείσιμο',
  },
  footer: {
    tagline: 'Premium πλύσιμο<br />και detailing',
    cols: [
      ['Συγκρότημα', [['Το συγκρότημα', '/el/levels/lounge-showroom/'], ['Έργα', '#cases'], ['Self-service', '/el/levels/self-wash/']]],
      ['Επίπεδα', [['00 · Πλύσιμο στο χέρι', '/el/levels/car-wash/'], ['−01 · Detailing', '/el/levels/detailing-studio/'], ['+01 · Lounge', '/el/levels/lounge-showroom/']]],
      ['Υπηρεσίες', [['Τιμές', '#pricing'], ['Κάρτες μέλους', '#cards'], ['Ραντεβού', '#booking']]],
    ],
    phone: 'Τηλέφωνο', hours: 'Ωράριο', daily: 'Καθημερινά', address: 'Διεύθυνση', addressValue: 'Λεμεσός · διαδρομή ↗',
  },
};

const en: SectionsCopy = {
  selfWash: {
    progs: [
      ['Foam', 'Active foam softens the dirt without touching the paint'],
      ['Water', 'High pressure rinses it all away with the foam'],
      ['Wax', 'Gloss and a thin protective film'],
      ['Osmosis', 'Pure water — dries without spots'],
    ],
    time: 'Time at the bay', bill: 'To pay', dock: 'Self-service programmes',
    note: 'minutes count only while a programme runs', draft: 'rate to be confirmed',
    welcome: 'Welcome to VIK Cars',
    end: ['5 minutes <small>and you’re</small>', 'on the road'],
    cta: 'How it works',
  },
  garage: {
    title: 'Garage <small>by</small> VIK',
    lead: 'Supercars, classics and everyday cars — with the same level of care. Before-and-after work with the details of every project: film, ceramic, tint, tuning.',
    portfolio: 'Portfolio',
  },
  tariffs: {
    title: 'Pull <small>your</small> ticket',
    sets: {
      wash: { name: 'Hand wash', packs: [
        ['Express', '≈ 40 min', ['Two-phase body wash', 'Wheels and arches', 'Microfibre drying']],
        ['Premium', '≈ 90 min', ['Everything in Express', 'Interior: vacuum and trim', 'Glass inside and out', 'Quick wax']],
        ['Signature', '≈ 3 h', ['Everything in Premium', 'Deep interior clean', 'Tar and iron removal', 'Protective sealant']],
      ] },
      studio: { name: 'Detailing', packs: [
        ['Ceramic', 'from 1 day', ['Prep and polishing', 'Ceramic, 1 layer', '1-year warranty']],
        ['PPF Front', 'from 2 days', ['Bonnet, bumper, lights, mirrors', 'Self-healing film', '5-year warranty']],
        ['PPF Full', 'from 4 days', ['Full-body wrap', 'Matte or gloss', '10-year warranty']],
      ] },
      lounge: { name: 'Lounge', packs: [
        ['Guest', 'while we work', ['Coffee, tea and water', 'Wi-Fi and chargers', 'Progress photos to your messenger']],
        ['Work visit', 'up to 3 h', ['Quiet work area', 'Meeting room for 4', 'Unlimited coffee']],
        ['Presentation', 'by arrangement', ['Car in the showroom', 'Lighting and photo zone', 'Private evening']],
      ] },
      self: { name: 'Self-service', packs: [
        ['Start', '5 min', ['Foam + water', 'Card payment at the bay']],
        ['Full cycle', '10 min', ['Foam, water, wax, osmosis', 'Dries without spots']],
        ['Pass', '10 visits', ['Discount on minutes', 'Weekend priority']],
      ] },
    },
    hot: 'Most popular', price: 'Price', afterInspection: 'after inspection', pick: 'Choose',
    hint: 'Tap a ticket to pull it out', call: 'or call', draft: 'prices will be added once the client sends them',
    close: 'Close', ticket: 'Your ticket', formTitle: 'Book an inspection',
    formLead: 'Leave your number — we’ll call back within 15 minutes and find a time that suits you.',
    name: 'Name', phone: 'Phone', send: 'Book', or: 'or',
    thanks: 'Thank you!', thanksText: 'We’ll call you shortly to confirm the time.', done: 'Done',
    country: 'Phone country', namePh: 'What should we call you', comment: 'Comment', commentPh: 'Car make and model, wishes — optional', consent: 'I agree to the privacy policy and the processing of my data', errName: 'Please enter your name', errPhone: 'Please enter the full number', errConsent: 'Tick the box to send your request',
    writeUs: 'or message us', msgHello: 'Hello! I would like to book',
  },
  benefits: {
    t1: 'What', t2: 'you get',
    lead: 'The VIK standard — the same for every car, whatever the service and the bill.',
    cta: 'Leave a request',
    items: [
      ['Photo check-in', 'We record the car’s condition before work and send the photos to your messenger.', 'cam'],
      ['A lounge, not a stool', 'Coffee, Wi-Fi and quiet on the first floor while we work on your car.', 'cup'],
      ['One person in charge', 'One technician takes your car from check-in to hand-over and signs the checklist.', 'user'],
      ['No queue', 'Six bays and booked slots — you arrive in your own window.', 'clock'],
      ['Fair price after inspection', 'We name the price before work starts and don’t change it along the way.', 'tag'],
      ['Protection warranty', 'PPF and ceramic come with a warranty card and a care schedule.', 'shield'],
    ],
  },
  reviews: {
    label: 'Google reviews', count: '6 reviews', write: 'Write a review',
    prevAria: 'Previous reviews', nextAria: 'Next reviews',
    guides: ['Local Guide · 34 reviews', '12 reviews', 'Local Guide · 58 reviews', '7 reviews', 'Local Guide · 21 reviews', '19 reviews'],
    when: ['2 weeks ago', 'a month ago', 'a month ago', '2 months ago', '2 months ago', '3 months ago'],
    owner: 'Response from the owner', helpful: 'Helpful', share: 'Share', dot: 'Review',
    draft: 'Sample layout — real Google reviews will be pulled in before launch',
  },
  contacts: {
    eyebrow: 'Limassol · Cyprus', title: '<small>Find</small> us on the map',
    address: 'Address', addressValue: 'Limassol, Cyprus', addressDraft: 'exact address to be confirmed',
    phone: 'Phone', hours: 'Hours', daily: 'Daily', hoursDraft: 'preliminary',
    call: 'Call', route: 'Directions', formPlaceholder: 'Your number — we’ll call back', formAria: 'Phone',
    send: 'Send', sent: 'Thank you! We’ll call back.',
  },
  map: {
    from: 'Old Port', pois: ['Limassol Marina', 'Limassol Castle', 'Municipal Garden', 'Molos Promenade'],
    aria: 'Map: route from the Old Port to VIK Cars', legend: 'Marker · VIK Cars', fromLabel: 'from:',
    me: 'Route from me', route: 'Route', zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Show the whole route',
    h: 'h', min: 'min', km: 'km',
    noGeo: 'Your browser does not support geolocation.',
    notCyprus: 'Looks like you’re not in Cyprus right now — showing the route from the Old Port.',
    here: 'your location', update: 'Update',
    denied: 'Location access is blocked — allow it in your browser settings.',
    failed: 'Couldn’t find your location. Please try again.',
  },
  place: { eyebrow: 'Detailing centre · Limassol', title: '<small>First</small> in Cyprus' },
  bnav: { aria: 'Quick navigation', services: 'Detailing', pricing: 'Prices', book: 'Book', contacts: 'Contacts', whatsapp: 'WhatsApp' },
  cta: {
    book: 'Book now', inspect: 'Book an inspection', same: 'I want the same', price: 'Get a price',
    note: 'We call back within 15 minutes',
    fab: 'Contact us', fabTitle: 'How would you like to reach us?', request: 'Leave a request', call: 'Call', close: 'Close',
  },
  footer: {
    tagline: 'Premium wash<br />and detailing',
    cols: [
      ['Complex', [['About the complex', '/en/levels/lounge-showroom/'], ['Cases', '#cases'], ['Self-service wash', '/en/levels/self-wash/']]],
      ['Levels', [['00 · Hand wash', '/en/levels/car-wash/'], ['−01 · Detailing', '/en/levels/detailing-studio/'], ['+01 · Lounge', '/en/levels/lounge-showroom/']]],
      ['Service', [['Prices', '#pricing'], ['Club cards', '#cards'], ['Booking', '#booking']]],
    ],
    phone: 'Phone', hours: 'Hours', daily: 'Daily', address: 'Address', addressValue: 'Limassol · directions ↗',
  },
};

export const sectionsCopy: Record<Locale, SectionsCopy> = { uk, ru, el, en };

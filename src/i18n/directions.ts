import type { Locale } from './ui';

/**
 * Copy of the direction (level) pages in the new design — components/proto/DirectionPage.astro and the blocks it
 * uses (DirHero, Cases, DirProcess, Journey, Story, Protect, Quiz, Journal, GlassFooter). Images, codes and block
 * flags stay in DirectionPage; the arrays here line up with it by index. UA is the source (a DRAFT for the client);
 * RU, EL and EN are working translations — review with a native speaker before launch.
 * Paths are locale-relative (DirectionPage / the blocks run them through localePath).
 */
export type DirSlug = 'car-wash' | 'detailing-studio' | 'lounge-showroom' | 'self-wash';

export interface DirCopy {
  title: string; lead: string;
  facts: [string, string][];
  cases?: { name: string; service: string; time: string; note: string }[];
  steps: [string, string][];
  benefits: [string, string][];
}

export interface DirBlocksCopy {
  titleSuffix: string;   // <title>: "<direction> — VIK Cars, Limassol"
  book: string;          // first-screen CTA
  pickPack: string;      // self-wash scene CTA on its own page
  cases: { title: string; before: string; after: string; compare: string; service: string; time: string; done: string; draft: string; film: string; photos: string; prev: string; next: string; projectDraft: string };
  process: string;
  /** home: the four directions with their key facts (so the floors' info is on the home page too) */
  directions: { title: string; lead: string; more: string };
  journey: { title: string; stations: [string, string][] };
  story: { lines: [string, string, string]; cta: string; lead: string };
  protect: { eyebrow: string; lines: [string, string, string]; cta: string };
  quiz: { eyebrow: string; title: string; lead: string; cta: string };
  journal: { title: string; lead: string; all: string; posts: [title: string, tag: string][] };
  footer: {
    tagline: string;
    cols: [title: string, links: [label: string, href: string][]][];
    phone: string; hours: string; daily: string; address: string; addressValue: string;
  };
}

const ukDirs: Record<DirSlug, DirCopy> = {
  'car-wash': {
    title: 'Ручна мийка',
    lead: 'Шість постів ручної мийки преміум-класу. Піна, мікрофібра й жодних автоматичних щіток — від огляду до видачі.',
    facts: [['6', 'постів'], ['≈ 60', 'хв на авто'], ['0', 'щіток'], ['+01', 'лаунж нагорі']],
    cases: [
      { name: 'Porsche 911 · кераміка', service: 'Мийка + кераміка', time: '1 день', note: 'Двофазна мийка, деконтамінація, полірування в один крок і кераміка 1 шар.' },
      { name: 'Range Rover · Signature', service: 'Ручна мийка Signature', time: '3 год', note: 'Очищення бітуму й металу, глибока чистка салону, захисний сілант.' },
      { name: 'Mercedes S · Premium', service: 'Ручна мийка Premium', time: '90 хв', note: 'Кузов, диски й арки, салон, скло всередині й зовні, швидкий віск.' },
    ],
    steps: [
      ['Огляд і фото', 'Зустрічаємо, фіксуємо стан авто й надсилаємо фото вам у месенджер.'],
      ['Активна піна', 'Розм’якшуємо бруд без контакту — жодних подряпин від піску.'],
      ['Ручна мийка', 'Метод двох відер і окрема мікрофібра на кожну зону.'],
      ['Сушіння', 'Тепле повітря й рушники з мікрофібри — без розводів.'],
      ['Перевірка і видача', 'Майстер проходить чек-лист і передає ключі вам у лаунжі.'],
    ],
    benefits: [
      ['Фото до і після', 'Стан авто фіксуємо на прийомі й після мийки.'], ['Без щіток', 'Тільки руки, піна й мікрофібра — лак залишається цілим.'],
      ['Свій час', 'Запис на годину, без черги на вулиці.'], ['Лаунж', 'Кава й Wi-Fi нагорі, поки миємо авто.'],
      ['Чек-лист', 'Майстер підписує кожну видачу.'], ['Чесна ціна', 'Вартість після огляду — без доплат по ходу.'],
    ],
  },
  'detailing-studio': {
    title: 'Детейлінг-студія',
    lead: 'Підземний поверх для PPF, кераміки, тонування й тюнінгу. Чиста зона з контрольованим світлом, куди авто опускається ліфтом.',
    facts: [['PPF', 'плівка'], ['9H', 'кераміка'], ['1–4', 'дні'], ['10', 'років гарантії']],
    cases: [
      { name: 'Porsche 911 · PPF Full', service: 'Повне оклеювання PPF', time: '4 дні', note: 'Демонтаж емблем, плівка з самовідновленням на весь кузов, загортання країв.' },
      { name: 'BMW M5 · кераміка', service: 'Полірування + кераміка', time: '2 дні', note: 'Двокрокове полірування, знежирення, кераміка 2 шари, диски й скло.' },
      { name: 'Range Rover · тонування', service: 'Тонування + PPF фари', time: '1 день', note: 'Атермальна плівка на задню півсферу й захист фар.' },
    ],
    steps: [
      ['Огляд і замір', 'Дивимося лак під світлом, міряємо товщину й погоджуємо план.'],
      ['Деконтамінація', 'Глина, очищувачі металу й бітуму — поверхня до нуля.'],
      ['Полірування', 'Прибираємо голограми й дрібні подряпини перед захистом.'],
      ['Захист', 'PPF, кераміка або тонування — в чистій зоні без пилу.'],
      ['Контроль і видача', 'Перевірка під різним світлом, гарантійний талон, інструкція з догляду.'],
    ],
    benefits: [
      ['Чиста зона', 'Окремий поверх без пилу й протягів — плівка лягає без включень.'], ['Гарантія', 'До 10 років на PPF і графік обслуговування кераміки.'],
      ['Світло', 'Контрольне освітлення показує кожен дефект до і після.'], ['Звіт', 'Фото кожного етапу у вашому месенджері.'],
      ['Ліфт', 'Авто опускається на −01 без зайвих кілометрів.'], ['Лаунж', 'Чекати можна нагорі або забрати авто пізніше.'],
    ],
  },
  'lounge-showroom': {
    title: 'Лаунж і шоурум',
    lead: 'Поки авто в роботі — кава, тиша й панорама на пагорби. Тут же шоурум і консультації з детейлінгу та плівок.',
    facts: [['360°', 'панорама'], ['Wi-Fi', 'робоча зона'], ['24', 'види кави й чаю'], ['4', 'місця в переговорній']],
    steps: [
      ['Передаєте ключі', 'Прийом на 00 займає кілька хвилин — з фото й чек-листом.'],
      ['Піднімаєтеся', 'Ліфт або сходи — і ви в лаунжі на +01.'],
      ['Відпочиваєте', 'Кава, робоче місце або переговорна — як зручно.'],
      ['Стежите за процесом', 'Фото кожного етапу приходять вам у месенджер.'],
      ['Забираєте авто', 'Майстер приносить ключі й показує результат.'],
    ],
    benefits: [
      ['Не на вулиці', 'Жодних табуреток біля мийки — чекаєте з видом на пагорби.'], ['Робоча зона', 'Тиша, Wi-Fi і зарядки, щоб час не пропадав.'],
      ['Переговорна', 'Можна провести зустріч, поки миють авто.'], ['Консультації', 'Підбір плівки й кераміки прямо в шоурумі.'],
      ['Презентації', 'Приватні покази авто й вечори для клієнтів.'], ['Звіт онлайн', 'Фото процесу — у вашому телефоні.'],
    ],
  },
  'self-wash': {
    title: 'Самомийка',
    lead: 'Професійні засоби й обладнання — керуєте ви. Без запису, оплата карткою прямо на посту.',
    facts: [['4', 'програми'], ['€ —', 'за хвилину'], ['0', 'записів'], ['NFC', 'оплата карткою']],
    steps: [
      ['Заїжджаєте на пост', 'Вільний пост видно з дороги — без запису й черги.'],
      ['Оплачуєте', 'Карткою або телефоном прямо на терміналі посту.'],
      ['Обираєте програму', 'Піна, вода, віск чи осмос — перемикаєте будь-коли.'],
      ['Миєте', 'Таймер рахує лише поки працює програма.'],
      ['Фініш', 'Осмос без розводів — і можна їхати.'],
    ],
    benefits: [
      ['Без запису', 'Приїжджаєте, коли зручно.'], ['Проф. хімія', 'Ті самі засоби, що й на ручній мийці.'],
      ['Чесні хвилини', 'Платите лише за роботу програми.'], ['Осмос', 'Фінальне ополіскування без розводів.'],
      ['Картка', 'Оплата на посту — без жетонів.'], ['Поруч допомога', 'Майстер ручної мийки підкаже, якщо потрібно.'],
    ],
  },
};

const ruDirs: Record<DirSlug, DirCopy> = {
  'car-wash': {
    title: 'Ручная мойка',
    lead: 'Шесть постов ручной мойки премиум-класса. Пена, микрофибра и никаких автоматических щёток — от осмотра до выдачи.',
    facts: [['6', 'постов'], ['≈ 60', 'мин на авто'], ['0', 'щёток'], ['+01', 'лаунж наверху']],
    cases: [
      { name: 'Porsche 911 · керамика', service: 'Мойка + керамика', time: '1 день', note: 'Двухфазная мойка, деконтаминация, полировка в один шаг и керамика в 1 слой.' },
      { name: 'Range Rover · Signature', service: 'Ручная мойка Signature', time: '3 ч', note: 'Очистка битума и металла, глубокая чистка салона, защитный силант.' },
      { name: 'Mercedes S · Premium', service: 'Ручная мойка Premium', time: '90 мин', note: 'Кузов, диски и арки, салон, стёкла внутри и снаружи, быстрый воск.' },
    ],
    steps: [
      ['Осмотр и фото', 'Встречаем, фиксируем состояние авто и отправляем фото вам в мессенджер.'],
      ['Активная пена', 'Размягчаем грязь без контакта — никаких царапин от песка.'],
      ['Ручная мойка', 'Метод двух вёдер и отдельная микрофибра на каждую зону.'],
      ['Сушка', 'Тёплый воздух и полотенца из микрофибры — без разводов.'],
      ['Проверка и выдача', 'Мастер проходит чек-лист и передаёт вам ключи в лаунже.'],
    ],
    benefits: [
      ['Фото до и после', 'Состояние авто фиксируем при приёме и после мойки.'], ['Без щёток', 'Только руки, пена и микрофибра — лак остаётся целым.'],
      ['Своё время', 'Запись на час, без очереди на улице.'], ['Лаунж', 'Кофе и Wi-Fi наверху, пока моем авто.'],
      ['Чек-лист', 'Мастер подписывает каждую выдачу.'], ['Честная цена', 'Стоимость после осмотра — без доплат по ходу.'],
    ],
  },
  'detailing-studio': {
    title: 'Детейлинг-студия',
    lead: 'Подземный этаж для PPF, керамики, тонировки и тюнинга. Чистая зона с контролируемым светом, куда авто опускается на лифте.',
    facts: [['PPF', 'плёнка'], ['9H', 'керамика'], ['1–4', 'дня'], ['10', 'лет гарантии']],
    cases: [
      { name: 'Porsche 911 · PPF Full', service: 'Полная оклейка PPF', time: '4 дня', note: 'Демонтаж эмблем, самовосстанавливающаяся плёнка на весь кузов, заворот краёв.' },
      { name: 'BMW M5 · керамика', service: 'Полировка + керамика', time: '2 дня', note: 'Двухшаговая полировка, обезжиривание, керамика в 2 слоя, диски и стёкла.' },
      { name: 'Range Rover · тонировка', service: 'Тонировка + PPF фар', time: '1 день', note: 'Атермальная плёнка на заднюю полусферу и защита фар.' },
    ],
    steps: [
      ['Осмотр и замер', 'Смотрим лак под светом, меряем толщину и согласовываем план.'],
      ['Деконтаминация', 'Глина, очистители металла и битума — поверхность в ноль.'],
      ['Полировка', 'Убираем голограммы и мелкие царапины перед защитой.'],
      ['Защита', 'PPF, керамика или тонировка — в чистой зоне без пыли.'],
      ['Контроль и выдача', 'Проверка при разном свете, гарантийный талон, инструкция по уходу.'],
    ],
    benefits: [
      ['Чистая зона', 'Отдельный этаж без пыли и сквозняков — плёнка ложится без включений.'], ['Гарантия', 'До 10 лет на PPF и график обслуживания керамики.'],
      ['Свет', 'Контрольное освещение показывает каждый дефект до и после.'], ['Отчёт', 'Фото каждого этапа в вашем мессенджере.'],
      ['Лифт', 'Авто опускается на −01 без лишних километров.'], ['Лаунж', 'Можно подождать наверху или забрать авто позже.'],
    ],
  },
  'lounge-showroom': {
    title: 'Лаунж и шоурум',
    lead: 'Пока авто в работе — кофе, тишина и панорама на холмы. Здесь же шоурум и консультации по детейлингу и плёнкам.',
    facts: [['360°', 'панорама'], ['Wi-Fi', 'рабочая зона'], ['24', 'вида кофе и чая'], ['4', 'места в переговорной']],
    steps: [
      ['Передаёте ключи', 'Приём на 00 занимает несколько минут — с фото и чек-листом.'],
      ['Поднимаетесь', 'Лифт или лестница — и вы в лаунже на +01.'],
      ['Отдыхаете', 'Кофе, рабочее место или переговорная — как удобно.'],
      ['Следите за процессом', 'Фото каждого этапа приходят вам в мессенджер.'],
      ['Забираете авто', 'Мастер приносит ключи и показывает результат.'],
    ],
    benefits: [
      ['Не на улице', 'Никаких табуреток у мойки — ждёте с видом на холмы.'], ['Рабочая зона', 'Тишина, Wi-Fi и зарядки, чтобы время не пропадало.'],
      ['Переговорная', 'Можно провести встречу, пока моют авто.'], ['Консультации', 'Подбор плёнки и керамики прямо в шоуруме.'],
      ['Презентации', 'Частные показы авто и вечера для клиентов.'], ['Отчёт онлайн', 'Фото процесса — в вашем телефоне.'],
    ],
  },
  'self-wash': {
    title: 'Самомойка',
    lead: 'Профессиональная химия и оборудование — управляете вы. Без записи, оплата картой прямо на посту.',
    facts: [['4', 'программы'], ['€ —', 'за минуту'], ['0', 'записей'], ['NFC', 'оплата картой']],
    steps: [
      ['Заезжаете на пост', 'Свободный пост видно с дороги — без записи и очереди.'],
      ['Оплачиваете', 'Картой или телефоном прямо на терминале поста.'],
      ['Выбираете программу', 'Пена, вода, воск или осмос — переключаете в любой момент.'],
      ['Моете', 'Таймер считает, только пока работает программа.'],
      ['Финиш', 'Осмос без разводов — и можно ехать.'],
    ],
    benefits: [
      ['Без записи', 'Приезжаете, когда удобно.'], ['Проф. химия', 'Та же химия, что и на ручной мойке.'],
      ['Честные минуты', 'Платите только за работу программы.'], ['Осмос', 'Финальное ополаскивание без разводов.'],
      ['Карта', 'Оплата на посту — без жетонов.'], ['Помощь рядом', 'Мастер ручной мойки подскажет, если нужно.'],
    ],
  },
};

const elDirs: Record<DirSlug, DirCopy> = {
  'car-wash': {
    title: 'Πλύσιμο στο χέρι',
    lead: 'Έξι θέσεις premium πλυσίματος στο χέρι. Αφρός, μικροΐνες και καμία αυτόματη βούρτσα — από τον έλεγχο ως την παράδοση.',
    facts: [['6', 'θέσεις'], ['≈ 60', 'λεπ. ανά αυτοκίνητο'], ['0', 'βούρτσες'], ['+01', 'lounge επάνω']],
    cases: [
      { name: 'Porsche 911 · κεραμικό', service: 'Πλύσιμο + κεραμικό', time: '1 ημέρα', note: 'Πλύσιμο σε δύο φάσεις, απορρύπανση, γυάλισμα ενός βήματος και κεραμικό 1 στρώση.' },
      { name: 'Range Rover · Signature', service: 'Πλύσιμο Signature', time: '3 ώρες', note: 'Αφαίρεση πίσσας και μεταλλικών ρύπων, βαθύς καθαρισμός εσωτερικού, προστατευτικό sealant.' },
      { name: 'Mercedes S · Premium', service: 'Πλύσιμο Premium', time: '90 λεπ.', note: 'Αμάξωμα, ζάντες και θόλοι, εσωτερικό, τζάμια μέσα και έξω, γρήγορο κερί.' },
    ],
    steps: [
      ['Έλεγχος και φωτογραφίες', 'Σας υποδεχόμαστε, καταγράφουμε την κατάσταση του αυτοκινήτου και σας στέλνουμε φωτογραφίες στο messenger.'],
      ['Ενεργός αφρός', 'Μαλακώνουμε τη βρωμιά χωρίς επαφή — καμία γρατζουνιά από άμμο.'],
      ['Πλύσιμο στο χέρι', 'Μέθοδος δύο κουβάδων και ξεχωριστή μικροΐνα για κάθε ζώνη.'],
      ['Στέγνωμα', 'Ζεστός αέρας και πετσέτες μικροϊνών — χωρίς σημάδια.'],
      ['Έλεγχος και παράδοση', 'Ο τεχνικός περνά τη λίστα ελέγχου και σας δίνει τα κλειδιά στο lounge.'],
    ],
    benefits: [
      ['Φωτογραφίες πριν και μετά', 'Καταγράφουμε την κατάσταση στην παραλαβή και μετά το πλύσιμο.'], ['Χωρίς βούρτσες', 'Μόνο χέρια, αφρός και μικροΐνες — το χρώμα μένει ανέπαφο.'],
      ['Η δική σας ώρα', 'Ραντεβού ανά ώρα, χωρίς ουρά στον δρόμο.'], ['Lounge', 'Καφές και Wi-Fi επάνω, όσο πλένουμε το αυτοκίνητο.'],
      ['Λίστα ελέγχου', 'Ο τεχνικός υπογράφει κάθε παράδοση.'], ['Δίκαιη τιμή', 'Κόστος μετά τον έλεγχο — χωρίς επιπλέον χρεώσεις στην πορεία.'],
    ],
  },
  'detailing-studio': {
    title: 'Studio detailing',
    lead: 'Υπόγειος όροφος για PPF, κεραμικό, φιμέ και tuning. Καθαρή ζώνη με ελεγχόμενο φωτισμό, όπου το αυτοκίνητο κατεβαίνει με ανελκυστήρα.',
    facts: [['PPF', 'μεμβράνη'], ['9H', 'κεραμικό'], ['1–4', 'ημέρες'], ['10', 'χρόνια εγγύηση']],
    cases: [
      { name: 'Porsche 911 · PPF Full', service: 'Πλήρης επένδυση PPF', time: '4 ημέρες', note: 'Αφαίρεση εμβλημάτων, αυτοεπουλούμενη μεμβράνη σε όλο το αμάξωμα, γύρισμα των άκρων.' },
      { name: 'BMW M5 · κεραμικό', service: 'Γυάλισμα + κεραμικό', time: '2 ημέρες', note: 'Γυάλισμα δύο βημάτων, απολίπανση, κεραμικό 2 στρώσεις, ζάντες και τζάμια.' },
      { name: 'Range Rover · φιμέ', service: 'Φιμέ + PPF φαναριών', time: '1 ημέρα', note: 'Θερμομονωτική μεμβράνη στο πίσω μέρος και προστασία φαναριών.' },
    ],
    steps: [
      ['Έλεγχος και μέτρηση', 'Εξετάζουμε το χρώμα στο φως, μετράμε το πάχος και συμφωνούμε το πλάνο.'],
      ['Απορρύπανση', 'Πηλός, καθαριστικά μετάλλου και πίσσας — η επιφάνεια από το μηδέν.'],
      ['Γυάλισμα', 'Αφαιρούμε ολογράμματα και μικρές γρατζουνιές πριν από την προστασία.'],
      ['Προστασία', 'PPF, κεραμικό ή φιμέ — σε καθαρή ζώνη χωρίς σκόνη.'],
      ['Έλεγχος και παράδοση', 'Έλεγχος σε διαφορετικό φωτισμό, κουπόνι εγγύησης, οδηγίες φροντίδας.'],
    ],
    benefits: [
      ['Καθαρή ζώνη', 'Ξεχωριστός όροφος χωρίς σκόνη και ρεύματα — η μεμβράνη μπαίνει χωρίς σωματίδια.'], ['Εγγύηση', 'Έως 10 χρόνια για PPF και πρόγραμμα συντήρησης κεραμικού.'],
      ['Φωτισμός', 'Ο φωτισμός ελέγχου δείχνει κάθε ατέλεια πριν και μετά.'], ['Αναφορά', 'Φωτογραφίες κάθε σταδίου στο messenger σας.'],
      ['Ανελκυστήρας', 'Το αυτοκίνητο κατεβαίνει στο −01 χωρίς περιττά χιλιόμετρα.'], ['Lounge', 'Μπορείτε να περιμένετε επάνω ή να το παραλάβετε αργότερα.'],
    ],
  },
  'lounge-showroom': {
    title: 'Lounge και showroom',
    lead: 'Όσο δουλεύουμε το αυτοκίνητο — καφές, ησυχία και θέα στους λόφους. Εδώ είναι και το showroom με συμβουλές για detailing και μεμβράνες.',
    facts: [['360°', 'πανόραμα'], ['Wi-Fi', 'χώρος εργασίας'], ['24', 'είδη καφέ και τσαγιού'], ['4', 'θέσεις στην αίθουσα συσκέψεων']],
    steps: [
      ['Παραδίδετε τα κλειδιά', 'Η παραλαβή στο 00 διαρκεί λίγα λεπτά — με φωτογραφίες και λίστα ελέγχου.'],
      ['Ανεβαίνετε', 'Ανελκυστήρας ή σκάλες — και είστε στο lounge στο +01.'],
      ['Χαλαρώνετε', 'Καφές, θέση εργασίας ή αίθουσα συσκέψεων — όπως σας βολεύει.'],
      ['Παρακολουθείτε', 'Φωτογραφίες κάθε σταδίου έρχονται στο messenger σας.'],
      ['Παραλαμβάνετε', 'Ο τεχνικός φέρνει τα κλειδιά και σας δείχνει το αποτέλεσμα.'],
    ],
    benefits: [
      ['Όχι στον δρόμο', 'Χωρίς σκαμπό δίπλα στο πλυντήριο — περιμένετε με θέα στους λόφους.'], ['Χώρος εργασίας', 'Ησυχία, Wi-Fi και φορτιστές, για να μη χάνετε χρόνο.'],
      ['Αίθουσα συσκέψεων', 'Μπορείτε να κάνετε μια συνάντηση όσο πλένεται το αυτοκίνητο.'], ['Συμβουλές', 'Επιλογή μεμβράνης και κεραμικού μέσα στο showroom.'],
      ['Παρουσιάσεις', 'Ιδιωτικές παρουσιάσεις αυτοκινήτων και βραδιές για πελάτες.'], ['Αναφορά online', 'Φωτογραφίες της διαδικασίας — στο κινητό σας.'],
    ],
  },
  'self-wash': {
    title: 'Αυτοεξυπηρέτηση',
    lead: 'Επαγγελματικά προϊόντα και εξοπλισμός — εσείς έχετε τον έλεγχο. Χωρίς ραντεβού, πληρωμή με κάρτα στη θέση.',
    facts: [['4', 'προγράμματα'], ['€ —', 'ανά λεπτό'], ['0', 'ραντεβού'], ['NFC', 'πληρωμή με κάρτα']],
    steps: [
      ['Μπαίνετε στη θέση', 'Η ελεύθερη θέση φαίνεται από τον δρόμο — χωρίς ραντεβού και ουρά.'],
      ['Πληρώνετε', 'Με κάρτα ή κινητό στο τερματικό της θέσης.'],
      ['Επιλέγετε πρόγραμμα', 'Αφρός, νερό, κερί ή όσμωση — αλλάζετε όποτε θέλετε.'],
      ['Πλένετε', 'Ο χρονομετρητής μετρά μόνο όσο λειτουργεί το πρόγραμμα.'],
      ['Τέλος', 'Όσμωση χωρίς σημάδια — και φεύγετε.'],
    ],
    benefits: [
      ['Χωρίς ραντεβού', 'Έρχεστε όποτε σας βολεύει.'], ['Επαγγελματικά προϊόντα', 'Τα ίδια με το πλύσιμο στο χέρι.'],
      ['Δίκαια λεπτά', 'Πληρώνετε μόνο όσο λειτουργεί το πρόγραμμα.'], ['Όσμωση', 'Τελικό ξέβγαλμα χωρίς σημάδια.'],
      ['Κάρτα', 'Πληρωμή στη θέση — χωρίς μάρκες.'], ['Βοήθεια δίπλα', 'Ο τεχνικός του πλυσίματος στο χέρι βοηθά αν χρειαστεί.'],
    ],
  },
};

const ukBlocks: DirBlocksCopy = {
  titleSuffix: 'VIK Cars, Лімасол',
  book: 'Записатися', pickPack: 'Обрати пакет',
  cases: { title: 'Кейси', before: 'До', after: 'Після', compare: 'Порівняти до і після', service: 'Послуга', time: 'Час', done: 'Що зробили', draft: '«До» імітоване фільтром — під кожен кейс знімемо справжні фото до і після', film: 'Відео проєкту', photos: 'Фото проєкту', prev: 'Попередні фото', next: 'Наступні фото', projectDraft: 'опис робіт уточнюється з клієнтом' },
  process: '<small>Процес</small> роботи',
  directions: { title: 'Чотири напрямки<br />одного сервісу', lead: 'Будівля працює як маршрут: авто заїжджає на мийку, за потреби опускається в студію, а ви піднімаєтеся в лаунж. Кожен поверх має свою команду, своє світло і свій стандарт якості — і один вхід для вас.', more: 'Детальніше' },
  journey: { title: '<small>Шлях</small> вашого авто', stations: [
    ['Огляд', 'Зустрічаємо, оглядаємо й фотографуємо авто'], ['Мийка', 'Ручна мийка на одному з 6 постів'],
    ['Лаунж', 'Поки авто миють — ви нагорі, в лаунжі'], ['Видача', 'Майстер перевіряє авто й передає вам'],
  ] },
  story: { lines: ['Перший на Кіпрі,', 'детейлінг <small>що</small> дарує', 'час'], cta: 'Як проходить візит', lead: 'Ручна мийка, детейлінг-студія і лаунж — в одній будівлі. Поки ви відпочиваєте нагорі, ваше авто проходить шлях від огляду до видачі.' },
  protect: { eyebrow: 'PPF · кераміка · тонування', lines: ['Захист <small>від</small>', 'кіпрського сонця,', '<small>солі і</small> пилу'], cta: 'Обрати захист' },
  quiz: { eyebrow: 'Квіз VIK', title: 'Яка програма догляду<br />потрібна вашому авто?', lead: 'Від мийки до PPF — чотири питання, тридцять секунд і готова рекомендація з ціною.', cta: 'Пройти квіз' },
  journal: { title: 'Журнал<br />VIK', lead: 'Поради з догляду, історії авто й новини комплексу', all: 'Запитати майстра', posts: [
    ['Як пережити кіпрське літо без вигорілого лаку', 'Поради'], ['PPF чи кераміка: що обрати для нового авто', 'Детейлінг'], ['VIK Cars відкривається в Лімасолі', 'Новини'],
  ] },
  footer: {
    tagline: 'Преміум-мийка<br />та детейлінг',
    cols: [
      ['Напрямки', [['00 · Ручна мийка', '/levels/car-wash/'], ['−01 · Детейлінг', '/levels/detailing-studio/'], ['+01 · Лаунж', '/levels/lounge-showroom/'], ['Самомийка', '/levels/self-wash/']]],
      ['Сервіс', [['Тарифи', '#pricing'], ['Відгуки', '#reviews'], ['Як нас знайти', '/contacts/']]],
    ],
    phone: 'Телефон', hours: 'Графік', daily: 'Щодня', address: 'Адреса', addressValue: 'Лімасол · маршрут ↗',
  },
};

const ruBlocks: DirBlocksCopy = {
  titleSuffix: 'VIK Cars, Лимасол',
  book: 'Записаться', pickPack: 'Выбрать пакет',
  cases: { title: 'Кейсы', before: 'До', after: 'После', compare: 'Сравнить до и после', service: 'Услуга', time: 'Время', done: 'Что сделали', draft: '«До» имитировано фильтром — под каждый кейс снимем настоящие фото до и после', film: 'Видео проекта', photos: 'Фото проекта', prev: 'Предыдущие фото', next: 'Следующие фото', projectDraft: 'описание работ уточняется у клиента' },
  process: '<small>Процесс</small> работы',
  directions: { title: 'Четыре направления<br />одного сервиса', lead: 'Здание работает как маршрут: авто заезжает на мойку, при необходимости опускается в студию, а вы поднимаетесь в лаунж. У каждого этажа своя команда, свой свет и свой стандарт качества — и один вход для вас.', more: 'Подробнее' },
  journey: { title: '<small>Путь</small> вашего авто', stations: [
    ['Осмотр', 'Встречаем, осматриваем и фотографируем авто'], ['Мойка', 'Ручная мойка на одном из 6 постов'],
    ['Лаунж', 'Пока авто моют — вы наверху, в лаунже'], ['Выдача', 'Мастер проверяет авто и передаёт вам'],
  ] },
  story: { lines: ['Первый на Кипре,', 'детейлинг, <small>что</small> дарит', 'время'], cta: 'Как проходит визит', lead: 'Ручная мойка, детейлинг-студия и лаунж — в одном здании. Пока вы отдыхаете наверху, ваше авто проходит путь от осмотра до выдачи.' },
  protect: { eyebrow: 'PPF · керамика · тонировка', lines: ['Защита <small>от</small>', 'кипрского солнца,', '<small>соли и</small> пыли'], cta: 'Выбрать защиту' },
  quiz: { eyebrow: 'Квиз VIK', title: 'Какая программа ухода<br />нужна вашему авто?', lead: 'От мойки до PPF — четыре вопроса, тридцать секунд и готовая рекомендация с ценой.', cta: 'Пройти квиз' },
  journal: { title: 'Журнал<br />VIK', lead: 'Советы по уходу, истории авто и новости комплекса', all: 'Спросить мастера', posts: [
    ['Как пережить кипрское лето без выгоревшего лака', 'Советы'], ['PPF или керамика: что выбрать для нового авто', 'Детейлинг'], ['VIK Cars открывается в Лимасоле', 'Новости'],
  ] },
  footer: {
    tagline: 'Премиум-мойка<br />и детейлинг',
    cols: [
      ['Направления', [['00 · Ручная мойка', '/levels/car-wash/'], ['−01 · Детейлинг', '/levels/detailing-studio/'], ['+01 · Лаунж', '/levels/lounge-showroom/'], ['Самомойка', '/levels/self-wash/']]],
      ['Сервис', [['Тарифы', '#pricing'], ['Отзывы', '#reviews'], ['Как нас найти', '#contacts']]],
    ],
    phone: 'Телефон', hours: 'График', daily: 'Ежедневно', address: 'Адрес', addressValue: 'Лимасол · маршрут ↗',
  },
};

const elBlocks: DirBlocksCopy = {
  titleSuffix: 'VIK Cars, Λεμεσός',
  book: 'Κλείστε ραντεβού', pickPack: 'Επιλέξτε πακέτο',
  cases: { title: 'Έργα', before: 'Πριν', after: 'Μετά', compare: 'Σύγκριση πριν και μετά', service: 'Υπηρεσία', time: 'Χρόνος', done: 'Τι κάναμε', draft: 'Το «πριν» είναι φίλτρο — για κάθε έργο θα τραβήξουμε πραγματικές φωτογραφίες πριν και μετά', film: 'Βίντεο του έργου', photos: 'Φωτογραφίες του έργου', prev: 'Προηγούμενες φωτογραφίες', next: 'Επόμενες φωτογραφίες', projectDraft: 'η περιγραφή των εργασιών θα επιβεβαιωθεί με τον πελάτη' },
  process: '<small>Η</small> διαδικασία',
  directions: { title: 'Τέσσερις κατευθύνσεις<br />μίας υπηρεσίας', lead: 'Το κτίριο λειτουργεί σαν διαδρομή: το αυτοκίνητο μπαίνει για πλύσιμο, αν χρειαστεί κατεβαίνει στο studio, κι εσείς ανεβαίνετε στο lounge. Κάθε όροφος έχει τη δική του ομάδα, το δικό του φως και το δικό του πρότυπο ποιότητας — και μία είσοδο για εσάς.', more: 'Περισσότερα' },
  journey: { title: '<small>Η</small> διαδρομή του αυτοκινήτου', stations: [
    ['Έλεγχος', 'Σας υποδεχόμαστε, ελέγχουμε και φωτογραφίζουμε το αυτοκίνητο'], ['Πλύσιμο', 'Πλύσιμο στο χέρι σε μία από τις 6 θέσεις'],
    ['Lounge', 'Όσο πλένεται το αυτοκίνητο — είστε επάνω, στο lounge'], ['Παράδοση', 'Ο τεχνικός ελέγχει το αυτοκίνητο και σας το παραδίδει'],
  ] },
  story: { lines: ['Το πρώτο στην Κύπρο,', 'detailing <small>που</small> χαρίζει', 'χρόνο'], cta: 'Πώς γίνεται η επίσκεψη', lead: 'Πλύσιμο στο χέρι, studio detailing και lounge — σε ένα κτίριο. Όσο ξεκουράζεστε επάνω, το αυτοκίνητό σας περνά από τον έλεγχο ως την παράδοση.' },
  protect: { eyebrow: 'PPF · κεραμικό · φιμέ', lines: ['Προστασία <small>από</small>', 'τον κυπριακό ήλιο,', '<small>αλάτι και</small> σκόνη'], cta: 'Επιλέξτε προστασία' },
  quiz: { eyebrow: 'Quiz VIK', title: 'Ποιο πρόγραμμα φροντίδας<br />χρειάζεται το αυτοκίνητό σας;', lead: 'Από το πλύσιμο ως το PPF — τέσσερις ερωτήσεις, τριάντα δευτερόλεπτα και έτοιμη πρόταση με τιμή.', cta: 'Κάντε το quiz' },
  journal: { title: 'Περιοδικό<br />VIK', lead: 'Συμβουλές φροντίδας, ιστορίες αυτοκινήτων και νέα του συγκροτήματος', all: 'Ρωτήστε τον τεχνικό', posts: [
    ['Πώς να περάσετε το κυπριακό καλοκαίρι χωρίς ξεθωριασμένο χρώμα', 'Συμβουλές'], ['PPF ή κεραμικό: τι να επιλέξετε για καινούργιο αυτοκίνητο', 'Detailing'], ['Το VIK Cars ανοίγει στη Λεμεσό', 'Νέα'],
  ] },
  footer: {
    tagline: 'Premium πλύσιμο<br />και detailing',
    cols: [
      ['Κατευθύνσεις', [['00 · Πλύσιμο στο χέρι', '/levels/car-wash/'], ['−01 · Detailing', '/levels/detailing-studio/'], ['+01 · Lounge', '/levels/lounge-showroom/'], ['Αυτοεξυπηρέτηση', '/levels/self-wash/']]],
      ['Υπηρεσίες', [['Τιμές', '#pricing'], ['Κριτικές', '#reviews'], ['Πώς θα μας βρείτε', '#contacts']]],
    ],
    phone: 'Τηλέφωνο', hours: 'Ωράριο', daily: 'Καθημερινά', address: 'Διεύθυνση', addressValue: 'Λεμεσός · διαδρομή ↗',
  },
};

const enDirs: Record<DirSlug, DirCopy> = {
  'car-wash': {
    title: 'Hand wash',
    lead: 'Six premium hand-wash bays. Foam, microfibre and no automatic brushes — from inspection to hand-over.',
    facts: [['6', 'bays'], ['≈ 60', 'min per car'], ['0', 'brushes'], ['+01', 'lounge upstairs']],
    cases: [
      { name: 'Porsche 911 · ceramic', service: 'Wash + ceramic', time: '1 day', note: 'Two-phase wash, decontamination, one-step polish and one layer of ceramic.' },
      { name: 'Range Rover · Signature', service: 'Signature hand wash', time: '3 h', note: 'Tar and iron removal, deep interior clean, protective sealant.' },
      { name: 'Mercedes S · Premium', service: 'Premium hand wash', time: '90 min', note: 'Body, wheels and arches, interior, glass inside and out, quick wax.' },
    ],
    steps: [
      ['Inspection and photos', 'We meet you, record the car’s condition and send the photos to your messenger.'],
      ['Active foam', 'We soften the dirt without contact — no scratches from sand.'],
      ['Hand wash', 'Two-bucket method and separate microfibre for every zone.'],
      ['Drying', 'Warm air and microfibre towels — no spots.'],
      ['Check and hand-over', 'The technician runs the checklist and hands you the keys in the lounge.'],
    ],
    benefits: [
      ['Before and after photos', 'We record the car at check-in and after the wash.'], ['No brushes', 'Only hands, foam and microfibre — the paint stays intact.'],
      ['Your own time', 'Booked by the hour, no queue in the street.'], ['Lounge', 'Coffee and Wi-Fi upstairs while we wash the car.'],
      ['Checklist', 'The technician signs every hand-over.'], ['Fair price', 'The price after inspection — no extras along the way.'],
    ],
  },
  'detailing-studio': {
    title: 'Detailing studio',
    lead: 'An underground floor for PPF, ceramic, tint and tuning. A clean zone with controlled light; the car comes down by lift.',
    facts: [['PPF', 'film'], ['9H', 'ceramic'], ['1–4', 'days'], ['10', 'years warranty']],
    cases: [
      { name: 'Porsche 911 · PPF Full', service: 'Full PPF wrap', time: '4 days', note: 'Badges removed, self-healing film over the whole body, edges wrapped.' },
      { name: 'BMW M5 · ceramic', service: 'Polish + ceramic', time: '2 days', note: 'Two-step polish, panel wipe, two layers of ceramic, wheels and glass.' },
      { name: 'Range Rover · tint', service: 'Tint + headlight PPF', time: '1 day', note: 'Heat-rejecting film on the rear windows and headlight protection.' },
    ],
    steps: [
      ['Inspection and measuring', 'We check the paint under light, measure its thickness and agree the plan.'],
      ['Decontamination', 'Clay, iron and tar removers — the surface back to zero.'],
      ['Polishing', 'We remove holograms and fine scratches before protecting.'],
      ['Protection', 'PPF, ceramic or tint — in a dust-free clean zone.'],
      ['Check and hand-over', 'Checked under different lights, warranty card, care instructions.'],
    ],
    benefits: [
      ['Clean zone', 'A separate floor with no dust or drafts — the film goes on without specks.'], ['Warranty', 'Up to 10 years on PPF and a ceramic maintenance schedule.'],
      ['Light', 'Inspection lighting shows every flaw before and after.'], ['Report', 'Photos of every stage in your messenger.'],
      ['Lift', 'The car goes down to −01 without extra miles.'], ['Lounge', 'Wait upstairs or pick the car up later.'],
    ],
  },
  'lounge-showroom': {
    title: 'Lounge & showroom',
    lead: 'While the car is in work — coffee, quiet and a view of the hills. The showroom is here too, with advice on detailing and films.',
    facts: [['360°', 'panorama'], ['Wi-Fi', 'work area'], ['24', 'kinds of coffee and tea'], ['4', 'seats in the meeting room']],
    steps: [
      ['Hand over the keys', 'Check-in at 00 takes a few minutes — with photos and a checklist.'],
      ['Go upstairs', 'Lift or stairs — and you’re in the lounge at +01.'],
      ['Relax', 'Coffee, a desk or the meeting room — as you like.'],
      ['Follow the work', 'Photos of every stage arrive in your messenger.'],
      ['Collect the car', 'The technician brings the keys and shows the result.'],
    ],
    benefits: [
      ['Not in the street', 'No stools next to the wash — you wait with a view of the hills.'], ['Work area', 'Quiet, Wi-Fi and chargers, so no time is lost.'],
      ['Meeting room', 'Hold a meeting while the car is being washed.'], ['Advice', 'Choose film and ceramic right in the showroom.'],
      ['Presentations', 'Private car viewings and evenings for clients.'], ['Online report', 'Photos of the process — on your phone.'],
    ],
  },
  'self-wash': {
    title: 'Self-service wash',
    lead: 'Professional products and equipment — you’re in control. No booking, pay by card right at the bay.',
    facts: [['4', 'programmes'], ['€ —', 'per minute'], ['0', 'bookings'], ['NFC', 'card payment']],
    steps: [
      ['Drive into a bay', 'A free bay is visible from the road — no booking, no queue.'],
      ['Pay', 'By card or phone at the bay terminal.'],
      ['Choose a programme', 'Foam, water, wax or osmosis — switch any time.'],
      ['Wash', 'The timer counts only while a programme runs.'],
      ['Finish', 'Osmosis rinse without spots — and you’re off.'],
    ],
    benefits: [
      ['No booking', 'Come whenever it suits you.'], ['Pro products', 'The same as in the hand wash.'],
      ['Fair minutes', 'You pay only while a programme runs.'], ['Osmosis', 'A final rinse without spots.'],
      ['Card', 'Pay at the bay — no tokens.'], ['Help nearby', 'A hand-wash technician will help if needed.'],
    ],
  },
};

const enBlocks: DirBlocksCopy = {
  titleSuffix: 'VIK Cars, Limassol',
  book: 'Book', pickPack: 'Choose a package',
  cases: { title: 'Cases', before: 'Before', after: 'After', compare: 'Compare before and after', service: 'Service', time: 'Time', done: 'What we did', draft: '“Before” is a filter mock-up — real before/after photos will be shot for every case', film: 'Project film', photos: 'Project photos', prev: 'Previous photos', next: 'Next photos', projectDraft: 'scope of work to be confirmed with the client' },
  process: '<small>How</small> we work',
  directions: { title: 'Four directions<br />of one service', lead: 'The building works like a route: the car drives into the wash, goes down to the studio if needed, and you go up to the lounge. Every floor has its own team, its own light and its own quality standard — and one entrance for you.', more: 'Learn more' },
  journey: { title: '<small>Your</small> car’s journey', stations: [
    ['Inspection', 'We meet you, inspect and photograph the car'], ['Wash', 'Hand wash in one of 6 bays'],
    ['Lounge', 'While the car is washed — you’re upstairs in the lounge'], ['Hand-over', 'The technician checks the car and hands it to you'],
  ] },
  story: { lines: ['First in Cyprus,', 'detailing <small>that</small> gives you', 'time'], cta: 'How a visit goes', lead: 'Hand wash, detailing studio and lounge — in one building. While you relax upstairs, your car goes from inspection to hand-over.' },
  protect: { eyebrow: 'PPF · ceramic · tint', lines: ['Protection <small>from</small>', 'the Cyprus sun,', '<small>salt and</small> dust'], cta: 'Choose protection' },
  quiz: { eyebrow: 'VIK quiz', title: 'Which care programme<br />does your car need?', lead: 'From a wash to PPF — four questions, thirty seconds and a ready recommendation.', cta: 'Take the quiz' },
  journal: { title: 'VIK<br />journal', lead: 'Care tips, car stories and news from the complex', all: 'Ask a technician', posts: [
    ['How to get through a Cyprus summer without faded paint', 'Tips'], ['PPF or ceramic: what to choose for a new car', 'Detailing'], ['VIK Cars opens in Limassol', 'News'],
  ] },
  footer: {
    tagline: 'Premium wash<br />and detailing',
    cols: [
      ['Directions', [['00 · Hand wash', '/levels/car-wash/'], ['−01 · Detailing', '/levels/detailing-studio/'], ['+01 · Lounge', '/levels/lounge-showroom/'], ['Self-service', '/levels/self-wash/']]],
      ['Service', [['Prices', '#pricing'], ['Reviews', '#reviews'], ['How to find us', '#contacts']]],
    ],
    phone: 'Phone', hours: 'Hours', daily: 'Daily', address: 'Address', addressValue: 'Limassol · directions ↗',
  },
};

export const dirCopy: Record<Locale, Record<DirSlug, DirCopy>> = { uk: ukDirs, ru: ruDirs, el: elDirs, en: enDirs };
export const dirBlocksCopy: Record<Locale, DirBlocksCopy> = { uk: ukBlocks, ru: ruBlocks, el: elBlocks, en: enBlocks };

/** Real projects shown in the cases block (media: config/cases.ts). What was done is read off the photos — a DRAFT
 *  until the client confirms it. */
export const caseProjects: Record<Locale, { urus: { name: string; service: string; time: string; note: string } }> = {
  uk: { urus: { name: 'Lamborghini Urus', service: 'Плівка, карбон, тюнінг', time: '—', note: 'Графітова сатинова плівка, карбоновий капот і обвіс, помаранчеві акценти на решітках, сплітері й дифузорі, чорні диски.' } },
  ru: { urus: { name: 'Lamborghini Urus', service: 'Плёнка, карбон, тюнинг', time: '—', note: 'Графитовая сатиновая плёнка, карбоновый капот и обвес, оранжевые акценты на решётках, сплиттере и диффузоре, чёрные диски.' } },
  el: { urus: { name: 'Lamborghini Urus', service: 'Μεμβράνη, carbon, tuning', time: '—', note: 'Σατινέ μεμβράνη γραφίτη, καπό και body kit από carbon, πορτοκαλί λεπτομέρειες στις γρίλιες, το splitter και τον διαχύτη, μαύρες ζάντες.' } },
  en: { urus: { name: 'Lamborghini Urus', service: 'Film, carbon, tuning', time: '—', note: 'Graphite satin wrap, carbon bonnet and body kit, orange accents on the grilles, splitter and diffuser, black wheels.' } },
};

/** Quiz pop-up (blocks/Quiz.astro): four questions → one package from the tariffs (sections.ts → tariffs.sets).
 *  Each option carries a key the scoring in Quiz.astro reads; `results` explain each pick. */
export type QuizPick = 'express' | 'premium' | 'signature' | 'ceramic' | 'ppfFront' | 'ppfFull';
export interface QuizCopy {
  step: string;            // "{n} з {total}"
  back: string; restart: string; close: string;
  questions: { q: string; options: [key: string, label: string][] }[];
  resultEyebrow: string; price: string; afterInspection: string; book: string; ask: string;
  results: Record<QuizPick, string>;
}
const quizUk: QuizCopy = {
  step: 'Питання {n} з {total}', back: 'Назад', restart: 'Пройти ще раз', close: 'Закрити',
  questions: [
    { q: 'Що потрібно вашому авто?', options: [['wash', 'Чисто помити'], ['protect', 'Захистити кузов'], ['refresh', 'Повернути блиск'], ['unsure', 'Не знаю — порадьте']] },
    { q: 'Яке авто за віком?', options: [['new', 'Нове, до року'], ['mid', '1–4 роки'], ['old', 'Старше 4 років']] },
    { q: 'Де авто проводить більшість часу?', options: [['city', 'Місто й паркінг'], ['road', 'Траса, пісок, гравій'], ['sun', 'Під сонцем на вулиці']] },
    { q: 'Скільки часу авто може побути в нас?', options: [['hours', 'Кілька годин'], ['days', '1–2 дні'], ['week', 'Скільки потрібно']] },
  ],
  resultEyebrow: 'Ваша програма', price: 'Ціна', afterInspection: 'після огляду', book: 'Записатися з цим пакетом', ask: 'Запитати в WhatsApp',
  results: {
    express: 'Швидка ручна мийка між поїздками — авто чисте, а ви вже за годину в дорозі.',
    premium: 'Мийка з салоном і склом — оптимально для міського авто, яке часто стоїть на паркінгу.',
    signature: 'Глибоке очищення кузова й салону з захисним сілантом — коли авто давно не бачило мийки.',
    ceramic: 'Полірування й кераміка повернуть блиск і захистять лак від кіпрського сонця та солі.',
    ppfFront: 'Плівка на капот, бампер, фари й дзеркала — саме вони першими ловлять пісок і камінці з траси.',
    ppfFull: 'Повне оклеювання PPF — для нового авто, щоб лак залишився заводським на роки.',
  },
};
const quizRu: QuizCopy = {
  step: 'Вопрос {n} из {total}', back: 'Назад', restart: 'Пройти ещё раз', close: 'Закрыть',
  questions: [
    { q: 'Что нужно вашему авто?', options: [['wash', 'Чисто помыть'], ['protect', 'Защитить кузов'], ['refresh', 'Вернуть блеск'], ['unsure', 'Не знаю — посоветуйте']] },
    { q: 'Какое авто по возрасту?', options: [['new', 'Новое, до года'], ['mid', '1–4 года'], ['old', 'Старше 4 лет']] },
    { q: 'Где авто проводит большую часть времени?', options: [['city', 'Город и паркинг'], ['road', 'Трасса, песок, гравий'], ['sun', 'Под солнцем на улице']] },
    { q: 'Сколько времени авто может побыть у нас?', options: [['hours', 'Несколько часов'], ['days', '1–2 дня'], ['week', 'Сколько нужно']] },
  ],
  resultEyebrow: 'Ваша программа', price: 'Цена', afterInspection: 'после осмотра', book: 'Записаться с этим пакетом', ask: 'Спросить в WhatsApp',
  results: {
    express: 'Быстрая ручная мойка между поездками — авто чистое, а вы уже через час в пути.',
    premium: 'Мойка с салоном и стёклами — оптимально для городского авто, которое часто стоит на паркинге.',
    signature: 'Глубокая очистка кузова и салона с защитным силантом — когда авто давно не видело мойки.',
    ceramic: 'Полировка и керамика вернут блеск и защитят лак от кипрского солнца и соли.',
    ppfFront: 'Плёнка на капот, бампер, фары и зеркала — именно они первыми ловят песок и камни с трассы.',
    ppfFull: 'Полная оклейка PPF — для нового авто, чтобы лак остался заводским на годы.',
  },
};
const quizEl: QuizCopy = {
  step: 'Ερώτηση {n} από {total}', back: 'Πίσω', restart: 'Ξανά από την αρχή', close: 'Κλείσιμο',
  questions: [
    { q: 'Τι χρειάζεται το αυτοκίνητό σας;', options: [['wash', 'Ένα καλό πλύσιμο'], ['protect', 'Προστασία αμαξώματος'], ['refresh', 'Να ξαναλάμψει'], ['unsure', 'Δεν ξέρω — προτείνετε']] },
    { q: 'Πόσο παλιό είναι το αυτοκίνητο;', options: [['new', 'Καινούργιο, έως 1 έτος'], ['mid', '1–4 έτη'], ['old', 'Πάνω από 4 έτη']] },
    { q: 'Πού περνά τον περισσότερο χρόνο;', options: [['city', 'Πόλη και πάρκινγκ'], ['road', 'Αυτοκινητόδρομος, άμμος, χαλίκι'], ['sun', 'Στον ήλιο, έξω']] },
    { q: 'Πόσο χρόνο μπορεί να μείνει σε εμάς;', options: [['hours', 'Λίγες ώρες'], ['days', '1–2 ημέρες'], ['week', 'Όσο χρειάζεται']] },
  ],
  resultEyebrow: 'Το πρόγραμμά σας', price: 'Τιμή', afterInspection: 'μετά τον έλεγχο', book: 'Ραντεβού με αυτό το πακέτο', ask: 'Ρωτήστε στο WhatsApp',
  results: {
    express: 'Γρήγορο πλύσιμο στο χέρι ανάμεσα στις διαδρομές — καθαρό αυτοκίνητο και σε μία ώρα είστε στον δρόμο.',
    premium: 'Πλύσιμο με εσωτερικό και τζάμια — ιδανικό για αυτοκίνητο πόλης που μένει συχνά στο πάρκινγκ.',
    signature: 'Βαθύς καθαρισμός αμαξώματος και εσωτερικού με προστατευτικό sealant — όταν έχει καιρό να πλυθεί.',
    ceramic: 'Γυάλισμα και κεραμικό επαναφέρουν τη λάμψη και προστατεύουν το χρώμα από τον ήλιο και το αλάτι.',
    ppfFront: 'Μεμβράνη σε καπό, προφυλακτήρα, φανάρια και καθρέφτες — αυτά δέχονται πρώτα την άμμο και τις πέτρες.',
    ppfFull: 'Πλήρης επένδυση PPF — για καινούργιο αυτοκίνητο, ώστε το χρώμα να μείνει εργοστασιακό για χρόνια.',
  },
};
const quizEn: QuizCopy = {
  step: 'Question {n} of {total}', back: 'Back', restart: 'Start again', close: 'Close',
  questions: [
    { q: 'What does your car need?', options: [['wash', 'A proper wash'], ['protect', 'Protect the body'], ['refresh', 'Bring back the shine'], ['unsure', 'Not sure — advise me']] },
    { q: 'How old is the car?', options: [['new', 'New, under a year'], ['mid', '1–4 years'], ['old', 'Over 4 years']] },
    { q: 'Where does it spend most of its time?', options: [['city', 'City and parking'], ['road', 'Highway, sand, gravel'], ['sun', 'Outside in the sun']] },
    { q: 'How long can the car stay with us?', options: [['hours', 'A few hours'], ['days', '1–2 days'], ['week', 'As long as it takes']] },
  ],
  resultEyebrow: 'Your programme', price: 'Price', afterInspection: 'after inspection', book: 'Book this package', ask: 'Ask on WhatsApp',
  results: {
    express: 'A quick hand wash between trips — a clean car and you’re back on the road within the hour.',
    premium: 'A wash with interior and glass — just right for a city car that spends a lot of time parked.',
    signature: 'A deep clean of body and interior with a protective sealant — for a car that hasn’t seen a wash in a while.',
    ceramic: 'Polishing and ceramic bring back the shine and protect the paint from the Cyprus sun and salt.',
    ppfFront: 'Film on the bonnet, bumper, lights and mirrors — the parts that catch sand and stones on the highway first.',
    ppfFull: 'A full PPF wrap — for a new car, so the paint stays factory-fresh for years.',
  },
};
export const quizCopy: Record<Locale, QuizCopy> = { uk: quizUk, ru: quizRu, el: quizEl, en: quizEn };

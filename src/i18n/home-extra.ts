import type { Locale } from './ui';

/**
 * Copy for the client's home-page edits of 2026-12-17 (UA source; RU/EL/EN working translations):
 * the wash tariffs and the club card, the simplified «Запис» pop-up, the self-wash strip, the detailing tiles and the
 * legal line of the footer. Wash programmes, car classes and the annual club card: the client's price lists of
 * 2026-12-18 («Прайс-лист программ мойки VIK V.4», «Годовые клубные абонементы VIK»).
 * What the client has not sent yet (company name, VAT) is marked as draft.
 */
export interface HomeExtraCopy {
  wash: { packs: [name: string, included: string[]][]; subs: [string, string] };
  sizes: { label: string; hint: [string, string, string] };   // S · M · Prestige
  mode: { label: string; once: string; club: string };
  /** the annual club card: one card, priced by the car class */
  club: { name: string; term: string; perYear: string; list: string[] };
  /** the line under the tickets (quality standard) */
  note: string;
  booking: { title: string; kind: string; kinds: [wash: string, studio: string, card: string]; addComment: string };
  strip: { line: string; more: string };
  /** kicker: the block's name over its heading, so the reel reads as detailing (client, 2026-12-19) */
  detailing: { kicker: string; tiles: [name: string, text: string][]; more: string };
  legal: { company: string; vat: string; privacy: string; cookies: string; draft: string; pageDraft: string; back: string };
}

const uk: HomeExtraCopy = {
  wash: { packs: [
    ['VIK Essential', ['Дві фази: піна, витримка й ручна мийка кузова', 'Колеса й ополіскування водою після осмосу', 'Безконтактна турбосушка кузова й прорізів', 'Скло без розводів, пилосос, торнадор, вологе протирання']],
    ['VIK Signature', ['Усе з VIK Essential', 'Третя фаза — віск', 'Глибоке очищення дисків', 'Мийка салону з хімією й ароматизація']],
  ], subs: ['базовий двофазний догляд', 'фірмовий розширений догляд'] },
  sizes: { label: 'Клас авто', hint: ['до 4,25 м · міські авто, хетчбеки, купе', '4,25–5,05 м · седани, універсали, кросовери', 'від €100 000 або понад 5,1 м · позашляховики, спорткари'] },
  mode: { label: 'Формат', once: 'Разова мийка', club: 'Клубна карта' },
  club: { name: 'Річний абонемент', term: '12 місяців', perYear: 'на рік', list: ['Безліміт VIK Essential — раз на день, за записом', 'Безліміт на постах самомийки — раз на день', '−10% у ресторані Azura, Limassol Marina', 'Закріплюється за номером авто'] },
  note: 'Після кожної програми — фінальне приймання начальником зміни з фотозвітом',
  booking: { title: 'Запис', kind: 'Що вас цікавить', kinds: ['Мийка', 'Детейлінг', 'Клубна карта'], addComment: 'Додати коментар' },
  strip: { line: 'Самомийка: 5 хвилин — і ви на дорозі', more: 'Детальніше' },
  detailing: { kicker: 'Детейлінг-студія', tiles: [
    ['PPF', 'Плівка від сколів і подряпин'],
    ['Кераміка', 'Глибокий блиск і захист лаку'],
    ['Полірування', 'Без «павутинки» й голограм'],
    ['Тонування', 'Прохолода й приватність у салоні'],
    ['Тюнінг', 'Карбон, плівка, деталі'],
  ], more: 'Детейлінг-студія' },
  legal: { company: 'Назва компанії', vat: 'VAT', privacy: 'Політика конфіденційності', cookies: 'Політика cookie', draft: 'назву компанії й VAT уточнимо', pageDraft: 'Текст політики підготуємо перед запуском сайту.', back: 'На головну' },
};

const ru: HomeExtraCopy = {
  wash: { packs: [
    ['VIK Essential', ['Две фазы: пена, выдержка и ручная мойка кузова', 'Колёса и ополаскивание водой после осмоса', 'Бесконтактная турбосушка кузова и проёмов', 'Стёкла без разводов, пылесос, торнадор, влажная протирка']],
    ['VIK Signature', ['Всё из VIK Essential', 'Третья фаза — воск', 'Глубокая очистка дисков', 'Мойка салона с химией и ароматизация']],
  ], subs: ['базовый двухфазный уход', 'фирменный расширенный уход'] },
  sizes: { label: 'Класс авто', hint: ['до 4,25 м · городские авто, хэтчбеки, купе', '4,25–5,05 м · седаны, универсалы, кроссоверы', 'от €100 000 или больше 5,1 м · внедорожники, спорткары'] },
  mode: { label: 'Формат', once: 'Разовая мойка', club: 'Клубная карта' },
  club: { name: 'Годовой абонемент', term: '12 месяцев', perYear: 'в год', list: ['Безлимит VIK Essential — раз в день, по записи', 'Безлимит на постах самомойки — раз в день', '−10% в ресторане Azura, Limassol Marina', 'Закрепляется за номером авто'] },
  note: 'После каждой программы — финальная приёмка начальником смены с фотоотчётом',
  booking: { title: 'Запись', kind: 'Что вас интересует', kinds: ['Мойка', 'Детейлинг', 'Клубная карта'], addComment: 'Добавить комментарий' },
  strip: { line: 'Самомойка: 5 минут — и вы в пути', more: 'Подробнее' },
  detailing: { kicker: 'Детейлинг-студия', tiles: [
    ['PPF', 'Плёнка от сколов и царапин'],
    ['Керамика', 'Глубокий блеск и защита лака'],
    ['Полировка', 'Без «паутинки» и голограмм'],
    ['Тонировка', 'Прохлада и приватность в салоне'],
    ['Тюнинг', 'Карбон, плёнка, детали'],
  ], more: 'Детейлинг-студия' },
  legal: { company: 'Название компании', vat: 'VAT', privacy: 'Политика конфиденциальности', cookies: 'Политика cookie', draft: 'название компании и VAT уточним', pageDraft: 'Текст политики подготовим перед запуском сайта.', back: 'На главную' },
};

const el: HomeExtraCopy = {
  wash: { packs: [
    ['VIK Essential', ['Δύο φάσεις: αφρός, αναμονή και πλύσιμο αμαξώματος στο χέρι', 'Τροχοί και ξέβγαλμα με νερό όσμωσης', 'Στέγνωμα αμαξώματος και ανοιγμάτων χωρίς επαφή', 'Τζάμια χωρίς σημάδια, σκούπισμα, tornador, υγρό σκούπισμα']],
    ['VIK Signature', ['Όλα του VIK Essential', 'Τρίτη φάση — κερί', 'Βαθύς καθαρισμός ζαντών', 'Πλύσιμο εσωτερικού με χημικά και άρωμα']],
  ], subs: ['βασική φροντίδα δύο φάσεων', 'εκτεταμένη φροντίδα με την υπογραφή VIK'] },
  sizes: { label: 'Κατηγορία αυτοκινήτου', hint: ['έως 4,25 μ · μικρά, hatchback, κουπέ', '4,25–5,05 μ · sedan, station wagon, crossover', 'από €100.000 ή πάνω από 5,1 μ · SUV, σπορ'] },
  mode: { label: 'Μορφή', once: 'Μεμονωμένο πλύσιμο', club: 'Κάρτα μέλους' },
  club: { name: 'Ετήσια συνδρομή', term: '12 μήνες', perYear: 'τον χρόνο', list: ['Απεριόριστο VIK Essential — μία φορά τη μέρα, με ραντεβού', 'Απεριόριστα στα self-service πόστα — μία φορά τη μέρα', '−10% στο εστιατόριο Azura, Limassol Marina', 'Συνδέεται με τον αριθμό κυκλοφορίας'] },
  note: 'Μετά από κάθε πρόγραμμα — τελικός έλεγχος από τον υπεύθυνο βάρδιας με φωτογραφίες',
  booking: { title: 'Ραντεβού', kind: 'Τι σας ενδιαφέρει', kinds: ['Πλύσιμο', 'Detailing', 'Κάρτα μέλους'], addComment: 'Προσθήκη σχολίου' },
  strip: { line: 'Self-service: 5 λεπτά και είστε στον δρόμο', more: 'Περισσότερα' },
  detailing: { kicker: 'Detailing studio', tiles: [
    ['PPF', 'Μεμβράνη κατά των χτυπημάτων και γρατζουνιών'],
    ['Κεραμικό', 'Βαθιά γυαλάδα και προστασία βαφής'],
    ['Γυάλισμα', 'Χωρίς γρατζουνιές και ολογράμματα'],
    ['Φιμέ', 'Δροσιά και ιδιωτικότητα στην καμπίνα'],
    ['Tuning', 'Carbon, μεμβράνη, εξαρτήματα'],
  ], more: 'Στούντιο detailing' },
  legal: { company: 'Επωνυμία εταιρείας', vat: 'ΑΦΜ (VAT)', privacy: 'Πολιτική απορρήτου', cookies: 'Πολιτική cookies', draft: 'η επωνυμία και το VAT θα συμπληρωθούν', pageDraft: 'Το κείμενο της πολιτικής θα ετοιμαστεί πριν από την έναρξη του ιστότοπου.', back: 'Αρχική' },
};

const en: HomeExtraCopy = {
  wash: { packs: [
    ['VIK Essential', ['Two phases: foam, dwell and a hand body wash', 'Wheels and a rinse with osmosis water', 'Touch-free turbo drying of the body and openings', 'Streak-free glass, vacuum, tornador and a damp wipe']],
    ['VIK Signature', ['Everything in VIK Essential', 'A third phase — wax', 'Deep wheel cleaning', 'Interior wash with products and a fragrance']],
  ], subs: ['essential two-phase care', 'our signature extended care'] },
  sizes: { label: 'Car class', hint: ['up to 4.25 m · city cars, hatchbacks, coupés', '4.25–5.05 m · saloons, estates, crossovers', 'from €100,000 or over 5.1 m · SUVs, sports cars'] },
  mode: { label: 'Format', once: 'Single wash', club: 'Club card' },
  club: { name: 'Annual membership', term: '12 months', perYear: 'a year', list: ['Unlimited VIK Essential — once a day, by booking', 'Unlimited self-service bays — once a day', '−10% at Azura restaurant, Limassol Marina', 'Tied to your number plate'] },
  note: 'After every programme the shift manager signs the car off with a photo report',
  booking: { title: 'Booking', kind: 'What are you interested in', kinds: ['Wash', 'Detailing', 'Club card'], addComment: 'Add a comment' },
  strip: { line: 'Self-service wash: 5 minutes and you are on your way', more: 'Learn more' },
  detailing: { kicker: 'Detailing studio', tiles: [
    ['PPF', 'Film against chips and scratches'],
    ['Ceramic', 'Deep gloss and paint protection'],
    ['Polishing', 'No swirls or holograms'],
    ['Tint', 'A cooler, more private cabin'],
    ['Tuning', 'Carbon, wraps, parts'],
  ], more: 'Detailing studio' },
  legal: { company: 'Company name', vat: 'VAT', privacy: 'Privacy policy', cookies: 'Cookie policy', draft: 'company name and VAT to be confirmed', pageDraft: 'The policy text will be ready before the site launches.', back: 'Home' },
};

export const homeExtra: Record<Locale, HomeExtraCopy> = { uk, ru, el, en };

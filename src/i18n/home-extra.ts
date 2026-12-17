import type { Locale } from './ui';

/**
 * Copy for the client's home-page edits of 2026-12-17 (UA source; RU/EL/EN working translations):
 * the wash tariffs (Classic / Classic Plus by car size) and the club cards, the simplified «Запис» pop-up,
 * the self-wash strip, the detailing tiles and the legal line of the footer.
 * What the client has not sent yet (what each tariff includes, the card terms, company name, VAT) is marked as draft.
 */
export interface HomeExtraCopy {
  wash: { packs: [name: string, included: string[]][] };
  sizes: { label: string; hint: [string, string, string] };   // S · M · L
  mode: { label: string; once: string; club: string };
  cards: { name: string; packs: [string, string, string]; terms: string; soon: string };
  draft: string;
  booking: { title: string; kind: string; kinds: [wash: string, studio: string, card: string]; addComment: string };
  strip: { line: string; more: string };
  detailing: { tiles: [name: string, text: string][]; more: string };
  legal: { company: string; vat: string; privacy: string; cookies: string; draft: string; pageDraft: string; back: string };
}

const uk: HomeExtraCopy = {
  wash: { packs: [
    ['Classic', ['Двофазна мийка кузова', 'Диски й арки', 'Сушіння мікрофіброю', 'Пилосос салону']],
    ['Classic Plus', ['Все з Classic', 'Пластик і скло в салоні', 'Чорніння гуми', 'Швидкий віск']],
  ] },
  sizes: { label: 'Розмір авто', hint: ['седан, хетчбек', 'кросовер, універсал', 'позашляховик, мінівен'] },
  mode: { label: 'Формат', once: 'Разова мийка', club: 'Клубна карта' },
  cards: { name: 'Клубна карта', packs: ['Silver', 'Gold', 'Black'], terms: 'Умови карти', soon: 'незабаром' },
  draft: 'склад тарифів і умови карт уточнюються',
  booking: { title: 'Запис', kind: 'Що вас цікавить', kinds: ['Мийка', 'Детейлінг', 'Клубна карта'], addComment: 'Додати коментар' },
  strip: { line: 'Самомийка: 5 хвилин — і ви на дорозі', more: 'Детальніше' },
  detailing: { tiles: [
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
    ['Classic', ['Двухфазная мойка кузова', 'Диски и арки', 'Сушка микрофиброй', 'Пылесос салона']],
    ['Classic Plus', ['Всё из Classic', 'Пластик и стёкла в салоне', 'Чернение резины', 'Быстрый воск']],
  ] },
  sizes: { label: 'Размер авто', hint: ['седан, хэтчбек', 'кроссовер, универсал', 'внедорожник, минивэн'] },
  mode: { label: 'Формат', once: 'Разовая мойка', club: 'Клубная карта' },
  cards: { name: 'Клубная карта', packs: ['Silver', 'Gold', 'Black'], terms: 'Условия карты', soon: 'скоро' },
  draft: 'состав тарифов и условия карт уточняются',
  booking: { title: 'Запись', kind: 'Что вас интересует', kinds: ['Мойка', 'Детейлинг', 'Клубная карта'], addComment: 'Добавить комментарий' },
  strip: { line: 'Самомойка: 5 минут — и вы в пути', more: 'Подробнее' },
  detailing: { tiles: [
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
    ['Classic', ['Πλύσιμο αμαξώματος σε δύο φάσεις', 'Ζάντες και θόλοι', 'Στέγνωμα με μικροΐνες', 'Σκούπισμα εσωτερικού']],
    ['Classic Plus', ['Όλα του Classic', 'Πλαστικά και τζάμια εσωτερικά', 'Γυάλισμα ελαστικών', 'Γρήγορο κερί']],
  ] },
  sizes: { label: 'Μέγεθος αυτοκινήτου', hint: ['sedan, hatchback', 'crossover, station wagon', 'SUV, minivan'] },
  mode: { label: 'Μορφή', once: 'Μεμονωμένο πλύσιμο', club: 'Κάρτα μέλους' },
  cards: { name: 'Κάρτα μέλους', packs: ['Silver', 'Gold', 'Black'], terms: 'Όροι κάρτας', soon: 'σύντομα' },
  draft: 'το περιεχόμενο των πακέτων και οι όροι των καρτών θα οριστικοποιηθούν',
  booking: { title: 'Ραντεβού', kind: 'Τι σας ενδιαφέρει', kinds: ['Πλύσιμο', 'Detailing', 'Κάρτα μέλους'], addComment: 'Προσθήκη σχολίου' },
  strip: { line: 'Self-service: 5 λεπτά και είστε στον δρόμο', more: 'Περισσότερα' },
  detailing: { tiles: [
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
    ['Classic', ['Two-phase body wash', 'Wheels and arches', 'Microfibre drying', 'Interior vacuum']],
    ['Classic Plus', ['Everything in Classic', 'Interior trim and glass', 'Tyre shine', 'Quick wax']],
  ] },
  sizes: { label: 'Car size', hint: ['saloon, hatchback', 'crossover, estate', 'SUV, minivan'] },
  mode: { label: 'Format', once: 'Single wash', club: 'Club card' },
  cards: { name: 'Club card', packs: ['Silver', 'Gold', 'Black'], terms: 'Card terms', soon: 'coming soon' },
  draft: 'what each tariff includes and the card terms are to be confirmed',
  booking: { title: 'Booking', kind: 'What are you interested in', kinds: ['Wash', 'Detailing', 'Club card'], addComment: 'Add a comment' },
  strip: { line: 'Self-service wash: 5 minutes and you are on your way', more: 'Learn more' },
  detailing: { tiles: [
    ['PPF', 'Film against chips and scratches'],
    ['Ceramic', 'Deep gloss and paint protection'],
    ['Polishing', 'No swirls or holograms'],
    ['Tint', 'A cooler, more private cabin'],
    ['Tuning', 'Carbon, wraps, parts'],
  ], more: 'Detailing studio' },
  legal: { company: 'Company name', vat: 'VAT', privacy: 'Privacy policy', cookies: 'Cookie policy', draft: 'company name and VAT to be confirmed', pageDraft: 'The policy text will be ready before the site launches.', back: 'Home' },
};

export const homeExtra: Record<Locale, HomeExtraCopy> = { uk, ru, el, en };

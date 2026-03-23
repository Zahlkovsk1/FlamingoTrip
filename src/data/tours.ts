export interface LocalizedString {
  ru: string;
  en: string;
}

export interface LocalizedArray {
  ru: string[];
  en: string[];
}

export interface Tour {
  slug: string;
  title: LocalizedString;
  country: LocalizedString;
  price: string;
  nights: LocalizedString;
  days: LocalizedString;
  image: string;
  description: LocalizedString;
  included: LocalizedArray;
  hotels: LocalizedArray;
  route?: LocalizedArray;
  extras?: LocalizedArray;
  category: "foreign";
}

export const tours: Tour[] = [
  {
    slug: "bodrum-turkey",
    title: { ru: "Бодрум, Турция", en: "Bodrum, Turkey" },
    country: { ru: "Турция", en: "Turkey" },
    price: "от 632$ / from $632",
    nights: { ru: "7 ночей", en: "7 nights" },
    days: { ru: "8 дней", en: "8 days" },
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    description: {
      ru: "Бронируйте туры в Бодрум с перелетом через Измир. Рейс Ташкент-Измир + трансфер до Бодрума. Максимальная экономия и отдых мечты гарантированы.",
      en: "Book tours to Bodrum with a flight via Izmir. Tashkent-Izmir flight + transfer to Bodrum. Maximum savings and a dream vacation guaranteed.",
    },
    included: {
      ru: [
        "Авиаперелет Ташкент-Измир-Ташкент (а/к Fly One)",
        "Проживание",
        "Трансферы",
        "Медицинская страховка",
      ],
      en: [
        "Flight Tashkent-Izmir-Tashkent (Fly One airlines)",
        "Accommodation",
        "Transfers",
        "Medical insurance",
      ],
    },
    hotels: {
      ru: [
        "SIESTA BEACH HOTEL 3*",
        "ROSEIRA BEACH RESORT 4*",
        "BENDIS BEACH HOTEL 4*",
        "CINAR BOUTIQUE HOTEL Boutique",
        "CACTUS FLEUR BEACH CLUB 4*",
        "MY ELLA BODRUM RESORT & SPA 5*",
        "MANDARIN RESORT 5*",
        "LA QUINTA BY WYNDHAM BODRUM 5*",
        "DELTA HOTEL BY MARRIOTT BODRUM 5*",
        "YASMIN BODRUM RESORT 5*",
        "KEFALUKA RESORT 5*",
        "BAIA BODRUM 5*",
      ],
      en: [
        "SIESTA BEACH HOTEL 3*",
        "ROSEIRA BEACH RESORT 4*",
        "BENDIS BEACH HOTEL 4*",
        "CINAR BOUTIQUE HOTEL Boutique",
        "CACTUS FLEUR BEACH CLUB 4*",
        "MY ELLA BODRUM RESORT & SPA 5*",
        "MANDARIN RESORT 5*",
        "LA QUINTA BY WYNDHAM BODRUM 5*",
        "DELTA HOTEL BY MARRIOTT BODRUM 5*",
        "YASMIN BODRUM RESORT 5*",
        "KEFALUKA RESORT 5*",
        "BAIA BODRUM 5*",
      ],
    },
    category: "foreign",
  },
  {
    slug: "wonders-of-turkey",
    title: { ru: "Чудеса Турции", en: "Wonders of Turkey" },
    country: { ru: "Турция", en: "Turkey" },
    price: "от 732$ / from $732",
    nights: { ru: "7 ночей", en: "7 nights" },
    days: { ru: "8 дней", en: "8 days" },
    image:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80",
    description: {
      ru: "Экскурсионный тур «Чудеса Турции» — вас ждут море эмоций и незабываемые впечатления. Возможность посетить самые красивые города Турции — и всё это за одну поездку.",
      en: "Excursion tour 'Wonders of Turkey' — an ocean of emotions and unforgettable impressions await you. An opportunity to visit the most beautiful cities of Turkey in one trip.",
    },
    included: {
      ru: [
        "Авиаперелет Ташкент-Стамбул-Ташкент (а/к Centrum Air)",
        "Трансферы по всему маршруту",
        "Питание HB во всех городах и BB в Стамбуле",
        "Проживание",
        "Медицинская страховка",
        "Обзорные экскурсии",
      ],
      en: [
        "Flight Tashkent-Istanbul-Tashkent (Centrum Air)",
        "Transfers throughout the route",
        "HB meals in all cities and BB in Istanbul",
        "Accommodation",
        "Medical insurance",
        "Sightseeing tours",
      ],
    },
    route: {
      ru: [
        "Стамбул — 2 ночи",
        "Каппадокия — 2 ночи",
        "Памуккале — 2 ночи",
        "Стамбул — 1 ночь",
      ],
      en: [
        "Istanbul — 2 nights",
        "Cappadocia — 2 nights",
        "Pamukkale — 2 nights",
        "Istanbul — 1 night",
      ],
    },
    hotels: { ru: [], en: [] },
    category: "foreign",
  },
  {
    slug: "borjomi-georgia",
    title: { ru: "Боржоми, Грузия", en: "Borjomi, Georgia" },
    country: { ru: "Грузия", en: "Georgia" },
    price: "от 1032$ / from $1032",
    nights: { ru: "7 ночей", en: "7 nights" },
    days: { ru: "8 дней", en: "8 days" },
    image:
      "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1200&q=80",
    description: {
      ru: "Лечебный тур в прекрасном Боржоми. Насладитесь уединением с природой и оздоровительными процедурами.",
      en: "Healing tour in beautiful Borjomi. Enjoy solitude with nature and wellness treatments.",
    },
    included: {
      ru: [
        "Прямой авиаперелет Ташкент-Тбилиси-Ташкент",
        "Трансферы по всему маршруту",
        "Проживание",
        "Трёхразовое питание + лечение (по назначению врача)",
      ],
      en: [
        "Direct flight Tashkent-Tbilisi-Tashkent",
        "Transfers throughout the route",
        "Accommodation",
        "Three meals a day + treatment (as prescribed by a doctor)",
      ],
    },
    extras: {
      ru: [
        "Хронические заболевания желудочно-кишечного тракта",
        "Болезни печени и желчевыводящих путей",
        "Нарушения обмена веществ (сахарный диабет, ожирение)",
        "Болезни почек, органов дыхания и опорно-двигательного аппарата",
      ],
      en: [
        "Chronic diseases of the gastrointestinal tract",
        "Liver and biliary tract diseases",
        "Metabolic disorders (diabetes, obesity)",
        "Diseases of the kidneys, respiratory organs, and musculoskeletal system",
      ],
    },
    hotels: { ru: [], en: [] },
    category: "foreign",
  },
  {
    slug: "wonders-of-georgia",
    title: { ru: "Чудеса Грузии", en: "Wonders of Georgia" },
    country: { ru: "Грузия", en: "Georgia" },
    price: "от 629$ / from $629",
    nights: { ru: "6 ночей", en: "6 nights" },
    days: { ru: "7 дней", en: "7 days" },
    image:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
    description: {
      ru: "Лучшая идея для подарка родителям — путешествие в колоритную Грузию. Свежий воздух, горы, чёрное море, прекрасные природные пейзажи и богатая история.",
      en: "The best gift idea for parents — a trip to colorful Georgia. Fresh air, mountains, the Black Sea, beautiful natural landscapes, and rich history.",
    },
    included: {
      ru: [
        "Удобный авиаперелёт Ташкент-Тбилиси, Батуми-Ташкент",
        "Трансферы по всему маршруту",
        "Проживание в отелях 4*",
        "Питание на базе завтраков",
        "Медицинская страховка",
        "Обзорные экскурсии",
      ],
      en: [
        "Convenient flight Tashkent-Tbilisi, Batumi-Tashkent",
        "Transfers throughout the route",
        "Accommodation in 4* hotels",
        "Breakfast included",
        "Medical insurance",
        "Sightseeing tours",
      ],
    },
    extras: {
      ru: [
        "Обзорная по Тбилиси",
        "Заезд в парк Боржоми",
        "Обзорная по Батуми",
      ],
      en: ["Tbilisi city tour", "Visit to Borjomi park", "Batumi city tour"],
    },
    hotels: { ru: [], en: [] },
    category: "foreign",
  },
  {
    slug: "trabzon-batumi",
    title: { ru: "Трабзон + Батуми", en: "Trabzon + Batumi" },
    country: { ru: "Турция + Грузия", en: "Turkey + Georgia" },
    price: "от 760$ / from $760",
    nights: { ru: "Трабзон 5н + Батуми 2н", en: "Trabzon 5n + Batumi 2n" },
    days: { ru: "8 дней", en: "8 days" },
    image:
      "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&w=1200&q=80",
    description: {
      ru: "Турция + Грузия в одном туре. Уникальная возможность посетить две страны за одну поездку с насыщенной экскурсионной программой.",
      en: "Turkey + Georgia in one tour. A unique opportunity to visit two countries in one trip with a rich excursion program.",
    },
    included: {
      ru: [
        "Авиаперелёт Ташкент-Батуми-Ташкент",
        "Трансферы по программе",
        "Проживание в отелях 4*",
        "Питание BB",
        "Медицинская страховка",
        "Экскурсии",
      ],
      en: [
        "Flight Tashkent-Batumi-Tashkent",
        "Transfers according to the program",
        "Accommodation in 4* hotels",
        "BB meals",
        "Medical insurance",
        "Excursions",
      ],
    },
    extras: {
      ru: [
        "Обзорная экскурсия по Трабзону",
        "Природный парк Кузалан",
        "Травертины Гёксу",
        "Узунгьоль, монастырь Сумела, пещера Караджа",
        "Обзорная экскурсия по Батуми",
      ],
      en: [
        "Trabzon city tour",
        "Kuzalan Nature Park",
        "Goksu Travertines",
        "Uzungol, Sumela Monastery, Karaca Cave",
        "Batumi city tour",
      ],
    },
    hotels: { ru: [], en: [] },
    category: "foreign",
  },
  {
    slug: "vietnam",
    title: { ru: "Вьетнам", en: "Vietnam" },
    country: { ru: "Вьетнам", en: "Vietnam" },
    price: "от 826$ / from $826",
    nights: { ru: "7 ночей", en: "7 nights" },
    days: { ru: "8 дней", en: "8 days" },
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
    description: {
      ru: "Незабываемый отдых на побережье Вьетнама. Нячанг — жемчужина Южно-Китайского моря с белоснежными пляжами и тёплым океаном.",
      en: "Unforgettable vacation on the coast of Vietnam. Nha Trang is the pearl of the South China Sea with snow-white beaches and a warm ocean.",
    },
    included: {
      ru: [
        "Авиаперелет Ташкент-Нячанг-Ташкент (а/к Centrum Air)",
        "Проживание",
        "Трансферы",
        "Медицинская страховка",
      ],
      en: [
        "Flight Tashkent-Nha Trang-Tashkent (Centrum Air)",
        "Accommodation",
        "Transfers",
        "Medical insurance",
      ],
    },
    hotels: {
      ru: [
        "Crown Nguyen Hoang Hotel 4*",
        "Ivy Hotel Nha Trang 3*",
        "SORIA MAJESTIC HOTEL 4*",
        "Imperial Hotel Nha Trang 4*",
        "NHA TRANG PALACE HOTEL 4*",
        "COSTABELLA RESORT 5*",
        "Regalia Gold Nha Trang 5*",
        "LIBERTY CENTRAL NHA TRANG HOTEL 4*",
        "VINPEARL EMPIRE NHA TRANG 5*",
        "Vinpearl Beachfront Nha Trang 5*",
      ],
      en: [
        "Crown Nguyen Hoang Hotel 4*",
        "Ivy Hotel Nha Trang 3*",
        "SORIA MAJESTIC HOTEL 4*",
        "Imperial Hotel Nha Trang 4*",
        "NHA TRANG PALACE HOTEL 4*",
        "COSTABELLA RESORT 5*",
        "Regalia Gold Nha Trang 5*",
        "LIBERTY CENTRAL NHA TRANG HOTEL 4*",
        "VINPEARL EMPIRE NHA TRANG 5*",
        "Vinpearl Beachfront Nha Trang 5*",
      ],
    },
    category: "foreign",
  },
  {
    slug: "wonders-of-azerbaijan",
    title: { ru: "Чудеса Азербайджана", en: "Wonders of Azerbaijan" },
    country: { ru: "Азербайджан", en: "Azerbaijan" },
    price: "от 600$ / from $600",
    nights: { ru: "7 ночей", en: "7 nights" },
    days: { ru: "8 дней", en: "8 days" },
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
    description: {
      ru: "Экскурсионные туры на 7 ночей в Азербайджан! История, шоппинг и яркие эмоции — всё в одном туре!",
      en: "Excursion tours for 7 nights to Azerbaijan! History, shopping, and vivid emotions — all in one tour!",
    },
    included: {
      ru: [
        "Авиаперелет Ташкент-Баку-Ташкент",
        "Проживание в отеле",
        "Обзорные экскурсии",
        "Услуги русскоговорящего гида",
        "Транспортное обслуживание",
        "Страховка",
      ],
      en: [
        "Flight Tashkent-Baku-Tashkent",
        "Hotel accommodation",
        "Sightseeing tours",
        "Services of a Russian-speaking guide",
        "Transport services",
        "Insurance",
      ],
    },
    route: {
      ru: [
        "Баку — Гобустан — Шамаха — Исмаиллы",
        "Баку — Апшерон — Габала — Шеки",
      ],
      en: [
        "Baku — Gobustan — Shamakhi — Ismayilli",
        "Baku — Absheron — Gabala — Sheki",
      ],
    },
    hotels: { ru: [], en: [] },
    category: "foreign",
  },
  {
    slug: "maldives",
    title: { ru: "Мальдивы", en: "Maldives" },
    country: { ru: "Мальдивы", en: "Maldives" },
    price: "от 1713$ / from $1713",
    nights: { ru: "7 ночей", en: "7 nights" },
    days: { ru: "8 дней", en: "8 days" },
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    description: {
      ru: "Райский отдых на Мальдивских островах. Бирюзовые воды, белоснежные пляжи и виллы над водой — мечта, которая становится реальностью.",
      en: "Paradise vacation in the Maldives. Turquoise waters, snow-white beaches, and overwater villas — a dream that becomes a reality.",
    },
    included: {
      ru: [
        "Прямой авиаперелёт Ташкент — Мале — Ташкент",
        "Проживание",
        "Питание по выбранной концепции",
        "Трансфер аэропорт — отель — аэропорт",
        "Медицинская страховка",
      ],
      en: [
        "Direct flight Tashkent — Male — Tashkent",
        "Accommodation",
        "Meals according to the chosen concept",
        "Transfer airport — hotel — airport",
        "Medical insurance",
      ],
    },
    hotels: {
      ru: [
        "Malahini Kuda Bandos 5*",
        "Fihalhohi Island Resort 4*",
        "Kuredu Island Resort 4*",
        "Centara Ras Fushi Resort & Spa 4*",
        "Holiday Inn Resort Kandooma 5*",
        "Kurumba Maldives 5*",
        "Saii Lagoon Maldives 5*",
        "Hard Rock Hotel Maldives 5*",
      ],
      en: [
        "Malahini Kuda Bandos 5*",
        "Fihalhohi Island Resort 4*",
        "Kuredu Island Resort 4*",
        "Centara Ras Fushi Resort & Spa 4*",
        "Holiday Inn Resort Kandooma 5*",
        "Kurumba Maldives 5*",
        "Saii Lagoon Maldives 5*",
        "Hard Rock Hotel Maldives 5*",
      ],
    },
    category: "foreign",
  },
  {
    slug: "phuket-thailand",
    title: { ru: "Пхукет, Таиланд", en: "Phuket, Thailand" },
    country: { ru: "Таиланд", en: "Thailand" },
    price: "от 830$ / from $830",
    nights: { ru: "7 ночей", en: "7 nights" },
    days: { ru: "8 дней", en: "8 days" },
    image:
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80",
    description: {
      ru: "Пхукет — это райские уголки с белоснежным песком, кокосовыми пальмами, теплым морем и ласковым солнцем.",
      en: "Phuket is a paradise with snow-white sand, coconut palms, warm sea, and gentle sun.",
    },
    included: {
      ru: [
        "Прямой авиаперелёт Ташкент — Пхукет — Ташкент",
        "Трансферы",
        "Проживание",
        "Медицинская страховка",
      ],
      en: [
        "Direct flight Tashkent — Phuket — Tashkent",
        "Transfers",
        "Accommodation",
        "Medical insurance",
      ],
    },
    hotels: {
      ru: [
        "SERENEBURI PATONG HOTEL 3*",
        "FRUTTA BOUTIQUE HOTEL 3*",
        "DIVA BOUTIQUE, HALAL HOTEL 3*",
        "ZEPHYR GRAND, HALAL HOTEL 3*",
        "LAE LAY SUITES 3*",
        "MAIKHAO HOTEL 4*",
        "THE PALMS KAMALA 4*",
        "CHABANA KAMALA HOTEL 4*",
        "MA DOO BUA 4*",
        "LAYA RESORT PHUKET ISLAND 4*",
        "WYNDHAM LA VITA PHUKET 5*",
        "FISHERMEN'S HARBOUR URBAN RESORT 5*",
        "MARINA GALLERY RESORT KACHA KALIM BAY 5*",
        "KORA BEACH RESORT PHUKET 5*",
        "VERANDA RESORT PHUKET 5*",
      ],
      en: [
        "SERENEBURI PATONG HOTEL 3*",
        "FRUTTA BOUTIQUE HOTEL 3*",
        "DIVA BOUTIQUE, HALAL HOTEL 3*",
        "ZEPHYR GRAND, HALAL HOTEL 3*",
        "LAE LAY SUITES 3*",
        "MAIKHAO HOTEL 4*",
        "THE PALMS KAMALA 4*",
        "CHABANA KAMALA HOTEL 4*",
        "MA DOO BUA 4*",
        "LAYA RESORT PHUKET ISLAND 4*",
        "WYNDHAM LA VITA PHUKET 5*",
        "FISHERMEN'S HARBOUR URBAN RESORT 5*",
        "MARINA GALLERY RESORT KACHA KALIM BAY 5*",
        "KORA BEACH RESORT PHUKET 5*",
        "VERANDA RESORT PHUKET 5*",
      ],
    },
    category: "foreign",
  },
  {
    slug: "sharm-el-sheikh-egypt",
    title: { ru: "Шарм-Эль-Шейх, Египет", en: "Sharm El-Sheikh, Egypt" },
    country: { ru: "Египет", en: "Egypt" },
    price: "от 590$ / from $590",
    nights: { ru: "7 ночей", en: "7 nights" },
    days: { ru: "8 дней", en: "8 days" },
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    description: {
      ru: "Весна — лучший сезон, чтобы полететь на Красное море. Великолепные коралловые рифы, тёплое солнце и комфортабельные отели all inclusive.",
      en: "Spring is the best season to fly to the Red Sea. Magnificent coral reefs, warm sun, and comfortable all-inclusive hotels.",
    },
    included: {
      ru: [
        "Авиаперелет Ташкент — Шарм-Эль-Шейх — Ташкент",
        "Трансфер",
        "Проживание",
        "Питание ALL INCLUSIVE",
        "Медицинская страховка",
        "Багаж 20 кг + 5 кг ручная кладь",
      ],
      en: [
        "Flight Tashkent — Sharm El-Sheikh — Tashkent",
        "Transfer",
        "Accommodation",
        "ALL INCLUSIVE meals",
        "Medical insurance",
        "Luggage 20 kg + 5 kg cabin baggage",
      ],
    },
    hotels: {
      ru: [
        "PANORAMA NAAMA HEIGHTS 4*",
        "SHARMING INN 4*",
        "AMARINA SUN RESORT & AQUA PARK 4*",
        "AMWAJ OYOUN RESORT & SPA 4*",
        "Invidia Coral Beach Tiran 5*",
        "Albatros Golf Beach Resort 5*",
        "The Grand Hotel Sharm El Sheikh 5*",
        "Pickalbatros Royal Moderna Resort 5*",
        "ALBATROS LAGUNA VISTA BEACH 5*",
        "JAZ MIRABEL CLUB 5*",
        "MONTE CARLO SHARM RESORT & SPA 5*",
        "RIXOS RADAMIS SHARM EL SHEIKH 5*",
        "RIXOS SHARM EL SHEIKH (18+) 5*",
      ],
      en: [
        "PANORAMA NAAMA HEIGHTS 4*",
        "SHARMING INN 4*",
        "AMARINA SUN RESORT & AQUA PARK 4*",
        "AMWAJ OYOUN RESORT & SPA 4*",
        "Invidia Coral Beach Tiran 5*",
        "Albatros Golf Beach Resort 5*",
        "The Grand Hotel Sharm El Sheikh 5*",
        "Pickalbatros Royal Moderna Resort 5*",
        "ALBATROS LAGUNA VISTA BEACH 5*",
        "JAZ MIRABEL CLUB 5*",
        "MONTE CARLO SHARM RESORT & SPA 5*",
        "RIXOS RADAMIS SHARM EL SHEIKH 5*",
        "RIXOS SHARM EL SHEIKH (18+) 5*",
      ],
    },
    category: "foreign",
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

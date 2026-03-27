export interface NewsArticle {
  id: number;
  image: string;
  date: { ru: string; en: string; uz: string };
  title: { ru: string; en: string; uz: string };
  excerpt: { ru: string; en: string; uz: string };
  content: { ru: string[]; en: string[]; uz: string[] };
}

export const newsArticles: NewsArticle[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    date: { ru: "12 Марта 2026", en: "March 12, 2026", uz: "12 Mart 2026" },
    title: { ru: "Гид по лучшим отелям Бодрума", en: "Guide to the best hotels in Bodrum", uz: "Bodrumning eng yaxshi mehmonxonalari bo'yicha qo'llanma" },
    excerpt: { ru: "Обзор premium-отелей на Эгейском побережье.", en: "A review of premium hotels on the Aegean coast.", uz: "Egey dengizi sohilidagi premium-mehmonxonalar sharhi." },
    content: {
      ru: ["Обзор premium-отелей на Эгейском побережье. Мы собрали самые лучшие отели для вашего отдыха класса люкс. Отличный сервис, прекрасные виды и множество развлечений ждут вас."],
      en: ["A review of premium hotels on the Aegean coast. We have compiled the best hotels for your luxury vacation. Excellent service, beautiful views and a lot of entertainment await you."],
      uz: ["Egey dengizi sohilidagi premium-mehmonxonalar sharhi. Biz sizning lyuks darajadagi dam olishingiz uchun eng yaxshi mehmonxonalarni to'pladik. Sizni a'lo darajadagi xizmat, go'zal manzaralar va ko'plab o'yin-kulgilar kutmoqda."]
    }
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    date: { ru: "5 Марта 2026", en: "March 5, 2026", uz: "5 Mart 2026" },
    title: { ru: "Новые рейсы на Мальдивы", en: "New flights to the Maldives", uz: "Maldiv orollariga yangi reyslar" },
    excerpt: { ru: "Открываем сезон с прямыми перелетами.", en: "Opening the season with direct flights.", uz: "Mavsumni to'g'ridan-to'g'ri parvozlar bilan ochamiz." },
    content: {
      ru: ["Открываем сезон с прямыми перелетами на Мальдивы. Забудьте о долгих пересадках и насладитесь комфортным путешествием на райские острова."],
      en: ["Opening the season with direct flights to the Maldives. Forget about long transfers and enjoy a comfortable journey to the paradise islands."],
      uz: ["Mavsumni Maldiv orollariga to'g'ridan-to'g'ri parvozlar bilan ochamiz. Uzoq davom etadigan o'tishlar (perehodlar) haqida unuting va jannatmonand orollarga qulay sayohatdan zavqlaning."]
    }
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    date: { ru: "28 Февраля 2026", en: "February 28, 2026", uz: "28 Fevral 2026" },
    title: { ru: "Таиланд без визы", en: "Thailand visa free", uz: "Tailand vizasiz" },
    excerpt: { ru: "Все подробности о новых правилах въезда.", en: "All details about the new entry rules.", uz: "Kirishning yangi qoidalari haqida barcha tafsilotlar." },
    content: {
      ru: ["Все подробности о новых правилах въезда в Таиланд. Теперь путешествовать стало еще проще и доступнее. Узнайте, как получить максимальное удовольствие от поездки."],
      en: ["All details about the new entry rules to Thailand. Now traveling has become even easier and more accessible. Find out how to get the most out of your trip."],
      uz: ["Tailandga kirishning yangi qoidalari haqida barcha tafsilotlar. Endi sayohat qilish yanada oson va qulayroq bo'ldi. Safardan maksimal zavq olishni bilib oling."]
    }
  },
  {
    id: 4,
    image: "/tur1.jpg",
    date: { ru: "25 Марта 2026", en: "March 25, 2026", uz: "25 Mart 2026" },
    title: { ru: "Число иностранных туристов выросло на 33%", en: "The number of foreign tourists increased by 33%", uz: "Xorijiy sayyohlar soni 33 foizga oshdi" },
    excerpt: {
      ru: "Политика Президента Республики Узбекистан Шавката Мирзиёева в последние годы направлена на активное развитие туристической отрасли.",
      en: "The policy of the President of the Republic of Uzbekistan Shavkat Mirziyoyev in recent years is aimed at the active development of the tourism industry.",
      uz: "O'zbekiston Respublikasi Prezidenti Shavkat Mirziyoyevning so'nggi yillardagi siyosati turizm sohasini jadal rivojlantirishga qaratilgan."
    },
    content: {
      ru: [
        "Политика Президента Республики Узбекистан Шавката Мирзиёева в последние годы направлена на активное развитие туристической отрасли как одного из ключевых драйверов экономики страны. В рамках реформ упрощены визовые процедуры, расширен безвизовый режим для граждан многих государств, модернизируется транспортная и гостиничная инфраструктура, а также активно продвигается туристический бренд Узбекистана на международной арене. Особое внимание уделяется развитию внутреннего туризма, созданию новых туристических маршрутов и улучшению качества сервиса.",
        "На фоне этих мер наблюдается значительный рост туристического потока. В январе и феврале 2026 года в Узбекистан приехали почти 1,77 млн иностранных туристов. По сравнению с аналогичным периодом прошлого года количество гостей увеличилось на 441 тысячу человек, что составляет рост на 33%.",
        "Основной поток туристов традиционно обеспечивают соседние страны. Лидером по числу визитов стал Кыргызстан — более 521 тыс. человек. Далее следуют Таджикистан (469 тыс.) и Казахстан (386 тыс.).",
        "В десятку стран по количеству туристов также вошли Россия (123 тыс.), Афганистан (83 тыс.), Туркменистан (51 тыс.), Китай (49 тыс.), Турция (24 тыс.), Индия (9 тыс.) и Южная Корея (5 тыс.).",
        "Реализуемая государственная политика в сфере туризма демонстрирует свою эффективность, способствуя устойчивому росту международного интереса к Узбекистану и укреплению его позиций как привлекательного туристического направления.",
        "(Пресс центр Комитета по туризму Республики Узбекистан)"
      ],
      en: [
        "The policy of the President of the Republic of Uzbekistan Shavkat Mirziyoyev in recent years has been aimed at the active development of the tourism industry as one of the key drivers of the country's economy. As part of the reforms, visa procedures have been simplified, the visa-free regime for citizens of many countries has been expanded, the transport and hotel infrastructure is being modernized, and the tourism brand of Uzbekistan is actively promoted in the international arena. Special attention is paid to the development of domestic tourism, the creation of new tourist routes, and the improvement of service quality.",
        "Against the background of these measures, a significant increase in the tourist flow is observed. In January and February 2026, almost 1.77 million foreign tourists visited Uzbekistan. Compared to the same period last year, the number of guests increased by 441,000, which is a 33% growth.",
        "The main flow of tourists is traditionally provided by neighboring countries. The leader in the number of visits was Kyrgyzstan with more than 521,000 people. This is followed by Tajikistan (469,000) and Kazakhstan (386,000).",
        "The top ten countries in terms of tourists also included Russia (123,000), Afghanistan (83,000), Turkmenistan (51,000), China (49,000), Turkey (24,000), India (9,000), and South Korea (5,000).",
        "The current state policy in the field of tourism demonstrates its effectiveness, contributing to the stable growth of international interest in Uzbekistan and strengthening its position as an attractive tourist destination.",
        "(Press Center of the Tourism Committee of the Republic of Uzbekistan)"
      ],
      uz: [
        "O'zbekiston Respublikasi Prezidenti Shavkat Mirziyoyevning so'nggi yillardagi siyosati turizm sohasini mamlakat iqtisodiyotining asosiy drayverlaridan biri sifatida jadal rivojlantirishga qaratilgan. Islohotlar doirasida viza tartiblari soddalashtirildi, ko'plab davlatlar fuqarolari uchun vizasiz rejim kengaytirildi, transport va mehmonxona infratuzilmasi modernizatsiya qilinmoqda, shuningdek, xalqaro maydonda O'zbekiston turizm brendi faol targ'ib qilinmoqda. Ichki turizmni rivojlantirishga, yangi turistik marshrutlar yaratishga va xizmat ko'rsatish sifatini yaxshilashga alohida e'tibor qaratilmoqda.",
        "Ushbu choralar natijasida turistik oqimning sezilarli darajada o'sishi kuzatilmoqda. 2026-yilning yanvar va fevral oylarida O'zbekistonga 1,77 millionga yaqin xorijiy sayyoh tashrif buyurdi. O'tgan yilning shu davriga nisbatan mehmonlar soni 441 ming kishiga ko'paygan, bu esa 33 foizli o'sishni tashkil etadi.",
        "Sayyohlarning asosiy oqimi an'anaviy ravishda qo'shni davlatlar tomonidan ta'minlanmoqda. Tashriflar soni bo'yicha Qirg'iziston peshqadamlik qilmoqda — 521 mingdan ortiq kishi. Keyingi o'rinlarni Tojikiston (469 ming) va Qozog'iston (386 ming) band etgan.",
        "Sayyohlar soni bo'yicha kuchli o'ntalikka Rossiya (123 ming), Afg'oniston (83 ming), Turkmaniston (51 ming), Xitoy (49 ming), Turkiya (24 ming), Hindiston (9 ming) va Janubiy Koreya (5 ming) ham kirdi.",
        "Turizm sohasida amalga oshirilayotgan davlat siyosati o'z samarasini bermoqda, bu O'zbekistonga xalqaro qiziqishning barqaror o'sishiga va uning jozibador turistik yo'nalish sifatidagi mavqeini mustahkamlashga xizmat qilmoqda.",
        "(O'zbekiston Respublikasi Turizm qo'mitasi matbuot markazi)"
      ]
    }
  }
];

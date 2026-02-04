
import { Language, Translations, Product } from './types';

export const PHONE_NUMBER = "+998981151282";
export const DISPLAY_PHONE = "+998 98 115 12 82";

export const TRANSLATIONS: Record<Language, Translations> = {
  UZ: {
    header: {
      deliveryInTashkent: "Toshkent bo‘ylab yetkazib berish",
      callNow: "Hozir qo‘ng‘iroq qiling"
    },
    hero: {
      title: "Sifatli ko‘mir — kuchli olov 🔥",
      subtext: "Toshkent bo‘ylab eng tez va sifatli yetkazib berish xizmati",
      cta: "Narxni bilish"
    },
    products: {
      sectionTitle: "6 Ta Premium Ko‘mir Turi",
      kg: "kg",
      orderNow: "Buyurtma berish",
      burningPower: "Yonish kuchi",
      duration: "Yonish vaqti",
      smokeLevel: "Tutun darajasi",
      quality: "Sifat darajasi",
      viewDetails: "Batafsil ma'lumot",
      close: "Yopish"
    },
    comparison: {
      title: "Taqqoslash",
      type: "Turi",
      burning: "Yonish",
      smoke: "Tutun",
      quality: "Sifat"
    },
    quiz: {
      title: "Qaysi ko‘mir sizga mos?",
      subtitle: "3 ta savolga javob bering va ideal tanlovni biling",
      start: "Testni boshlash",
      next: "Keyingisi",
      prev: "Orqaga",
      result: "Siz uchun tavsiya:",
      restart: "Qayta boshlash",
      q1: "Ko'mirdan nima maqsadda foydalanmoqchisiz?",
      q1_o1: "Shashlik / Uyda pishirish",
      q1_o2: "Restoran / Professional grill",
      q1_o3: "Uy isitish / Kamin",
      q1_o4: "Ekologik va tabiiy pishirish",
      q2: "Issiqlik qancha vaqt saqlanishi kerak?",
      q2_o1: "Tez va qisqa (1-2 soat)",
      q2_o2: "O'rtacha (3-5 soat)",
      q2_o3: "Uzoq vaqt (8+ soat)",
      q3: "Tutun darajasi qanchalik muhim?",
      q3_o1: "Muhim emas, asosiysi issiqlik",
      q3_o2: "Juda muhim, mutlaqo tutunsiz bo'lishi kerak"
    },
    delivery: {
      title: "Yetkazib berish va Manzil",
      acrossTashkent: "Toshkent bo‘ylab tezkor yetkazib berish",
      pickup: "O‘zi olib ketish",
      address: "Tuzel-1, Ulug‘bek 15-uy",
      priceInfo: "Narx va aniq lokatsiya telefon orqali",
      workingHours: "Ish vaqti: 08:00 - 22:00"
    },
    trust: {
      clients: "Doimiy mijozlar",
      years: "Yillik tajriba",
      satisfaction: "Mijoz mamnuniyati",
      guarantee: "Sifat kafolatlangan"
    },
    footer: {
      copyright: "© 2026 Mazvlyanov Ko‘mir. Barcha huquqlar himoyalangan."
    }
  },
  RU: {
    header: {
      deliveryInTashkent: "Доставка по Ташкенту",
      callNow: "Позвонить сейчас"
    },
    hero: {
      title: "Качественный уголь — мощный огонь 🔥",
      subtext: "Самая быстрая и качественная служба доставки по всему Ташкенту",
      cta: "Узнать цену"
    },
    products: {
      sectionTitle: "6 Видов Премиального Угля",
      kg: "кг",
      orderNow: "Заказать сейчас",
      burningPower: "Сила горения",
      duration: "Время горения",
      smokeLevel: "Уровень дыма",
      quality: "Качество",
      viewDetails: "Подробнее",
      close: "Закрыть"
    },
    comparison: {
      title: "Сравнение",
      type: "Тип",
      burning: "Горение",
      smoke: "Дым",
      quality: "Качество"
    },
    quiz: {
      title: "Какой уголь вам подходит?",
      subtitle: "Ответьте на 3 вопроса и узнайте идеальный выбор",
      start: "Начать тест",
      next: "Далее",
      prev: "Назад",
      result: "Рекомендация для вас:",
      restart: "Начать заново",
      q1: "Для каких целей вам нужен уголь?",
      q1_o1: "Шашлык / Домашняя готовка",
      q1_o2: "Ресторан / Профессиональный гриль",
      q1_o3: "Отопление дома / Камин",
      q1_o4: "Экологичная и натуральная готовка",
      q2: "Как долго должно сохраняться тепло?",
      q2_o1: "Быстро и коротко (1-2 часа)",
      q2_o2: "Средне (3-5 часов)",
      q2_o3: "Долго (8+ часов)",
      q3: "Насколько важен уровень дыма?",
      q3_o1: "Не важно, главное жар",
      q3_o2: "Очень важно, отсутствие дыма"
    },
    delivery: {
      title: "Доставка и Адрес",
      acrossTashkent: "Оперативная доставка по всему Ташкенту",
      pickup: "Самовывоз",
      address: "Тузель-1, ул. Улугбека 15",
      priceInfo: "Цена и точная локация по телефону",
      workingHours: "Режим работы: 08:00 - 22:00"
    },
    trust: {
      clients: "Постоянных клиентов",
      years: "Лет опыта",
      satisfaction: "Довольных клиентов",
      guarantee: "Качество гарантировано"
    },
    footer: {
      copyright: "© 2026 Mazvlyanov Уголь. Все права защищены."
    }
  },
  EN: {
    header: {
      deliveryInTashkent: "Delivery across Tashkent",
      callNow: "Call Now"
    },
    hero: {
      title: "Quality Charcoal — Powerful Fire 🔥",
      subtext: "Fastest and highest quality delivery service across Tashkent",
      cta: "Get Price"
    },
    products: {
      sectionTitle: "6 Premium Charcoal Types",
      kg: "kg",
      orderNow: "Order Now",
      burningPower: "Burn intensity",
      duration: "Duration",
      smokeLevel: "Smoke level",
      quality: "Quality",
      viewDetails: "View Details",
      close: "Close"
    },
    comparison: {
      title: "Comparison",
      type: "Type",
      burning: "Burning",
      smoke: "Smoke",
      quality: "Quality"
    },
    quiz: {
      title: "Which Charcoal is Right for You?",
      subtitle: "Answer 3 questions and find your ideal match",
      start: "Start Quiz",
      next: "Next",
      prev: "Back",
      result: "Recommended for you:",
      restart: "Restart",
      q1: "What do you need the charcoal for?",
      q1_o1: "BBQ / Home cooking",
      q1_o2: "Restaurant / Professional grill",
      q1_o3: "Home heating / Fireplace",
      q1_o4: "Eco-friendly natural cooking",
      q2: "How long should the heat last?",
      q2_o1: "Quick and short (1-2 hours)",
      q2_o2: "Medium (3-5 hours)",
      q2_o3: "Long lasting (8+ hours)",
      q3: "How important is the smoke level?",
      q3_o1: "Not important, heat is key",
      q3_o2: "Very important, must be smokeless"
    },
    delivery: {
      title: "Delivery & Address",
      acrossTashkent: "Express delivery across Tashkent",
      pickup: "Pickup available",
      address: "Tuzel-1, Ulugbek 15",
      priceInfo: "Exact price and location via phone call",
      workingHours: "Working hours: 08:00 - 22:00"
    },
    trust: {
      clients: "Regular clients",
      years: "Years of experience",
      satisfaction: "Customer satisfaction",
      guarantee: "Quality guaranteed"
    },
    footer: {
      copyright: "© 2026 Mazvlyanov Charcoal. All rights reserved."
    }
  }
};

export const PRODUCTS: Product[] = [
  {
    id: "titan-stone",
    name: {
      UZ: "TITAN STONE",
      RU: "TITAN STONE",
      EN: "TITAN STONE"
    },
    description: {
      UZ: "Yer osti kuchi va cheksiz issiqlik. Eng og'ir sharoitlar uchun yaratilgan.",
      RU: "Сила недр и бесконечное тепло. Создано для самых суровых условий.",
      EN: "Power of the depths and infinite heat. Created for the harshest conditions."
    },
    concept: {
      UZ: "Olovning Poydevori",
      RU: "Фундамент Огня",
      EN: "The Foundation of Fire"
    },
    image: "000-464-813.jpg",
    basePrice: 5000,
    burningPower: "★★★★★",
    duration: "6-8h",
    smokeLevel: "Medium",
    quality: "Premium",
    specs: [
      { label: { UZ: "Zichlik", RU: "Плотность", EN: "Density" }, value: "High" },
      { label: { UZ: "Kul miqdori", RU: "Зольность", EN: "Ash Content" }, value: "3-4%" },
      { label: { UZ: "Harorat", RU: "Температура", EN: "Max Temp" }, value: "850°C" }
    ]
  },
  {
    id: "black-dragon",
    name: {
      UZ: "BLACK DRAGON",
      RU: "BLACK DRAGON",
      EN: "BLACK DRAGON"
    },
    description: {
      UZ: "Professional oshpazlar tanlovi. Sof lazzat va barqaror alangalanuvchanlik.",
      RU: "Выбор профессиональных шеф-поваров. Чистый вкус и стабильное пламя.",
      EN: "The choice of professional chefs. Pure flavor and stable ignition."
    },
    concept: {
      UZ: "Oshpazning Sirlari",
      RU: "Секрет Шефа",
      EN: "The Chef's Secret"
    },
    image: "0af4f932ac647d9b301ca8317329b94a.jpg",
    basePrice: 7000,
    burningPower: "★★★★★",
    duration: "4-5h",
    smokeLevel: "Low",
    quality: "Professional",
    specs: [
      { label: { UZ: "Material", RU: "Материал", EN: "Material" }, value: "Hardwood" },
      { label: { UZ: "Hidi", RU: "Запах", EN: "Aroma" }, value: "Neutral" },
      { label: { UZ: "Tayyor bo'lishi", RU: "Готовность", EN: "Ready In" }, value: "15 min" }
    ]
  },
  {
    id: "eco-wood",
    name: {
      UZ: "ECO WOOD",
      RU: "ECO WOOD",
      EN: "ECO WOOD"
    },
    description: {
      UZ: "Tabiat bilan uyg'unlikda pishiring. 100% tabiiy va ekologik toza.",
      RU: "Готовьте в гармонии с природой. 100% натурально и экологично.",
      EN: "Cook in harmony with nature. 100% natural and eco-friendly."
    },
    concept: {
      UZ: "Tabiat Nafasi",
      RU: "Дыхание Природы",
      EN: "Nature's Breath"
    },
    image: "8836.750x0.jpg",
    basePrice: 4000,
    burningPower: "★★★☆☆",
    duration: "2-3h",
    smokeLevel: "Low",
    quality: "Eco",
    specs: [
      { label: { UZ: "Tarkibi", RU: "Состав", EN: "Source" }, value: "Fruity Trees" },
      { label: { UZ: "Ekologiya", RU: "Эко", EN: "Eco-Rating" }, value: "A++" },
      { label: { UZ: "CO2", RU: "CO2", EN: "Emission" }, value: "Minimal" }
    ]
  },
  {
    id: "night-core",
    name: {
      UZ: "NIGHT CORE",
      RU: "NIGHT CORE",
      EN: "NIGHT CORE"
    },
    description: {
      UZ: "Tun bo'yi tinmas issiqlik. Isitish tizimlari uchun mukammal yechim.",
      RU: "Неутихающее тепло всю ночь. Идеальное решение для систем отопления.",
      EN: "Relentless heat all night. Perfect solution for heating systems."
    },
    concept: {
      UZ: "Abadiy Yorug'lik",
      RU: "Вечный Свет",
      EN: "The Eternal Glow"
    },
    image: "i.jpg",
    basePrice: 6000,
    burningPower: "★★★★☆",
    duration: "8-10h",
    smokeLevel: "Medium",
    quality: "Industrial",
    specs: [
      { label: { UZ: "Dinamika", RU: "Динамика", EN: "Dynamic" }, value: "Stable" },
      { label: { UZ: "Kul", RU: "Зола", EN: "Ash" }, value: "Low" },
      { label: { UZ: "Xizmat", RU: "Сервис", EN: "Service" }, value: "Long-run" }
    ]
  },
  {
    id: "street-grill",
    name: {
      UZ: "STREET GRILL",
      RU: "STREET GRILL",
      EN: "STREET GRILL"
    },
    description: {
      UZ: "Vaqtingizni tejang. Tez yonadi, mazali pishiradi. Shashlik ustasi.",
      RU: "Экономьте время. Быстро разгорается, вкусно готовит. Мастер шашлыка.",
      EN: "Save your time. Ignites fast, cooks delicious. Master of BBQ."
    },
    concept: {
      UZ: "Tezlik va Lazzat",
      RU: "Скорость и Вкус",
      EN: "Speed & Flavor"
    },
    image: "XXL_height (1).jpg",
    basePrice: 3500,
    burningPower: "★★★★☆",
    duration: "1-2h",
    smokeLevel: "High",
    quality: "Consumer",
    specs: [
      { label: { UZ: "Yonishi", RU: "Зажиг", EN: "Ignition" }, value: "Instant" },
      { label: { UZ: "Maqsad", RU: "Цель", EN: "Purpose" }, value: "Fast BBQ" },
      { label: { UZ: "Vazni", RU: "Вес", EN: "Density" }, value: "Light" }
    ]
  },
  {
    id: "diamond-elite",
    name: {
      UZ: "DIAMOND ELITE",
      RU: "DIAMOND ELITE",
      EN: "DIAMOND ELITE"
    },
    description: {
      UZ: "Mukammal shakl va mutlaqo hidsiz. Eng talabchan mijozlar uchun.",
      RU: "Идеальная форма и абсолютно без запаха. Для самых требовательных.",
      EN: "Perfect shape and absolutely odorless. For the most demanding clients."
    },
    concept: {
      UZ: "Kristal Standart",
      RU: "Кристальный Стандарт",
      EN: "The Crystal Standard"
    },
    image: "XXL_height.jpg",
    basePrice: 8000,
    burningPower: "★★★★☆",
    duration: "2-4h",
    smokeLevel: "Zero",
    quality: "Elite",
    specs: [
      { label: { UZ: "Shakl", RU: "Форма", EN: "Shape" }, value: "Cube" },
      { label: { UZ: "Namlik", RU: "Влага", EN: "Moisture" }, value: "< 2%" },
      { label: { UZ: "Qizish", RU: "Нагрев", EN: "Heat" }, value: "Uniform" }
    ]
  }
];

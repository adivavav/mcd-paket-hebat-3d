import { assetPath } from "@/lib/asset-path";

export interface NutritionInfo {
  kalori: number; // kkal
  gula: number; // g
  garam: number; // mg
  lemak: number; // g
  lemakJenuh: number; // g
}

export interface MenuItem {
  id: string;
  name: string;
  shortName: string;
  category:
    | "Daging Sapi"
    | "Ayam"
    | "Sarapan Pagi"
    | "Camilan & Minuman"
    | "Makanan Penutup & Happy Meal"
    | "Paket HeBat";
  description: string;
  price: number; // IDR
  weightGrams: number;
  nutrition: NutritionInfo;
  image: string;
  badge?: string;
}

export interface HeroCombo {
  id: string;
  tabLabel: string;
  wallWord: string;
  wallColor: string;
  wallTextColor: string;
  accentInk: string;
  item: MenuItem;
}

export interface BurgerLayer {
  id: string;
  name: string;
  note: string;
  weightGrams: number;
  kcal: number;
  image: string;
  widthPx: number;
  bottomOffsetPx: number;
  scaleY?: number;
}

export const OFFICIAL_NUTRITION_DISCLAIMER =
  "Informasi nutrisi ini disusun berdasarkan hasil uji laboratorium terakreditasi, sumber informasi yang dipublikasikan, dan informasi yang diberikan oleh pemasok kami. Angka yang ditampilkan didasarkan pada formulasi standar, ukuran porsi standar, serta pilihan minuman bawaan (small Coca-Cola), dan dapat berbeda menurut wilayah, musim, atau perubahan resep dari waktu ke waktu.";

export const PAKET_HEBAT_NUTRITION: NutritionInfo = {
  kalori: 648.0,
  gula: 33.4,
  garam: 781.1,
  lemak: 21.3,
  lemakJenuh: 0.0,
};

export const HERO_COMBOS: HeroCombo[] = [
  {
    id: "paket-hebat-beef-burger-deluxe",
    tabLabel: "HeBat",
    wallWord: "HEBAT",
    wallColor: "#C81912",
    wallTextColor: "#F3D3B3",
    accentInk: "#FAF3E6",
    item: {
      id: "paket-hebat-beef-burger-deluxe",
      name: "Paket HeBat - Beef Burger Deluxe",
      shortName: "Paket HeBat Deluxe",
      category: "Paket HeBat",
      description:
        "Paket HeBat (Hemat Banget) Beef Burger Deluxe. Burger dengan 100% daging sapi Australia dengan selada segar, tomat, acar timun, potongan bawang bombai dan mustard. Lengkap dengan small french fries dan small drink.",
      price: 34500,
      weightGrams: 540,
      nutrition: PAKET_HEBAT_NUTRITION,
      image: assetPath("/images/hero-paket-hebat.jpg"),
      badge: "Hemat Banget",
    },
  },
  {
    id: "panas-1",
    tabLabel: "PaNas 1",
    wallWord: "PANAS 1",
    wallColor: "#E89B00",
    wallTextColor: "#8A1F0B",
    accentInk: "#2B110D",
    item: {
      id: "panas-1",
      name: "PaNas 1 (Ayam McD)",
      shortName: "PaNas 1",
      category: "Ayam",
      description:
        "Nikmati menu ayam kami yang renyah keemasan (Krispy atau Spicy), ditemani nasi hangat pulen dan minuman dingin menyegarkan.",
      price: 38500,
      weightGrams: 620,
      nutrition: { kalori: 710, gula: 24.0, garam: 920, lemak: 28.5, lemakJenuh: 6.2 },
      image: assetPath("/images/hero-panas-1.jpg"),
      badge: "Favorit Nasional",
    },
  },
  {
    id: "big-mac-mcsaver",
    tabLabel: "Big Mac",
    wallWord: "BIG MAC",
    wallColor: "#0B6B3A",
    wallTextColor: "#E9F5CE",
    accentInk: "#FAF3E6",
    item: {
      id: "big-mac-mcsaver",
      name: "Big Mac® Paket Medium",
      shortName: "Big Mac®",
      category: "Daging Sapi",
      description:
        "Burger ikonik tiga lapis roti wijen dengan dua daging sapi 100% Australia, saus spesial Big Mac, selada renyah, keju cheddar meleleh, dan acar timun.",
      price: 58500,
      weightGrams: 690,
      nutrition: { kalori: 860, gula: 36.2, garam: 1180, lemak: 35.4, lemakJenuh: 11.2 },
      image: assetPath("/images/hero-big-mac.jpg"),
      badge: "Ikonik",
    },
  },
  {
    id: "mcnuggets-share",
    tabLabel: "Nuggets",
    wallWord: "NUGGETS",
    wallColor: "#17688A",
    wallTextColor: "#F6E5C9",
    accentInk: "#FAF3E6",
    item: {
      id: "mcnuggets-share",
      name: "McNuggets® Share Box",
      shortName: "McNuggets®",
      category: "Ayam",
      description:
        "Potongan daging ayam pilihan berlapis tepung renyah keemasan lengkap dengan pilihan saus Barbeque, Sweet & Sour, kentang goreng, dan minuman.",
      price: 64000,
      weightGrams: 760,
      nutrition: { kalori: 915, gula: 29.8, garam: 1240, lemak: 41.0, lemakJenuh: 8.4 },
      image: assetPath("/images/hero-nuggets.jpg"),
      badge: "Berbagi",
    },
  },
];

export const BEEF_BURGER_LAYERS: BurgerLayer[] = [
  {
    id: "bun-bottom",
    name: "Roti Bawah Panggang",
    note: "Dipanggang hangat agar tetap lembut dan tidak lembek.",
    weightGrams: 48,
    kcal: 118,
    image: assetPath("/images/layers/1-bun-bottom.png"),
    widthPx: 270,
    bottomOffsetPx: 14,
    scaleY: 0.9,
  },
  {
    id: "beef-patty",
    name: "100% Daging Sapi Australia",
    note: "Tanpa pengawet, dibumbui lada dan garam saat dipanggang panas.",
    weightGrams: 115,
    kcal: 225,
    image: assetPath("/images/layers/2-beef-patty.png"),
    widthPx: 278,
    bottomOffsetPx: 54,
    scaleY: 0.72,
  },
  {
    id: "mustard-onion",
    name: "Saus Mustard & Bawang Bombai",
    note: "Potongan bawang bombai renyah berpadu saus mustard klasik yang tajam.",
    weightGrams: 26,
    kcal: 38,
    image: assetPath("/images/layers/3-mustard-onion.png"),
    widthPx: 245,
    bottomOffsetPx: 102,
    scaleY: 0.62,
  },
  {
    id: "pickles",
    name: "Acar Timun Renyah",
    note: "Irisan acar timun asam-segar yang menyeimbangkan gurihnya daging sapi.",
    weightGrams: 18,
    kcal: 12,
    image: assetPath("/images/layers/4-pickles.png"),
    widthPx: 252,
    bottomOffsetPx: 124,
    scaleY: 0.56,
  },
  {
    id: "tomato",
    name: "Irisan Tomat Segar",
    note: "Tomat merah matang pilihan yang segar dan berair di setiap gigitan.",
    weightGrams: 34,
    kcal: 16,
    image: assetPath("/images/layers/5-tomato.png"),
    widthPx: 258,
    bottomOffsetPx: 146,
    scaleY: 0.58,
  },
  {
    id: "lettuce",
    name: "Selada Segar",
    note: "Daun selada hijau renyah yang dicuci bersih untuk sensasi segar.",
    weightGrams: 28,
    kcal: 11,
    image: assetPath("/images/layers/6-lettuce.png"),
    widthPx: 300,
    bottomOffsetPx: 162,
    scaleY: 0.52,
  },
  {
    id: "bun-top",
    name: "Roti Atas + Small Fries & Drink",
    note: "Ditutup roti wijen keemasan, dilengkapi Small French Fries & Small Coca-Cola (total 648,0 kkal).",
    weightGrams: 271,
    kcal: 228,
    image: assetPath("/images/layers/7-bun-top.png"),
    widthPx: 278,
    bottomOffsetPx: 194,
    scaleY: 1,
  },
];

export interface MenuBookSpread {
  id: string;
  pageNumber: number;
  categoryTitle: string;
  tagline: string;
  leftAccentBg: string;
  featuredImage: string;
  items: MenuItem[];
}

export const MENU_BOOK_SPREADS: MenuBookSpread[] = [
  {
    id: "daging-sapi",
    pageNumber: 1,
    categoryTitle: "Daging Sapi",
    tagline: "100% daging sapi Australia, dipanggang panas sesuai pesanan.",
    leftAccentBg: "#F39A84",
    featuredImage: assetPath("/images/hero-paket-hebat.jpg"),
    items: [
      HERO_COMBOS[0].item,
      HERO_COMBOS[2].item,
      {
        id: "beef-burger-deluxe-ala-carte",
        name: "Beef Burger Deluxe (Ala Carte)",
        shortName: "Beef Deluxe",
        category: "Daging Sapi",
        description: "100% daging sapi Australia, selada segar, tomat, acar timun, bawang bombai, dan mustard.",
        price: 24500,
        weightGrams: 269,
        nutrition: { kalori: 390, gula: 7.4, garam: 610, lemak: 15.8, lemakJenuh: 0 },
        image: assetPath("/images/hero-paket-hebat.jpg"),
      },
      {
        id: "double-cheeseburger",
        name: "Double Cheeseburger",
        shortName: "Double Cheese",
        category: "Daging Sapi",
        description: "Dua lapis daging sapi dengan dua lembar keju cheddar meleleh, acar, bawang, mustard, dan saus tomat.",
        price: 41000,
        weightGrams: 310,
        nutrition: { kalori: 460, gula: 8.2, garam: 980, lemak: 23.4, lemakJenuh: 10.5 },
        image: assetPath("/images/hero-big-mac.jpg"),
      },
    ],
  },
  {
    id: "ayam",
    pageNumber: 2,
    categoryTitle: "Ayam McD",
    tagline: "Kulit renyah keemasan, daging lembut berbumbu sampai ke dalam.",
    leftAccentBg: "#F7C548",
    featuredImage: assetPath("/images/hero-panas-1.jpg"),
    items: [
      HERO_COMBOS[1].item,
      HERO_COMBOS[3].item,
      {
        id: "panas-spesial",
        name: "PaNas Spesial",
        shortName: "PaNas Spesial",
        category: "Ayam",
        description: "Ayam Goreng McD (Krispy/Spicy), nasi hangat, scrambled egg lembut, dan minuman segar.",
        price: 46500,
        weightGrams: 685,
        nutrition: { kalori: 820, gula: 25.0, garam: 1060, lemak: 34.0, lemakJenuh: 7.5 },
        image: assetPath("/images/hero-panas-1.jpg"),
      },
      {
        id: "mcspicy",
        name: "McSpicy® Burger",
        shortName: "McSpicy®",
        category: "Ayam",
        description: "Fillet paha ayam pedas renyah dengan selada segar dan saus spesial dalam roti wijen.",
        price: 45500,
        weightGrams: 295,
        nutrition: { kalori: 520, gula: 6.5, garam: 940, lemak: 25.0, lemakJenuh: 5.1 },
        image: assetPath("/images/hero-nuggets.jpg"),
      },
    ],
  },
  {
    id: "sarapan-pagi",
    pageNumber: 3,
    categoryTitle: "Sarapan Pagi",
    tagline: "Tersedia pukul 05.00 – 11.00 WIB untuk awali harimu penuh energi.",
    leftAccentBg: "#F2B880",
    featuredImage: assetPath("/images/hero-big-mac.jpg"),
    items: [
      {
        id: "sausage-mcmuffin-egg",
        name: "Sausage McMuffin® with Egg",
        shortName: "Sausage McMuffin",
        category: "Sarapan Pagi",
        description: "English muffin panggang hangat dengan sosis ayam gurih, telur segar, dan keju cheddar.",
        price: 34000,
        weightGrams: 225,
        nutrition: { kalori: 440, gula: 3.1, garam: 850, lemak: 24.0, lemakJenuh: 9.0 },
        image: assetPath("/images/hero-big-mac.jpg"),
      },
      {
        id: "hashbrown",
        name: "Hashbrown Renyah",
        shortName: "Hashbrown",
        category: "Sarapan Pagi",
        description: "Kentang parut goreng renyah keemasan di luar, lembut hangat di dalam.",
        price: 16500,
        weightGrams: 85,
        nutrition: { kalori: 150, gula: 0.4, garam: 310, lemak: 9.2, lemakJenuh: 1.5 },
        image: assetPath("/images/hero-nuggets.jpg"),
      },
      {
        id: "hotcakes-3pcs",
        name: "Hotcakes 3 Pcs",
        shortName: "Hotcakes",
        category: "Sarapan Pagi",
        description: "Tiga lapis pancake hangat lembut disajikan dengan mentega dan sirup maple manis.",
        price: 36000,
        weightGrams: 240,
        nutrition: { kalori: 560, gula: 42.0, garam: 610, lemak: 12.0, lemakJenuh: 3.2 },
        image: assetPath("/images/hero-panas-1.jpg"),
      },
    ],
  },
  {
    id: "camilan-minuman",
    pageNumber: 4,
    categoryTitle: "Camilan & McCafe",
    tagline: "Teman pas untuk ngobrol, kerja, atau tambahan Paket HeBat-mu.",
    leftAccentBg: "#8CC7A1",
    featuredImage: assetPath("/images/hero-nuggets.jpg"),
    items: [
      {
        id: "french-fries-small",
        name: "French Fries (Small)",
        shortName: "French Fries",
        category: "Camilan & Minuman",
        description: "Kentang goreng ikonik McDonald's yang renyah keemasan dengan taburan garam pas.",
        price: 16500,
        weightGrams: 110,
        nutrition: { kalori: 168, gula: 0.2, garam: 151, lemak: 5.5, lemakJenuh: 0 },
        image: assetPath("/images/hero-paket-hebat.jpg"),
      },
      {
        id: "coca-cola-small",
        name: "Coca-Cola® (Small)",
        shortName: "Coca-Cola®",
        category: "Camilan & Minuman",
        description: "Minuman bersoda dingin menyegarkan dengan es batu kristal.",
        price: 12500,
        weightGrams: 161,
        nutrition: { kalori: 90, gula: 25.8, garam: 20, lemak: 0, lemakJenuh: 0 },
        image: assetPath("/images/hero-paket-hebat.jpg"),
      },
      {
        id: "mccafe-iced-latte",
        name: "McCafe Iced Cafe Latte",
        shortName: "Iced Latte",
        category: "Camilan & Minuman",
        description: "Espresso 100% biji kopi Arabika pilihan berpadu susu segar dingin yang creamy.",
        price: 28000,
        weightGrams: 320,
        nutrition: { kalori: 145, gula: 14.0, garam: 85, lemak: 6.0, lemakJenuh: 3.5 },
        image: assetPath("/images/hero-big-mac.jpg"),
      },
    ],
  },
  {
    id: "penutup-happy-meal",
    pageNumber: 5,
    categoryTitle: "Penutup & Happy Meal",
    tagline: "Manisnya penutup hari dan keceriaan si kecil bersama Dunia Anak.",
    leftAccentBg: "#9AC2D6",
    featuredImage: assetPath("/images/hero-nuggets.jpg"),
    items: [
      {
        id: "mcflurry-oreo",
        name: "McFlurry® feat. OREO®",
        shortName: "McFlurry®",
        category: "Makanan Penutup & Happy Meal",
        description: "Es krim vanila lembut khas McD diaduk dengan remahan biskuit cokelat OREO renyah.",
        price: 18500,
        weightGrams: 175,
        nutrition: { kalori: 310, gula: 38.0, garam: 180, lemak: 10.2, lemakJenuh: 6.1 },
        image: assetPath("/images/hero-nuggets.jpg"),
      },
      {
        id: "apple-pie",
        name: "Apple Pie Hangat",
        shortName: "Apple Pie",
        category: "Makanan Penutup & Happy Meal",
        description: "Pastri goreng renyah berisi potongan apel manis hangat beraroma kayu manis.",
        price: 14500,
        weightGrams: 95,
        nutrition: { kalori: 240, gula: 13.0, garam: 170, lemak: 11.5, lemakJenuh: 4.0 },
        image: assetPath("/images/hero-panas-1.jpg"),
      },
      {
        id: "happy-meal-nuggets",
        name: "Happy Meal® McNuggets 4 Pcs",
        shortName: "Happy Meal®",
        category: "Makanan Penutup & Happy Meal",
        description: "4 pcs McNuggets, nasi/kentang kecil, minuman susu/buah, plus mainan atau buku Dunia Anak.",
        price: 42500,
        weightGrams: 380,
        nutrition: { kalori: 410, gula: 15.0, garam: 520, lemak: 16.0, lemakJenuh: 3.8 },
        image: assetPath("/images/hero-nuggets.jpg"),
      },
    ],
  },
];

export type RangeTabKey = "burgers" | "chicken" | "combos";

export interface RangeCardItem {
  item: MenuItem;
  cardBg: string;
  textColor: string;
  accentBtnBg: string;
  accentBtnText: string;
  layout: "tall" | "wide" | "square";
}

export const RANGE_TABS: Record<
  RangeTabKey,
  { label: string; wallColor: string; cards: RangeCardItem[] }
> = {
  burgers: {
    label: "Burger Sapi",
    wallColor: "#C81912",
    cards: [
      {
        item: HERO_COMBOS[0].item,
        cardBg: "#F8C5B8",
        textColor: "#2B110D",
        accentBtnBg: "#C81912",
        accentBtnText: "#FAF3E6",
        layout: "tall",
      },
      {
        item: HERO_COMBOS[2].item,
        cardBg: "#FAF3E6",
        textColor: "#2B110D",
        accentBtnBg: "#C81912",
        accentBtnText: "#FAF3E6",
        layout: "wide",
      },
      {
        item: MENU_BOOK_SPREADS[0].items[2],
        cardBg: "#F6B40E",
        textColor: "#2B110D",
        accentBtnBg: "#FAF3E6",
        accentBtnText: "#2B110D",
        layout: "square",
      },
      {
        item: MENU_BOOK_SPREADS[0].items[3],
        cardBg: "#FAF3E6",
        textColor: "#2B110D",
        accentBtnBg: "#C81912",
        accentBtnText: "#FAF3E6",
        layout: "square",
      },
      {
        item: MENU_BOOK_SPREADS[2].items[0],
        cardBg: "#FAF3E6",
        textColor: "#2B110D",
        accentBtnBg: "#C81912",
        accentBtnText: "#FAF3E6",
        layout: "square",
      },
      {
        item: MENU_BOOK_SPREADS[1].items[3],
        cardBg: "#360E21",
        textColor: "#FAF3E6",
        accentBtnBg: "#FAF3E6",
        accentBtnText: "#360E21",
        layout: "square",
      },
    ],
  },
  chicken: {
    label: "Ayam & Camilan",
    wallColor: "#E89B00",
    cards: [
      {
        item: HERO_COMBOS[1].item,
        cardBg: "#FAF3E6",
        textColor: "#2B110D",
        accentBtnBg: "#C81912",
        accentBtnText: "#FAF3E6",
        layout: "tall",
      },
      {
        item: HERO_COMBOS[3].item,
        cardBg: "#F8C5B8",
        textColor: "#2B110D",
        accentBtnBg: "#C81912",
        accentBtnText: "#FAF3E6",
        layout: "wide",
      },
      {
        item: MENU_BOOK_SPREADS[3].items[0],
        cardBg: "#FAF3E6",
        textColor: "#2B110D",
        accentBtnBg: "#C81912",
        accentBtnText: "#FAF3E6",
        layout: "square",
      },
      {
        item: MENU_BOOK_SPREADS[2].items[1],
        cardBg: "#FAF3E6",
        textColor: "#2B110D",
        accentBtnBg: "#C81912",
        accentBtnText: "#FAF3E6",
        layout: "square",
      },
      {
        item: MENU_BOOK_SPREADS[4].items[1],
        cardBg: "#FAF3E6",
        textColor: "#2B110D",
        accentBtnBg: "#C81912",
        accentBtnText: "#FAF3E6",
        layout: "square",
      },
      {
        item: MENU_BOOK_SPREADS[4].items[0],
        cardBg: "#360E21",
        textColor: "#FAF3E6",
        accentBtnBg: "#FAF3E6",
        accentBtnText: "#360E21",
        layout: "square",
      },
    ],
  },
  combos: {
    label: "Paket HeBat",
    wallColor: "#0B6B3A",
    cards: [
      {
        item: HERO_COMBOS[0].item,
        cardBg: "#FAF3E6",
        textColor: "#2B110D",
        accentBtnBg: "#0B6B3A",
        accentBtnText: "#FAF3E6",
        layout: "tall",
      },
      {
        item: MENU_BOOK_SPREADS[1].items[2],
        cardBg: "#F6B40E",
        textColor: "#2B110D",
        accentBtnBg: "#2B110D",
        accentBtnText: "#FAF3E6",
        layout: "wide",
      },
      {
        item: HERO_COMBOS[1].item,
        cardBg: "#FAF3E6",
        textColor: "#2B110D",
        accentBtnBg: "#0B6B3A",
        accentBtnText: "#FAF3E6",
        layout: "square",
      },
      {
        item: HERO_COMBOS[2].item,
        cardBg: "#FAF3E6",
        textColor: "#2B110D",
        accentBtnBg: "#0B6B3A",
        accentBtnText: "#FAF3E6",
        layout: "square",
      },
      {
        item: MENU_BOOK_SPREADS[4].items[2],
        cardBg: "#F8C5B8",
        textColor: "#2B110D",
        accentBtnBg: "#C81912",
        accentBtnText: "#FAF3E6",
        layout: "square",
      },
      {
        item: MENU_BOOK_SPREADS[3].items[2],
        cardBg: "#360E21",
        textColor: "#FAF3E6",
        accentBtnBg: "#FAF3E6",
        accentBtnText: "#360E21",
        layout: "square",
      },
    ],
  },
};

export const SCALE_ITEMS: MenuItem[] = [
  MENU_BOOK_SPREADS[0].items[2], // Beef Burger Deluxe Ala Carte
  MENU_BOOK_SPREADS[3].items[0], // French Fries Small
  MENU_BOOK_SPREADS[3].items[1], // Coca-Cola Small
  HERO_COMBOS[2].item, // Big Mac
  HERO_COMBOS[1].item, // PaNas 1
  HERO_COMBOS[3].item, // McNuggets
  MENU_BOOK_SPREADS[4].items[0], // McFlurry
  MENU_BOOK_SPREADS[4].items[1], // Apple Pie
  MENU_BOOK_SPREADS[3].items[2], // McCafe Iced Latte
];

export interface DipVariant {
  id: string;
  name: string;
  tagline: string;
  sauceColor: string;
  extraKcal: number;
  extraPrice: number;
}

export const DIP_VARIANTS: DipVariant[] = [
  {
    id: "bbq",
    name: "Smoky Barbeque",
    tagline: "Manis-asap khas McD, pasangan wajib McNuggets® dan French Fries.",
    sauceColor: "#6B2412",
    extraKcal: 45,
    extraPrice: 0,
  },
  {
    id: "sweet-sour",
    name: "Sweet & Sour",
    tagline: "Asam manis segar keemasan yang bikin susah berhenti mencelup.",
    sauceColor: "#D96B16",
    extraKcal: 50,
    extraPrice: 0,
  },
  {
    id: "spicy-mayo",
    name: "Saus Sambal & Creamy Spicy",
    tagline: "Pedas gurih favorit lidah Indonesia untuk sensasi makin nendang.",
    sauceColor: "#C81912",
    extraKcal: 75,
    extraPrice: 3500,
  },
];

export interface PromoOffer {
  id: string;
  num: number;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  originalPrice: number;
  promoPrice: number;
  bgColor: string;
  bottomBandColor: string;
  titleColor: string;
  badgeColor: string;
  item: MenuItem;
}

export const PROMO_OFFERS: PromoOffer[] = [
  {
    id: "offer-hebat",
    num: 1,
    titleLine1: "PAKET",
    titleLine2: "HEBAT!",
    subtitle:
      "Beef Burger Deluxe + Small Fries + Small Coca-Cola. Harga satuan Rp 53.500, jadi Rp 34.500 (Hemat Rp 19.000).",
    originalPrice: 53500,
    promoPrice: 34500,
    bgColor: "#C81912",
    bottomBandColor: "#61110E",
    titleColor: "#FAF3E6",
    badgeColor: "#FAF3E6",
    item: HERO_COMBOS[0].item,
  },
  {
    id: "offer-mym-rewards",
    num: 2,
    titleLine1: "BANYAK",
    titleLine2: "UNTUNGNYA",
    subtitle:
      "Big Mac® Paket Medium khusus Aplikasi McDonald's & MyM Rewards. Harga normal Rp 58.500, hemat Rp 9.000.",
    originalPrice: 58500,
    promoPrice: 49500,
    bgColor: "#0B6B3A",
    bottomBandColor: "#063D21",
    titleColor: "#FFC72C",
    badgeColor: "#FFC72C",
    item: HERO_COMBOS[2].item,
  },
  {
    id: "offer-dunia-mekdi",
    num: 3,
    titleLine1: "DUNIA",
    titleLine2: "MEKDI",
    subtitle:
      "Khusus Student Club & Movie Club: PaNas 1 (Rp 38.500) + McFlurry® (Rp 18.500) = Rp 57.000, hemat Rp 15.000.",
    originalPrice: 57000,
    promoPrice: 42000,
    bgColor: "#E89B00",
    bottomBandColor: "#7A4C00",
    titleColor: "#2B110D",
    badgeColor: "#2B110D",
    item: HERO_COMBOS[1].item,
  },
  {
    id: "offer-nuggets-party",
    num: 4,
    titleLine1: "NUGGETS",
    titleLine2: "BERBAGI",
    subtitle:
      "McNuggets® Share Box lengkap 3 saus celup & minuman. Harga normal Rp 64.000, hemat Rp 10.000.",
    originalPrice: 64000,
    promoPrice: 54000,
    bgColor: "#17688A",
    bottomBandColor: "#0C394D",
    titleColor: "#FAF3E6",
    badgeColor: "#FFC72C",
    item: HERO_COMBOS[3].item,
  },
  {
    id: "offer-mcdelivery",
    num: 5,
    titleLine1: "ANTAR",
    titleLine2: "HANGAT",
    subtitle:
      "PaNas Spesial khusus pesan via McDelivery. Harga normal Rp 46.500, hemat Rp 7.000 & diantar hangat.",
    originalPrice: 46500,
    promoPrice: 39500,
    bgColor: "#D95D39",
    bottomBandColor: "#6E2613",
    titleColor: "#FAF3E6",
    badgeColor: "#FAF3E6",
    item: MENU_BOOK_SPREADS[1].items[2],
  },
];

export interface StoryBlock {
  id: string;
  headline: string;
  tag: string;
  description: string;
  image: string;
  linkedItem: MenuItem;
}

export const STORY_BLOCKS: StoryBlock[] = [
  {
    id: "sapi-australia",
    headline: "100% Daging Sapi Australia.",
    tag: "Makin Kenal Makin Sayang · Produk Kami",
    description:
      "Beef Burger Deluxe kami menggunakan 100% daging sapi Australia berkualitas tanpa bahan pengawet, dipadukan sayuran segar pilihan setiap hari.",
    image: assetPath("/images/hero-paket-hebat.jpg"),
    linkedItem: HERO_COMBOS[0].item,
  },
  {
    id: "kualitas-restoran",
    headline: "Renyaah, selalu hangat.",
    tag: "Sertifikasi & Jaminan Kualitas",
    description:
      "Standar keamanan pangan ketat dari dapur hingga ke tanganmu — dari Ayam McD Krispy hingga kentang goreng keemasan.",
    image: assetPath("/images/hero-panas-1.jpg"),
    linkedItem: HERO_COMBOS[1].item,
  },
  {
    id: "dunia-mekdi",
    headline: "Kumpul seru di Dunia Mekdi.",
    tag: "Movie Club · Shopping Club · Student Club",
    description:
      "Gabung komunitas Dunia Mekdi untuk berbagai penawaran spesial nonton, belanja, hingga nongkrong bareng teman kampus.",
    image: assetPath("/images/hero-big-mac.jpg"),
    linkedItem: HERO_COMBOS[2].item,
  },
  {
    id: "berbagi-ceria",
    headline: "Satu kotak, ramai-ramai.",
    tag: "Dunia Anak & Paket Keluarga",
    description:
      "Dari McNuggets® Share Box hingga Happy Meal®, setiap momen bersama keluarga jadi makin hangat dan praktis.",
    image: assetPath("/images/hero-nuggets.jpg"),
    linkedItem: HERO_COMBOS[3].item,
  },
];

export interface McDOutlet {
  id: string;
  city: string;
  name: string;
  address: string;
  hours: string;
}

export const MCD_DRIVE_THRU_OUTLETS: McDOutlet[] = [
  {
    id: "jkt-sarinah",
    city: "Jakarta",
    name: "McDonald's Sarinah Thamrin",
    address: "Jl. M.H. Thamrin No.11, Gondangdia, Jakarta Pusat",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "jkt-kemang",
    city: "Jakarta",
    name: "McDonald's Kemang Raya",
    address: "Jl. Kemang Raya No.10, Bangka, Jakarta Selatan",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "jkt-salemba",
    city: "Jakarta",
    name: "McDonald's Salemba Raya",
    address: "Jl. Salemba Raya No.45, Senen, Jakarta Pusat",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "jkt-kelapa-gading",
    city: "Jakarta",
    name: "McDonald's Kelapa Gading",
    address: "Jl. Boulevard Raya Blok QA3, Kelapa Gading, Jakarta Utara",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "tng-bsd",
    city: "Tangerang & Bekasi",
    name: "McDonald's BSD City",
    address: "Jl. Pahlawan Seribu, Serpong, Tangerang Selatan",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "tng-alam-sutera",
    city: "Tangerang & Bekasi",
    name: "McDonald's Alam Sutera",
    address: "Jl. Jalur Sutera Barat Kav. 16, Tangerang",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "bks-summarecon",
    city: "Tangerang & Bekasi",
    name: "McDonald's Summarecon Bekasi",
    address: "Jl. Boulevard Ahmad Yani, Marga Mulya, Bekasi Utara",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "bdg-dago",
    city: "Bandung",
    name: "McDonald's Dago",
    address: "Jl. Ir. H. Juanda No.181, Dago, Bandung",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "bdg-buahbatu",
    city: "Bandung",
    name: "McDonald's Buah Batu",
    address: "Jl. Buah Batu No.205, Turangga, Bandung",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "sby-darmo",
    city: "Surabaya",
    name: "McDonald's Raya Darmo",
    address: "Jl. Raya Darmo No.17, Tegalsari, Surabaya",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "sby-merr",
    city: "Surabaya",
    name: "McDonald's MERR Kalijudan",
    address: "Jl. Dr. Ir. H. Soekarno, Mulyorejo, Surabaya",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "jog-sudirman",
    city: "Yogyakarta & Semarang",
    name: "McDonald's Sudirman Yogyakarta",
    address: "Jl. Jend. Sudirman No.37, Gondokusuman, Yogyakarta",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "smg-pandanaran",
    city: "Yogyakarta & Semarang",
    name: "McDonald's Pandanaran Semarang",
    address: "Jl. Pandanaran No.44, Pekunden, Semarang",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "bali-sanur",
    city: "Bali & Medan",
    name: "McDonald's Sanur Bali",
    address: "Jl. Bypass Ngurah Rai No.222, Denpasar Selatan, Bali",
    hours: "Buka 24 Jam · Drive-Thru",
  },
  {
    id: "mdn-merdeka",
    city: "Bali & Medan",
    name: "McDonald's Ring Road Medan",
    address: "Jl. Gagak Hitam / Ring Road No.88, Medan Sunggal",
    hours: "Buka 24 Jam · Drive-Thru",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

import type { Localized } from "../i18n";
import type { IconKey } from "./ecosystem";

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export interface NavLink {
  label: Localized;
  to: string;
}

export const navLinks: NavLink[] = [
  { label: { en: "Home", mr: "मुख्यपृष्ठ" }, to: "/" },
  { label: { en: "Library", mr: "संत साहित्य" }, to: "/library" },
  { label: { en: "Gurukul", mr: "गुरुकुल" }, to: "/courses" },
  { label: { en: "Blog", mr: "ब्लॉग" }, to: "/blog" },
  { label: { en: "Calendar", mr: "दिनदर्शिका" }, to: "/calendar" },
  { label: { en: "Shop", mr: "दुकान" }, to: "/shop" },
  { label: { en: "About", mr: "आमच्याविषयी" }, to: "/about" },
  { label: { en: "Contact", mr: "संपर्क" }, to: "/contact" },
];

/* ------------------------------------------------------------------ */
/* Hero stats                                                          */
/* ------------------------------------------------------------------ */

export interface Stat {
  value: string;
  label: Localized;
}

export const stats: Stat[] = [
  { value: "750+", label: { en: "Years of heritage", mr: "वर्षांचा वारसा" } },
  { value: "12,000+", label: { en: "Abhangs & Ovis", mr: "अभंग व ओव्या" } },
  { value: "40k+", label: { en: "Warkari learners", mr: "वारकरी शिक्षार्थी" } },
  { value: "26", label: { en: "Countries reached", mr: "देशांत पोहोच" } },
];

/* ------------------------------------------------------------------ */
/* Featured Abhang                                                     */
/* ------------------------------------------------------------------ */

export const featuredAbhang = {
  saint: { en: "Sant Tukaram Maharaj", mr: "संत तुकाराम महाराज" },
  lines: [
    "जे का रंजले गांजले ।",
    "त्यासी म्हणे जो आपुले ॥",
    "तोचि साधु ओळखावा ।",
    "देव तेथेचि जाणावा ॥",
  ],
  meaning: {
    en: "Whoever embraces the weary and the oppressed as their own — recognise that one alone as a true saint, for God truly dwells there.",
    mr: "जो दुःखी, पीडितांना आपले मानतो — तोच खरा साधू ओळखावा, कारण देव तिथेच वसतो.",
  },
};

/* ------------------------------------------------------------------ */
/* Library archive categories                                          */
/* ------------------------------------------------------------------ */

export interface LibraryCategory {
  icon: IconKey;
  name: Localized;
  desc: Localized;
  count: string;
}

export const libraryCategories: LibraryCategory[] = [
  {
    icon: "scroll",
    name: { en: "Abhang Gatha", mr: "अभंग गाथा" },
    desc: {
      en: "The complete devotional verses of Sant Tukaram and his contemporaries.",
      mr: "संत तुकाराम व समकालीन संतांच्या संपूर्ण अभंगरचना.",
    },
    count: "4,200+",
  },
  {
    icon: "book",
    name: { en: "Dnyaneshwari", mr: "ज्ञानेश्वरी" },
    desc: {
      en: "Sant Dnyaneshwar's luminous Marathi commentary on the Bhagavad Gita.",
      mr: "संत ज्ञानेश्वरांची भगवद्गीतेवरील तेजस्वी मराठी टीका.",
    },
    count: "18 chapters",
  },
  {
    icon: "om",
    name: { en: "Haripath", mr: "हरिपाठ" },
    desc: {
      en: "The cherished collection of Abhangs recited daily on the path of devotion.",
      mr: "भक्तिमार्गावर दररोज पठण होणारा अभंगांचा प्रिय संग्रह.",
    },
    count: "28 Abhangs",
  },
  {
    icon: "leaf",
    name: { en: "Ovi & Bharud", mr: "ओवी व भारुड" },
    desc: {
      en: "Folk-poetic forms of Sant Eknath and the Warkari tradition.",
      mr: "संत एकनाथ व वारकरी परंपरेतील लोककाव्य प्रकार.",
    },
    count: "1,600+",
  },
  {
    icon: "temple",
    name: { en: "Sant Charitra", mr: "संत चरित्र" },
    desc: {
      en: "Biographies and life stories of the great saints of Maharashtra.",
      mr: "महाराष्ट्रातील थोर संतांची चरित्रे व जीवनकथा.",
    },
    count: "45 saints",
  },
  {
    icon: "mic",
    name: { en: "Kirtan & Pravachan", mr: "कीर्तन व प्रवचन" },
    desc: {
      en: "Recorded discourses explaining the teachings verse by verse.",
      mr: "चरणशः उपदेश समजावणारी ध्वनिमुद्रित प्रवचने.",
    },
    count: "900+ hrs",
  },
];

/* ------------------------------------------------------------------ */
/* Gurukul courses                                                     */
/* ------------------------------------------------------------------ */

export interface Course {
  id: string;
  level: Localized;
  title: Localized;
  desc: Localized;
  duration: Localized;
  lessons: number;
  accent: string;
}

export const courses: Course[] = [
  {
    id: "foundations",
    level: { en: "Level 1 · Beginner", mr: "स्तर १ · प्रारंभिक" },
    title: { en: "Foundations of the Warkari Sampradaya", mr: "वारकरी संप्रदायाची ओळख" },
    desc: {
      en: "Begin your journey with the history, values and daily practices of the Warkari tradition.",
      mr: "वारकरी परंपरेचा इतिहास, मूल्ये व नित्य आचार यांपासून आपल्या प्रवासाची सुरुवात करा.",
    },
    duration: { en: "6 weeks", mr: "६ आठवडे" },
    lessons: 24,
    accent: "from-saffron-400 to-saffron-600",
  },
  {
    id: "gatha-study",
    level: { en: "Level 2 · Intermediate", mr: "स्तर २ · मध्यम" },
    title: { en: "Abhang Gatha — Guided Study", mr: "अभंग गाथा — मार्गदर्शित अभ्यास" },
    desc: {
      en: "A deep, verse-by-verse exploration of Sant Tukaram's Gatha with reflection exercises.",
      mr: "संत तुकारामांच्या गाथेचा चरणशः सखोल अभ्यास व चिंतन उपक्रम.",
    },
    duration: { en: "10 weeks", mr: "१० आठवडे" },
    lessons: 40,
    accent: "from-tulsi-400 to-tulsi-600",
  },
  {
    id: "kirtan-training",
    level: { en: "Level 3 · Advanced", mr: "स्तर ३ · प्रगत" },
    title: { en: "Kirtan & Pravachan Training", mr: "कीर्तन व प्रवचन प्रशिक्षण" },
    desc: {
      en: "Learn the art of Kirtan performance, raag, and the structure of traditional Pravachan.",
      mr: "कीर्तन सादरीकरण, राग व पारंपरिक प्रवचनाची रचना यांची कला शिका.",
    },
    duration: { en: "14 weeks", mr: "१४ आठवडे" },
    lessons: 52,
    accent: "from-maroon-500 to-maroon-700",
  },
];

/* ------------------------------------------------------------------ */
/* Shop products                                                       */
/* ------------------------------------------------------------------ */

export interface Product {
  id: string;
  name: Localized;
  category: Localized;
  price: number;
  emoji: string;
  accent: string;
}

export const products: Product[] = [
  {
    id: "tukaram-gatha",
    name: { en: "Sri Tukaram Gatha — Hardbound", mr: "श्री तुकाराम गाथा — बांधीव" },
    category: { en: "Gatha Publication", mr: "गाथा प्रकाशन" },
    price: 750,
    emoji: "📖",
    accent: "from-maroon-500 to-maroon-700",
  },
  {
    id: "dnyaneshwari",
    name: { en: "Dnyaneshwari — Annotated Edition", mr: "ज्ञानेश्वरी — सटीप आवृत्ती" },
    category: { en: "Sacred Text", mr: "ग्रंथ" },
    price: 980,
    emoji: "📜",
    accent: "from-saffron-400 to-saffron-600",
  },
  {
    id: "haripath",
    name: { en: "Haripath — Pocket Edition", mr: "हरिपाठ — खिसा आवृत्ती" },
    category: { en: "Daily Recitation", mr: "नित्य पठण" },
    price: 90,
    emoji: "📿",
    accent: "from-tulsi-400 to-tulsi-600",
  },
  {
    id: "tulsi-mala",
    name: { en: "Tulsi Japa Mala", mr: "तुळशी जप माळ" },
    category: { en: "Merchandise", mr: "साहित्य" },
    price: 250,
    emoji: "📿",
    accent: "from-tulsi-500 to-tulsi-600",
  },
  {
    id: "pataka",
    name: { en: "Warkari Bhagwa Pataka", mr: "वारकरी भगवा पताका" },
    category: { en: "Merchandise", mr: "साहित्य" },
    price: 180,
    emoji: "🚩",
    accent: "from-saffron-500 to-saffron-700",
  },
  {
    id: "uparne",
    name: { en: "Handwoven Cotton Uparne", mr: "हातमाग सुती उपरणे" },
    category: { en: "Apparel", mr: "वस्त्र" },
    price: 320,
    emoji: "🧣",
    accent: "from-maroon-400 to-maroon-600",
  },
];

/* ------------------------------------------------------------------ */
/* Blog posts                                                          */
/* ------------------------------------------------------------------ */

export interface BlogPost {
  id: string;
  category: Localized;
  title: Localized;
  excerpt: Localized;
  date: string;
  readTime: number;
  emoji: string;
  accent: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "wari-meaning",
    category: { en: "Philosophy", mr: "तत्त्वज्ञान" },
    title: {
      en: "Why We Walk: The Inner Meaning of the Wari",
      mr: "आपण का चालतो: वारीचा अंतरंग अर्थ",
    },
    excerpt: {
      en: "The Wari is not merely a journey across land — it is a pilgrimage inward, step by step toward the self.",
      mr: "वारी ही केवळ भूमीवरील वाटचाल नाही — ती पावलोपावली स्वतःकडे होणारी अंतर्यात्रा आहे.",
    },
    date: "2026-05-12",
    readTime: 6,
    emoji: "🚶",
    accent: "from-saffron-400 to-maroon-600",
    featured: true,
  },
  {
    id: "tukaram-equality",
    category: { en: "History", mr: "इतिहास" },
    title: {
      en: "Sant Tukaram and the Radical Idea of Equality",
      mr: "संत तुकाराम आणि समतेची क्रांतिकारी कल्पना",
    },
    excerpt: {
      en: "Centuries before modern movements, the Warkari saints sang of a society without hierarchy.",
      mr: "आधुनिक चळवळींच्या कितीतरी आधी वारकरी संतांनी उतरंडविरहित समाजाचे गाणे गायले.",
    },
    date: "2026-05-04",
    readTime: 8,
    emoji: "⚖️",
    accent: "from-tulsi-400 to-tulsi-600",
  },
  {
    id: "daily-mindfulness",
    category: { en: "Daily Mindfulness", mr: "नित्य सजगता" },
    title: {
      en: "Five Minutes of Harinaam to Begin Your Day",
      mr: "दिवसाची सुरुवात पाच मिनिटांच्या हरिनामाने",
    },
    excerpt: {
      en: "A simple morning practice, drawn from the Haripath, to settle the mind before the day begins.",
      mr: "दिवस सुरू होण्यापूर्वी मन स्थिर करणारी, हरिपाठावर आधारित सोपी प्रभात साधना.",
    },
    date: "2026-04-27",
    readTime: 4,
    emoji: "🌅",
    accent: "from-saffron-300 to-saffron-500",
  },
  {
    id: "abhang-form",
    category: { en: "Sant Sahitya", mr: "संत साहित्य" },
    title: {
      en: "The Abhang: Poetry That Cannot Be Broken",
      mr: "अभंग: न मोडणारी कविता",
    },
    excerpt: {
      en: "What makes the Abhang form endure across seven centuries of devotional song?",
      mr: "सात शतकांच्या भक्तिगीतांमध्ये अभंग प्रकार टिकून राहण्याचे रहस्य काय?",
    },
    date: "2026-04-18",
    readTime: 7,
    emoji: "🪶",
    accent: "from-maroon-400 to-maroon-600",
  },
  {
    id: "pandharpur-history",
    category: { en: "History", mr: "इतिहास" },
    title: {
      en: "Pandharpur: The Heart of the Warkari World",
      mr: "पंढरपूर: वारकरी विश्वाचे हृदय",
    },
    excerpt: {
      en: "How a town on the banks of the Chandrabhaga became the spiritual centre of Maharashtra.",
      mr: "चंद्रभागेच्या तीरावरील एक गाव महाराष्ट्राचे आध्यात्मिक केंद्र कसे बनले.",
    },
    date: "2026-04-09",
    readTime: 9,
    emoji: "🛕",
    accent: "from-saffron-500 to-maroon-700",
  },
  {
    id: "eknath-bharud",
    category: { en: "Sant Sahitya", mr: "संत साहित्य" },
    title: {
      en: "Sant Eknath's Bharud: Teaching Through Play",
      mr: "संत एकनाथांचे भारुड: खेळातून शिकवण",
    },
    excerpt: {
      en: "The witty, dramatic Bharud form carried deep philosophy in the language of the everyday.",
      mr: "विनोदी, नाट्यमय भारुड प्रकाराने रोजच्या भाषेत सखोल तत्त्वज्ञान पोहोचवले.",
    },
    date: "2026-03-30",
    readTime: 6,
    emoji: "🎭",
    accent: "from-tulsi-400 to-saffron-500",
  },
];

/* ------------------------------------------------------------------ */
/* Festivals / spiritual calendar                                      */
/* ------------------------------------------------------------------ */

export interface Festival {
  id: string;
  date: string; // ISO
  name: Localized;
  place: Localized;
  type: "ekadashi" | "wari" | "festival" | "samadhi";
  desc: Localized;
}

export const festivals: Festival[] = [
  {
    id: "palkhi-prasthan",
    date: "2026-06-25",
    name: { en: "Palkhi Prasthan — Dehu & Alandi", mr: "पालखी प्रस्थान — देहू व आळंदी" },
    place: { en: "Dehu / Alandi", mr: "देहू / आळंदी" },
    type: "wari",
    desc: {
      en: "The Palkhis of Sant Tukaram and Sant Dnyaneshwar begin their journey toward Pandharpur.",
      mr: "संत तुकाराम व संत ज्ञानेश्वर यांच्या पालख्या पंढरपूरकडे प्रस्थान करतात.",
    },
  },
  {
    id: "ashadhi-ekadashi",
    date: "2026-07-25",
    name: { en: "Ashadhi Ekadashi", mr: "आषाढी एकादशी" },
    place: { en: "Pandharpur", mr: "पंढरपूर" },
    type: "ekadashi",
    desc: {
      en: "The grandest day of the Warkari year — lakhs of devotees reach Pandharpur for Vitthal's darshan.",
      mr: "वारकरी वर्षातील सर्वांत मोठा दिवस — लाखो भाविक विठ्ठल दर्शनासाठी पंढरपुरी पोहोचतात.",
    },
  },
  {
    id: "gurupournima",
    date: "2026-07-29",
    name: { en: "Gurupournima", mr: "गुरुपौर्णिमा" },
    place: { en: "Across Maharashtra", mr: "महाराष्ट्रभर" },
    type: "festival",
    desc: {
      en: "A day to honour the Guru and the unbroken lineage of teachers.",
      mr: "गुरू व अखंड गुरुपरंपरेचा सन्मान करण्याचा दिवस.",
    },
  },
  {
    id: "kartiki-ekadashi",
    date: "2026-11-20",
    name: { en: "Kartiki Ekadashi", mr: "कार्तिकी एकादशी" },
    place: { en: "Pandharpur", mr: "पंढरपूर" },
    type: "ekadashi",
    desc: {
      en: "The second great pilgrimage to Pandharpur, marking the end of Chaturmas.",
      mr: "चातुर्मास समाप्तीची, पंढरपूरची दुसरी मोठी वारी.",
    },
  },
  {
    id: "mauli-samadhi",
    date: "2026-12-08",
    name: { en: "Dnyaneshwar Mauli Samadhi Sohala", mr: "ज्ञानेश्वर माउली समाधी सोहळा" },
    place: { en: "Alandi", mr: "आळंदी" },
    type: "samadhi",
    desc: {
      en: "Commemoration of Sant Dnyaneshwar's Sanjeevan Samadhi at Alandi.",
      mr: "आळंदी येथे संत ज्ञानेश्वरांच्या संजीवन समाधीचा स्मृतिदिन.",
    },
  },
  {
    id: "tukaram-beej",
    date: "2027-03-09",
    name: { en: "Tukaram Beej", mr: "तुकाराम बीज" },
    place: { en: "Dehu", mr: "देहू" },
    type: "samadhi",
    desc: {
      en: "The day Sant Tukaram is believed to have ascended to Vaikuntha, observed at Dehu.",
      mr: "संत तुकाराम वैकुंठगमन झाल्याचा, देहू येथे पाळला जाणारा दिवस.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  quote: Localized;
  name: string;
  role: Localized;
}

export const testimonials: Testimonial[] = [
  {
    quote: {
      en: "For the first time, my children abroad can read the Gatha and hear Kirtan in our own language. This platform brought our heritage home.",
      mr: "परदेशातील माझ्या मुलांना प्रथमच आपल्या भाषेत गाथा वाचता व कीर्तन ऐकता येते. या व्यासपीठाने आमचा वारसा घरी आणला.",
    },
    name: "Suhas Patil",
    role: { en: "Warkari, Toronto", mr: "वारकरी, टोरांटो" },
  },
  {
    quote: {
      en: "The personal study notes changed how I read Abhangs. My reflections from a year ago now teach me as much as the verses.",
      mr: "वैयक्तिक चिंतन सुविधेने माझे अभंग वाचन बदलले. वर्षभरापूर्वीच्या नोंदी आता चरणांइतक्याच शिकवतात.",
    },
    name: "Dr. Meera Joshi",
    role: { en: "Educator, Pune", mr: "शिक्षिका, पुणे" },
  },
  {
    quote: {
      en: "As a Kirtankar, the verified directory connected me with Dindis I would never have reached otherwise.",
      mr: "कीर्तनकार म्हणून, पडताळणीकृत निर्देशिकेने मला अशा दिंड्यांशी जोडले ज्यांच्यापर्यंत मी कधीच पोहोचलो नसतो.",
    },
    name: "H.B.P. Ramdas Maharaj",
    role: { en: "Kirtankar, Satara", mr: "कीर्तनकार, सातारा" },
  },
];

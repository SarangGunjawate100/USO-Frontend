import type { Localized } from "../i18n";

/** Identifier for an icon exported from `components/icons.tsx`. */
export type IconKey =
  | "headphones"
  | "video"
  | "leaf"
  | "kids"
  | "map"
  | "temple"
  | "scroll"
  | "mic"
  | "book"
  | "search"
  | "om";

export interface EcosystemFeature {
  slug: string;
  icon: IconKey;
  /** Tailwind gradient classes for the feature's accent surface. */
  accent: string;
  badge: Localized;
  title: Localized;
  tagline: Localized;
  intro: Localized;
  highlights: Localized[];
}

/**
 * The "Ecosystem" features (Website Structure v1.1). Each entry is rendered
 * by the shared `EcosystemPage` at `/explore/:slug` and listed in the
 * navbar's Explore menu.
 */
export const ecosystem: EcosystemFeature[] = [
  {
    slug: "audio-video-books",
    icon: "video",
    accent: "from-maroon-600 to-maroon-800",
    badge: { en: "Multimedia", mr: "मल्टिमिडिया" },
    title: { en: "Audio & Video Books", mr: "ऑडिओ आणि व्हिडिओ ग्रंथ" },
    tagline: {
      en: "Cinematic, high-resolution retellings of timeless spiritual texts.",
      mr: "कालातीत आध्यात्मिक ग्रंथांचे उच्च-दर्जाचे चित्रमय सादरीकरण.",
    },
    intro: {
      en: "Experience the Abhangs and Ovis as immersive audio narrations and beautifully shot visual concepts — perfect for listening on your daily commute or watching with family.",
      mr: "अभंग आणि ओव्या आता सखोल ध्वनी-निवेदन व सुंदर चित्रमय रूपात अनुभवा — प्रवासात ऐकण्यासाठी किंवा कुटुंबासह पाहण्यासाठी आदर्श.",
    },
    highlights: [
      { en: "Studio-quality podcast series on Warkari philosophy", mr: "वारकरी तत्त्वज्ञानावरील स्टुडिओ-दर्जाची पॉडकास्ट मालिका" },
      { en: "Cinematic visual concepts of the Gatha", mr: "गाथेचे चित्रमय दृश्य सादरीकरण" },
      { en: "Offline downloads for distraction-free listening", mr: "ऑफलाइन डाउनलोड सुविधा" },
    ],
  },
  {
    slug: "daily-practice",
    icon: "leaf",
    accent: "from-tulsi-500 to-tulsi-600",
    badge: { en: "नित्यसाधना", mr: "नित्यसाधना" },
    title: { en: "Daily Practice", mr: "नित्यसाधना" },
    tagline: {
      en: "Guided routines that turn devotion into a gentle daily rhythm.",
      mr: "भक्तीला सौम्य दैनंदिन लयीत रूपांतरित करणाऱ्या मार्गदर्शित साधना.",
    },
    intro: {
      en: "Follow structured morning and evening practices — Harinaam, Abhang recitation, and reflective reading — designed to fit naturally into a modern day.",
      mr: "हरिनाम, अभंग पठण आणि चिंतनशील वाचन यांचा समावेश असलेल्या प्रभात व सायंकाळच्या साधना आधुनिक दिनक्रमात सहज सामावतात.",
    },
    highlights: [
      { en: "Customisable morning & evening saadhana plans", mr: "सानुकूल प्रभात व सायं साधना आराखडे" },
      { en: "Streak tracking and gentle reminders", mr: "सातत्य नोंद व सौम्य स्मरणपत्रे" },
      { en: "Curated Abhang for every mood", mr: "प्रत्येक भावनेसाठी निवडक अभंग" },
    ],
  },
  {
    slug: "kids-learning",
    icon: "kids",
    accent: "from-saffron-400 to-saffron-600",
    badge: { en: "Ages 4–10", mr: "वय ४–१०" },
    title: { en: "Kids Learning", mr: "बाल शिक्षण" },
    tagline: {
      en: "Beautifully illustrated stories that plant the first seeds of bhakti.",
      mr: "भक्तीचे पहिले बीज रुजवणाऱ्या सुंदर सचित्र कथा.",
    },
    intro: {
      en: "Interactive storybooks like Maulichi Goshta bring saints and values to life for young minds through colourful art, narration, and playful activities.",
      mr: "‘माउलीची गोष्ट’ सारखी संवादात्मक चित्रकथा रंगीत चित्रे, निवेदन व खेळातून संत व मूल्ये बालमनात जिवंत करते.",
    },
    highlights: [
      { en: "Animated storybooks with read-along narration", mr: "वाचन-सहित निवेदनासह सजीव चित्रकथा" },
      { en: "Value-based activities and colouring sheets", mr: "मूल्याधारित उपक्रम व रंगकाम पाने" },
      { en: "Safe, ad-free environment for children", mr: "मुलांसाठी सुरक्षित, जाहिरात-मुक्त वातावरण" },
    ],
  },
  {
    slug: "pilgrimage",
    icon: "map",
    accent: "from-maroon-500 to-saffron-700",
    badge: { en: "वारी रूट", mr: "वारी रूट" },
    title: { en: "Pilgrimage Ecosystem", mr: "वारी परिसंस्था" },
    tagline: {
      en: "Interactive maps, safety guides and live updates for the Wari.",
      mr: "वारीसाठी संवादात्मक नकाशे, सुरक्षा मार्गदर्शन व थेट अद्ययावत माहिती.",
    },
    intro: {
      en: "Plan and follow the sacred journey from Dehu and Alandi to Pandharpur with stage-by-stage routes, rest points, weather alerts and real-time Dindi tracking.",
      mr: "देहू व आळंदी ते पंढरपूर ही पवित्र वाटचाल टप्प्याटप्प्याने नकाशे, विश्रांती स्थळे, हवामान सूचना व थेट दिंडी मागोव्यासह नियोजित करा.",
    },
    highlights: [
      { en: "Stage-wise interactive route maps", mr: "टप्पानिहाय संवादात्मक मार्ग नकाशे" },
      { en: "Safety, health and rest-point guides", mr: "सुरक्षा, आरोग्य व विश्रांती स्थळ मार्गदर्शन" },
      { en: "Live Dindi location and weather alerts", mr: "थेट दिंडी स्थान व हवामान सूचना" },
    ],
  },
  {
    slug: "live-darshan",
    icon: "temple",
    accent: "from-maroon-700 to-maroon-900",
    badge: { en: "Live", mr: "थेट" },
    title: { en: "Daily & Live Darshan", mr: "दैनंदिन व थेट दर्शन" },
    tagline: {
      en: "High-quality streams from Pandharpur, Dehu, Alandi and beyond.",
      mr: "पंढरपूर, देहू, आळंदी आणि इतर क्षेत्रांतून उच्च-दर्जाचे थेट प्रक्षेपण.",
    },
    intro: {
      en: "Join daily Kakad Aarti and festival Darshan from major temples through reliable, high-definition live streams — wherever you are in the world.",
      mr: "जगाच्या कोणत्याही कोपऱ्यातून प्रमुख मंदिरांतील दैनंदिन काकड आरती व उत्सव दर्शन विश्वासार्ह उच्च-दर्जाच्या थेट प्रक्षेपणाद्वारे अनुभवा.",
    },
    highlights: [
      { en: "Scheduled daily Aarti streams", mr: "नियोजित दैनंदिन आरती प्रक्षेपण" },
      { en: "Festival and Ekadashi special Darshan", mr: "उत्सव व एकादशी विशेष दर्शन" },
      { en: "Stream archive for missed Darshan", mr: "चुकलेल्या दर्शनासाठी संग्रह" },
    ],
  },
  {
    slug: "study-notes",
    icon: "scroll",
    accent: "from-tulsi-500 to-maroon-600",
    badge: { en: "वैयक्तिक चिंतन", mr: "वैयक्तिक चिंतन" },
    title: { en: "Personal Study Notes", mr: "वैयक्तिक चिंतन" },
    tagline: {
      en: "Write your own reflection beside every Abhang and Ovi.",
      mr: "प्रत्येक अभंग व ओवीशेजारी आपले स्वतःचे चिंतन लिहा.",
    },
    intro: {
      en: "A private reflection space attached to every verse lets you record your own meaning (अर्थ), revisit insights over time, and watch your understanding deepen.",
      mr: "प्रत्येक चरणाशी जोडलेली खाजगी चिंतन-जागा आपल्याला स्वतःचा अर्थ नोंदवण्याची, कालांतराने पुन्हा पाहण्याची व समज सखोल होताना अनुभवण्याची मुभा देते.",
    },
    highlights: [
      { en: "Private notes saved to your profile", mr: "आपल्या प्रोफाइलमध्ये जतन होणाऱ्या खाजगी नोंदी" },
      { en: "Search and revisit your reflections", mr: "आपले चिंतन शोधा व पुन्हा पाहा" },
      { en: "Optional sharing with study circles", mr: "अभ्यास मंडळांसह ऐच्छिक सामायिकरण" },
    ],
  },
  {
    slug: "heritage-portal",
    icon: "temple",
    accent: "from-maroon-600 to-maroon-800",
    badge: { en: "Conservation", mr: "संवर्धन" },
    title: { en: "Heritage Site Conservation", mr: "तीर्थक्षेत्र संवर्धन" },
    tagline: {
      en: "Coordinating the care of sacred sites like Dehu and Alandi.",
      mr: "देहू, आळंदीसारख्या पवित्र स्थळांच्या जतनाचे समन्वय.",
    },
    intro: {
      en: "A dedicated hub for organising clean-up drives, committee meetings and the preservation of historic structures at sacred sites.",
      mr: "स्वच्छता मोहिमा, समिती बैठका व ऐतिहासिक वास्तूंचे जतन यांचे आयोजन करणारे समर्पित केंद्र.",
    },
    highlights: [
      { en: "Volunteer-driven clean-up drives", mr: "स्वयंसेवक-चालित स्वच्छता मोहिमा" },
      { en: "Committee meeting coordination", mr: "समिती बैठक समन्वय" },
      { en: "Heritage structure preservation projects", mr: "वारसा वास्तू जतन प्रकल्प" },
    ],
  },
  {
    slug: "directory",
    icon: "mic",
    accent: "from-saffron-500 to-maroon-600",
    badge: { en: "Verified", mr: "पडताळणीकृत" },
    title: { en: "Dindi & Kirtankar Directory", mr: "दिंडी व कीर्तनकार निर्देशिका" },
    tagline: {
      en: "A trusted, searchable database of authentic Dindis and Kirtankars.",
      mr: "अस्सल दिंडी व कीर्तनकारांची विश्वासार्ह, शोधयोग्य निर्देशिका.",
    },
    intro: {
      en: "Discover and book verified Dindis, Kirtankars and Pravachankars for your events through a transparent, community-vetted directory.",
      mr: "पारदर्शक, समाज-पडताळणीकृत निर्देशिकेद्वारे आपल्या कार्यक्रमांसाठी पडताळणीकृत दिंडी, कीर्तनकार व प्रवचनकार शोधा व नोंदणी करा.",
    },
    highlights: [
      { en: "Verified profiles with ratings", mr: "मानांकनासह पडताळणीकृत प्रोफाइल" },
      { en: "Search by region, language and tradition", mr: "प्रदेश, भाषा व परंपरेनुसार शोध" },
      { en: "Direct booking and enquiry system", mr: "थेट नोंदणी व चौकशी प्रणाली" },
    ],
  },
  {
    slug: "zen-mode",
    icon: "book",
    accent: "from-gray-700 to-gray-900",
    badge: { en: "Zen Mode", mr: "झेन मोड" },
    title: { en: "Distraction-Free Reading", mr: "एकाग्र वाचन" },
    tagline: {
      en: "A calm, menu-free layout optimised for deep focus.",
      mr: "सखोल एकाग्रतेसाठी शांत, मेनू-मुक्त रचना.",
    },
    intro: {
      en: "Zen Mode strips away every menu and colour, leaving only the text — tuned for long, focused reading on screens and e-paper notebooks alike.",
      mr: "झेन मोड प्रत्येक मेनू व रंग दूर करून केवळ मजकूर ठेवतो — पडदे व ई-पेपर वहीवर दीर्घ, एकाग्र वाचनासाठी अनुकूल.",
    },
    highlights: [
      { en: "Pure typography, zero clutter", mr: "शुद्ध अक्षररचना, शून्य गोंधळ" },
      { en: "E-paper and dark reading themes", mr: "ई-पेपर व गडद वाचन रचना" },
      { en: "Adjustable text size and spacing", mr: "समायोज्य अक्षर-आकार व अंतर" },
    ],
  },
  {
    slug: "semantic-search",
    icon: "search",
    accent: "from-tulsi-400 to-tulsi-600",
    badge: { en: "AI Assisted", mr: "एआय सहाय्यित" },
    title: { en: "Semantic Search", mr: "आशयाधारित शोध" },
    tagline: {
      en: "Find verses by feeling and meaning — not just exact titles.",
      mr: "केवळ शीर्षक नव्हे, तर भावना व अर्थानुसार चरण शोधा.",
    },
    intro: {
      en: "Ask in your own words — describe a feeling, a moral question or a life situation — and our intelligent search surfaces the verses and teachings that speak to it.",
      mr: "आपल्या शब्दांत विचारा — एखादी भावना, नैतिक प्रश्न किंवा जीवनप्रसंग सांगा — आणि बुद्धिमान शोध त्याला साजेसे चरण व उपदेश समोर आणतो.",
    },
    highlights: [
      { en: "Search by emotion or life question", mr: "भावना वा जीवनप्रश्नानुसार शोध" },
      { en: "Understands Marathi and English queries", mr: "मराठी व इंग्रजी प्रश्न समजते" },
      { en: "Surfaces related Abhangs and Ovis", mr: "संबंधित अभंग व ओव्या समोर आणते" },
    ],
  },
  {
    slug: "community-portal",
    icon: "om",
    accent: "from-maroon-700 to-maroon-900",
    badge: { en: "Private Portal", mr: "खाजगी पोर्टल" },
    title: { en: "Temple Community Portal", mr: "मंदिर समुदाय पोर्टल" },
    tagline: {
      en: "A secure space for temple authorities and verified coordinators.",
      mr: "मंदिर अधिकारी व पडताळणीकृत समन्वयकांसाठी सुरक्षित जागा.",
    },
    intro: {
      en: "Verified community leaders, coordinators and temple authorities access a private portal to manage events, announcements and on-ground coordination.",
      mr: "पडताळणीकृत समाज नेते, समन्वयक व मंदिर अधिकारी कार्यक्रम, घोषणा व प्रत्यक्ष समन्वय व्यवस्थापित करण्यासाठी खाजगी पोर्टल वापरतात.",
    },
    highlights: [
      { en: "Invitation-only verified access", mr: "केवळ निमंत्रणाद्वारे पडताळणीकृत प्रवेश" },
      { en: "Event and announcement management", mr: "कार्यक्रम व घोषणा व्यवस्थापन" },
      { en: "Coordination tools for committees", mr: "समित्यांसाठी समन्वय साधने" },
    ],
  },
];

export function getFeature(slug?: string) {
  return ecosystem.find((f) => f.slug === slug);
}

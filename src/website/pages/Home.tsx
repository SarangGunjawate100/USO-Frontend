import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import {
  Btn,
  Container,
  Pill,
  Section,
  SectionHeading,
  usePageTitle,
} from "../components/ui";
import { MandalaRays } from "../components/Ornament";
import {
  BookIcon,
  HeadphonesIcon,
  KidsIcon,
  LeafIcon,
  QuoteIcon,
  ScrollIcon,
  SunIcon,
  TempleIcon,
  ArrowRightIcon,
} from "../components/icons";
import {
  blogPosts,
  courses,
  featuredAbhang,
  festivals,
  libraryCategories,
  products,
  stats,
  testimonials,
} from "../data/site";

function daysUntil(iso: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((new Date(iso).getTime() - today.getTime()) / 86400000);
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  const { t } = useTranslation();
  const loc = useLocalized();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-saffron-100 via-cream-50 to-cream-50">
      {/* Backdrop ornaments */}
      <div className="pointer-events-none absolute inset-0 uso-paper opacity-60" />
      <MandalaRays className="pointer-events-none absolute -top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 text-saffron-300/40 uso-spin-slow" />
      <div className="pointer-events-none absolute -left-10 top-32 h-40 w-40 rounded-full bg-saffron-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 top-48 h-48 w-48 rounded-full bg-tulsi-400/20 blur-3xl" />

      <Container className="relative">
        <div className="flex flex-col items-center py-20 text-center sm:py-28">
          <Pill className="uso-rise">
            <span className="font-marathi">॥ जय हरी विठ्ठल ॥</span>
          </Pill>

          <h1
            className="uso-rise mt-7 max-w-4xl font-display text-4xl leading-[1.08] text-maroon-900 text-balance sm:text-6xl md:text-[4.4rem]"
            style={{ animationDelay: "80ms" }}
          >
            {t("Walk the timeless path of the ")}
            <span className="relative whitespace-nowrap text-saffron-600">
              {t("Warkari")}
              <svg
                viewBox="0 0 300 14"
                className="absolute -bottom-2 left-0 h-3 w-full text-saffron-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              >
                <path d="M4 9c70-8 220-8 292 0" />
              </svg>
            </span>{" "}
            {t("tradition")}
          </h1>

          <p
            className="uso-rise mt-7 max-w-2xl text-base leading-relaxed text-maroon-600/80 sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {t(
              "A premium digital home for Sant Sahitya, the Gurukul, the Wari and a worldwide community of seekers — bringing seven centuries of devotion to your fingertips."
            )}
          </p>

          <div
            className="uso-rise mt-9 flex flex-wrap items-center justify-center gap-4"
            style={{ animationDelay: "240ms" }}
          >
            <Btn to="/courses" size="lg" withArrow>
              {t("Begin Your Journey")}
            </Btn>
            <Btn to="/library" size="lg" variant="outline">
              {t("Explore the Library")}
            </Btn>
          </div>

          {/* Stats */}
          <div
            className="uso-rise mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-cream-300 bg-cream-300 shadow-xl shadow-maroon-900/5 sm:grid-cols-4"
            style={{ animationDelay: "320ms" }}
          >
            {stats.map((s) => (
              <div key={s.value} className="bg-cream-50 px-4 py-6">
                <div className="font-display text-3xl font-semibold text-saffron-600">
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-medium text-maroon-500">
                  {loc(s.label)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Offerings                                                            */
/* ------------------------------------------------------------------ */

const offerings = [
  {
    icon: ScrollIcon,
    to: "/library",
    accent: "from-saffron-400 to-saffron-600",
    title: { en: "संत साहित्य Library", mr: "संत साहित्य ग्रंथालय" },
    desc: {
      en: "A digital archive of Abhangs, Ovis and historical texts.",
      mr: "अभंग, ओव्या व ऐतिहासिक ग्रंथांचे डिजिटल भांडार.",
    },
  },
  {
    icon: BookIcon,
    to: "/courses",
    accent: "from-tulsi-400 to-tulsi-600",
    title: { en: "Warkari Gurukul", mr: "वारकरी गुरुकुल" },
    desc: {
      en: "Structured, multi-level courses in the living tradition.",
      mr: "जिवंत परंपरेतील स्तरबद्ध अभ्यासक्रम.",
    },
  },
  {
    icon: HeadphonesIcon,
    to: "/explore/audio-video-books",
    accent: "from-maroon-500 to-maroon-700",
    title: { en: "Audio & Video Books", mr: "ऑडिओ व व्हिडिओ ग्रंथ" },
    desc: {
      en: "Cinematic, immersive retellings of sacred texts.",
      mr: "ग्रंथांचे चित्रमय, सखोल सादरीकरण.",
    },
  },
  {
    icon: LeafIcon,
    to: "/explore/daily-practice",
    accent: "from-tulsi-500 to-tulsi-600",
    title: { en: "नित्यसाधना", mr: "नित्यसाधना" },
    desc: {
      en: "Guided daily routines for a gentle spiritual rhythm.",
      mr: "सौम्य आध्यात्मिक लयीसाठी मार्गदर्शित साधना.",
    },
  },
  {
    icon: TempleIcon,
    to: "/explore/live-darshan",
    accent: "from-maroon-600 to-maroon-800",
    title: { en: "Live दर्शन", mr: "थेट दर्शन" },
    desc: {
      en: "High-definition daily streams from major temples.",
      mr: "प्रमुख मंदिरांतून उच्च-दर्जाचे थेट प्रक्षेपण.",
    },
  },
  {
    icon: KidsIcon,
    to: "/explore/kids-learning",
    accent: "from-saffron-400 to-saffron-600",
    title: { en: "Kids Learning", mr: "बाल शिक्षण" },
    desc: {
      en: "Illustrated storybooks that plant the seeds of bhakti.",
      mr: "भक्तीचे बीज रुजवणाऱ्या सचित्र कथा.",
    },
  },
];

function Offerings() {
  const { t } = useTranslation();
  const loc = useLocalized();
  return (
    <Section className="relative">
      <Container>
        <SectionHeading
          kicker={t("One Ecosystem")}
          title={t("Everything the tradition holds, in one place")}
          subtitle={t(
            "From ancient texts to live darshan and children's stories — explore the many doors into Warkari life."
          )}
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((o, i) => {
            const Icon = o.icon;
            return (
              <Link
                key={o.to + i}
                to={o.to}
                className="group relative overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-saffron-300 hover:shadow-xl hover:shadow-maroon-900/10"
              >
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${o.accent} text-cream-50 shadow-lg`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-maroon-800">
                  {loc(o.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-maroon-600/80">
                  {loc(o.desc)}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-600">
                  {t("Discover")}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Featured Abhang                                                      */
/* ------------------------------------------------------------------ */

function AbhangShowcase() {
  const { t } = useTranslation();
  const loc = useLocalized();
  return (
    <section className="relative overflow-hidden bg-maroon-800 py-20 text-cream-100 sm:py-28">
      <MandalaRays className="pointer-events-none absolute -right-32 top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 text-gold-500/10 uso-spin-slow" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-maroon-900/60 via-transparent to-saffron-700/10" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <QuoteIcon className="mx-auto h-10 w-10 text-gold-400" />
          <span className="mt-4 block font-marathi-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
            {t("Abhang of the Day")}
          </span>
          <blockquote className="mt-6 space-y-1 font-marathi text-2xl leading-relaxed text-cream-50 sm:text-3xl">
            {featuredAbhang.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </blockquote>
          <p className="mt-7 text-sm italic leading-relaxed text-cream-200/75 sm:text-base">
            “{loc(featuredAbhang.meaning)}”
          </p>
          <p className="mt-5 font-display text-lg text-gold-300">
            — {loc(featuredAbhang.saint)}
          </p>
          <div className="mt-9">
            <Btn to="/library" variant="light" withArrow>
              {t("Read more in the Library")}
            </Btn>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Calendar strip                                                       */
/* ------------------------------------------------------------------ */

function CalendarStrip() {
  const { t } = useTranslation();
  const loc = useLocalized();
  const upcoming = festivals
    .map((f) => ({ ...f, days: daysUntil(f.date) }))
    .filter((f) => f.days >= 0)
    .slice(0, 3);

  return (
    <Section className="bg-cream-100">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            kicker={t("उत्सव आणि दिनदर्शिका")}
            title={t("The road to Pandharpur")}
          />
          <Btn to="/calendar" variant="ghost" withArrow>
            {t("Full calendar")}
          </Btn>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {upcoming.map((f) => (
            <div
              key={f.id}
              className="relative overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 p-6"
            >
              <div className="flex items-center justify-between">
                <SunIcon className="h-7 w-7 text-saffron-500" />
                <span className="rounded-full bg-saffron-100 px-3 py-1 text-xs font-bold text-saffron-700">
                  {f.days === 0
                    ? t("Today")
                    : t("{{count}} days to go", { count: f.days })}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-maroon-800">
                {loc(f.name)}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-saffron-600">
                {new Date(f.date).toLocaleDateString(undefined, {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}{" "}
                · {loc(f.place)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-maroon-600/80">
                {loc(f.desc)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Library + Courses preview                                            */
/* ------------------------------------------------------------------ */

function LibraryPreview() {
  const { t } = useTranslation();
  const loc = useLocalized();
  return (
    <Section>
      <Container>
        <SectionHeading
          kicker={t("संत साहित्य")}
          title={t("A comprehensive digital archive")}
          subtitle={t(
            "Browse curated collections of the saints' words — searchable, annotated and open to all."
          )}
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {libraryCategories.map((c) => (
            <Link
              key={c.name.en}
              to="/library"
              className="group flex items-start gap-4 rounded-2xl border border-cream-300 bg-cream-50 p-6 transition hover:border-saffron-300 hover:bg-saffron-50"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-maroon-700 text-cream-100">
                <ScrollIcon className="h-6 w-6" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-semibold text-maroon-800">
                    {loc(c.name)}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-maroon-600/80">{loc(c.desc)}</p>
                <span className="mt-2 inline-block text-xs font-bold uppercase tracking-wide text-saffron-600">
                  {c.count}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function CoursesPreview() {
  const { t } = useTranslation();
  const loc = useLocalized();
  return (
    <Section className="bg-cream-100">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            kicker={t("Online Gurukul")}
            title={t("Learn, level by level")}
          />
          <Btn to="/courses" variant="ghost" withArrow>
            {t("All courses")}
          </Btn>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {courses.map((c) => (
            <Link
              key={c.id}
              to="/courses"
              className="group overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-maroon-900/10"
            >
              <div
                className={`flex h-32 items-end bg-gradient-to-br ${c.accent} p-5`}
              >
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                  {loc(c.level)}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-maroon-800">
                  {loc(c.title)}
                </h3>
                <p className="mt-2 text-sm text-maroon-600/80">{loc(c.desc)}</p>
                <div className="mt-4 flex items-center gap-4 text-xs font-medium text-saffron-600">
                  <span>📚 {c.lessons} {t("lessons")}</span>
                  <span>⏳ {loc(c.duration)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Shop preview                                                         */
/* ------------------------------------------------------------------ */

function ShopPreview() {
  const { t, i18n } = useTranslation();
  const loc = useLocalized();
  return (
    <Section>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            kicker={t("The Shop")}
            title={t("Gatha, books & sacred goods")}
          />
          <Btn to="/shop" variant="ghost" withArrow>
            {t("Visit the shop")}
          </Btn>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <Link
              key={p.id}
              to="/shop"
              className="group overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-maroon-900/10"
            >
              <div
                className={`flex h-40 items-center justify-center bg-gradient-to-br ${p.accent} text-6xl`}
              >
                <span className="transition-transform duration-300 group-hover:scale-110">
                  {p.emoji}
                </span>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-saffron-600">
                  {loc(p.category)}
                </p>
                <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-maroon-800">
                  {loc(p.name)}
                </h3>
                <p className="mt-2 font-display text-lg font-semibold text-maroon-700">
                  ₹{p.price.toLocaleString(i18n.language === "mr" ? "mr-IN" : "en-IN")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                         */
/* ------------------------------------------------------------------ */

function Testimonials() {
  const { t } = useTranslation();
  const loc = useLocalized();
  return (
    <Section className="bg-cream-100">
      <Container>
        <SectionHeading
          kicker={t("Voices of the Sampradaya")}
          title={t("Loved by seekers worldwide")}
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((tm) => (
            <figure
              key={tm.name}
              className="flex flex-col rounded-2xl border border-cream-300 bg-cream-50 p-7"
            >
              <QuoteIcon className="h-8 w-8 text-saffron-400" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-maroon-700">
                “{loc(tm.quote)}”
              </blockquote>
              <figcaption className="mt-6 border-t border-cream-300 pt-4">
                <div className="font-display text-lg font-semibold text-maroon-800">
                  {tm.name}
                </div>
                <div className="text-xs font-medium text-saffron-600">
                  {loc(tm.role)}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Blog teaser                                                          */
/* ------------------------------------------------------------------ */

function BlogTeaser() {
  const { t } = useTranslation();
  const loc = useLocalized();
  return (
    <Section>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            kicker={t("From the Blog")}
            title={t("Reflections & writings")}
          />
          <Btn to="/blog" variant="ghost" withArrow>
            {t("Read all articles")}
          </Btn>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((p) => (
            <Link
              key={p.id}
              to="/blog"
              className="group overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-maroon-900/10"
            >
              <div
                className={`flex h-36 items-center justify-center bg-gradient-to-br ${p.accent} text-5xl`}
              >
                {p.emoji}
              </div>
              <div className="p-6">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-saffron-600">
                  {loc(p.category)}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-maroon-800 group-hover:text-saffron-700">
                  {loc(p.title)}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-maroon-600/80">
                  {loc(p.excerpt)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Donation CTA                                                         */
/* ------------------------------------------------------------------ */

function DonationCTA() {
  const { t } = useTranslation();
  return (
    <Section>
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-saffron-500 via-saffron-600 to-maroon-700 px-8 py-14 text-center text-cream-50 sm:px-16 sm:py-20">
          <MandalaRays className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 text-cream-50/10 uso-spin-slow" />
          <div className="relative mx-auto max-w-2xl">
            <span className="font-marathi-sans text-xs font-semibold uppercase tracking-[0.25em] text-cream-100/80">
              {t("देणगी आणि सहभाग")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              {t("Help carry the tradition forward")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cream-100/85 sm:text-base">
              {t(
                "Your contribution funds the Gurukul, Annadaan during the Wari, and the preservation of our sacred heritage — every offering matters."
              )}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Btn to="/donation" variant="light" size="lg" withArrow>
                {t("Make a Donation")}
              </Btn>
              <Btn to="/about" variant="outline" size="lg" className="border-cream-100/60 text-cream-50 hover:border-cream-50 hover:text-cream-50">
                {t("Our Mission")}
              </Btn>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

export default function Home() {
  usePageTitle("Home");
  return (
    <>
      <Hero />
      <Offerings />
      <AbhangShowcase />
      <CalendarStrip />
      <LibraryPreview />
      <CoursesPreview />
      <ShopPreview />
      <Testimonials />
      <BlogTeaser />
      <DonationCTA />
    </>
  );
}

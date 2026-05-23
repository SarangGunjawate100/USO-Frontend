import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import {
  Btn,
  Container,
  PageBanner,
  Section,
  SectionHeading,
  usePageTitle,
} from "../components/ui";
import { CheckIcon } from "../components/icons";
import { courses } from "../data/site";

const steps = [
  {
    n: "01",
    title: { en: "Enrol & set your pace", mr: "नोंदणी करा व गती ठरवा" },
    desc: {
      en: "Join free or premium tracks and learn whenever suits your routine.",
      mr: "मोफत वा प्रीमियम मार्ग निवडा आणि आपल्या सोयीने शिका.",
    },
  },
  {
    n: "02",
    title: { en: "Learn from gurus", mr: "गुरूंकडून शिका" },
    desc: {
      en: "Video lessons, recitation practice and live doubt-clearing sessions.",
      mr: "व्हिडिओ धडे, पठण सराव व थेट शंका-निरसन सत्रे.",
    },
  },
  {
    n: "03",
    title: { en: "Reflect & practise", mr: "चिंतन व सराव करा" },
    desc: {
      en: "Apply teachings through guided saadhana and personal study notes.",
      mr: "मार्गदर्शित साधना व वैयक्तिक चिंतनातून शिकवण आचरणात आणा.",
    },
  },
  {
    n: "04",
    title: { en: "Earn recognition", mr: "मान्यता मिळवा" },
    desc: {
      en: "Complete levels to receive certificates recognised by the Sampradaya.",
      mr: "स्तर पूर्ण करून संप्रदाय-मान्य प्रमाणपत्रे मिळवा.",
    },
  },
];

const perks = [
  { en: "Bilingual lessons in Marathi & English", mr: "मराठी व इंग्रजीत द्विभाषिक धडे" },
  { en: "Downloadable Gatha & study material", mr: "डाउनलोड करण्यायोग्य गाथा व अभ्यास साहित्य" },
  { en: "Live Kirtan & Pravachan practice", mr: "थेट कीर्तन व प्रवचन सराव" },
  { en: "Progress tracking & certificates", mr: "प्रगती नोंद व प्रमाणपत्रे" },
];

export default function Courses() {
  usePageTitle("Gurukul");
  const { t } = useTranslation();
  const loc = useLocalized();

  return (
    <>
      <PageBanner
        kicker={t("Online Warkari Gurukul")}
        title={t("Structured Spiritual Learning")}
        subtitle={t(
          "Multi-level digital education programs that carry the Gurukul tradition into the modern world."
        )}
      />

      {/* Courses */}
      <Section>
        <Container>
          <SectionHeading
            kicker={t("Learning Paths")}
            title={t("Choose your level")}
            subtitle={t(
              "Each path builds on the last — from first steps to leading Kirtan."
            )}
          />
          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {courses.map((c) => (
              <div
                key={c.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-maroon-900/10"
              >
                <div className={`bg-gradient-to-br ${c.accent} p-6`}>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {loc(c.level)}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                    {loc(c.title)}
                  </h3>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-relaxed text-maroon-600/80">
                    {loc(c.desc)}
                  </p>
                  <div className="mt-5 flex items-center gap-4 text-xs font-semibold text-saffron-600">
                    <span>📚 {c.lessons} {t("lessons")}</span>
                    <span>⏳ {loc(c.duration)}</span>
                  </div>
                  <div className="mt-6 flex-1" />
                  <Btn to="/signin" className="w-full" withArrow>
                    {t("Enrol Now")}
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* How it works */}
      <Section className="bg-cream-100">
        <Container>
          <SectionHeading
            kicker={t("How the Gurukul works")}
            title={t("Four steps to begin")}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div
                key={s.n}
                className="relative rounded-2xl border border-cream-300 bg-cream-50 p-6"
              >
                <span className="font-display text-4xl font-semibold text-saffron-300">
                  {s.n}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-maroon-800">
                  {loc(s.title)}
                </h3>
                <p className="mt-2 text-sm text-maroon-600/80">{loc(s.desc)}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Perks + CTA */}
      <Section>
        <Container>
          <div className="grid items-center gap-10 rounded-3xl border border-cream-300 bg-cream-50 p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                kicker={t("What you get")}
                title={t("A complete learning experience")}
              />
              <ul className="mt-6 space-y-3">
                {perks.map((p) => (
                  <li key={p.en} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tulsi-500 text-white">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="text-sm text-maroon-700">{loc(p)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-maroon-700 to-maroon-900 p-8 text-center text-cream-100">
              <p className="font-marathi text-xl text-gold-300">॥ विद्या विनयेन शोभते ॥</p>
              <h3 className="mt-4 font-display text-2xl font-semibold text-cream-50">
                {t("Begin learning today")}
              </h3>
              <p className="mt-2 text-sm text-cream-200/80">
                {t(
                  "Join 40,000+ learners walking the path of knowledge and devotion."
                )}
              </p>
              <div className="mt-6">
                <Btn to="/signin" variant="light" size="lg" withArrow>
                  {t("Create Free Account")}
                </Btn>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

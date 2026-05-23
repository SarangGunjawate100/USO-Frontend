import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import {
  Container,
  PageBanner,
  Section,
  SectionHeading,
  usePageTitle,
} from "../components/ui";
import { CheckIcon, HeartIcon, LeafIcon, OmIcon } from "../components/icons";

const timeline = [
  {
    year: "13th c.",
    title: { en: "Sant Dnyaneshwar", mr: "संत ज्ञानेश्वर" },
    desc: {
      en: "The Dnyaneshwari opens the Gita to all in Marathi, founding the Bhakti path.",
      mr: "ज्ञानेश्वरीने गीता मराठीत सर्वांसाठी खुली केली, भक्तिमार्गाची स्थापना.",
    },
  },
  {
    year: "17th c.",
    title: { en: "Sant Tukaram", mr: "संत तुकाराम" },
    desc: {
      en: "The Abhang Gatha gives the Warkari movement its enduring voice.",
      mr: "अभंग गाथेने वारकरी चळवळीला चिरंतन आवाज दिला.",
    },
  },
  {
    year: "Today",
    title: { en: "The Living Wari", mr: "जिवंत वारी" },
    desc: {
      en: "Lakhs walk to Pandharpur each year, a tradition unbroken for centuries.",
      mr: "दरवर्षी लाखो भाविक पंढरपुरी चालतात, शतकानुशतके अखंड परंपरा.",
    },
  },
  {
    year: "2026",
    title: { en: "USO Warkari", mr: "यूएसओ वारकरी" },
    desc: {
      en: "The tradition steps into the digital age — accessible to seekers worldwide.",
      mr: "परंपरा डिजिटल युगात — जगभरातील साधकांसाठी सुलभ.",
    },
  },
];

const values = [
  {
    icon: OmIcon,
    title: { en: "Authenticity", mr: "अस्सलता" },
    desc: {
      en: "Every text and teaching is sourced and verified with scholarly care.",
      mr: "प्रत्येक ग्रंथ व शिकवण अभ्यासपूर्वक पडताळलेली.",
    },
  },
  {
    icon: HeartIcon,
    title: { en: "Equality", mr: "समता" },
    desc: {
      en: "In the spirit of the saints, the path is open to every seeker, without exception.",
      mr: "संतांच्या भावनेने, मार्ग प्रत्येक साधकासाठी खुला.",
    },
  },
  {
    icon: LeafIcon,
    title: { en: "Preservation", mr: "जतन" },
    desc: {
      en: "We safeguard heritage texts and sacred sites for generations to come.",
      mr: "येणाऱ्या पिढ्यांसाठी वारसा ग्रंथ व पवित्र स्थळांचे रक्षण.",
    },
  },
];

export default function About() {
  usePageTitle("About");
  const { t } = useTranslation();
  const loc = useLocalized();
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageBanner
        kicker={t("About & Contact")}
        title={t("Our Mission & Heritage")}
        subtitle={t(
          "Carrying seven centuries of the Warkari tradition into a connected world."
        )}
      />

      {/* Mission */}
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-marathi text-2xl text-saffron-600">
              ॥ हेचि दान देगा देवा, तुझा विसर न व्हावा ॥
            </p>
            <p className="mt-6 text-lg leading-relaxed text-maroon-700">
              {t(
                "USO Warkari exists to preserve, teach and share the living tradition of the Warkari Sampradaya. We blend reverence for ancient Sant Sahitya with thoughtful technology — so that the philosophy of Dnyaneshwar and Tukaram reaches every home, in every language, across every border."
              )}
            </p>
          </div>
        </Container>
      </Section>

      {/* Timeline */}
      <Section className="bg-cream-100">
        <Container>
          <SectionHeading
            kicker={t("Our Heritage")}
            title={t("Seven centuries of devotion")}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className="relative rounded-2xl border border-cream-300 bg-cream-50 p-6"
              >
                <span className="inline-block rounded-full bg-maroon-700 px-3 py-1 font-display text-sm font-semibold text-cream-100">
                  {item.year}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-maroon-800">
                  {loc(item.title)}
                </h3>
                <p className="mt-2 text-sm text-maroon-600/80">{loc(item.desc)}</p>
                {i < timeline.length - 1 && (
                  <span className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center text-saffron-400 lg:flex">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section>
        <Container>
          <SectionHeading
            kicker={t("What guides us")}
            title={t("Our values")}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title.en}
                  className="rounded-2xl border border-cream-300 bg-cream-50 p-7 text-center"
                >
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-saffron-100 text-saffron-600">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-maroon-800">
                    {loc(v.title)}
                  </h3>
                  <p className="mt-2 text-sm text-maroon-600/80">{loc(v.desc)}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Contact */}
      <Section className="bg-cream-100">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                kicker={t("Contact Us")}
                title={t("Get in touch")}
              />
              <p className="mt-4 text-sm leading-relaxed text-maroon-600/80">
                {t(
                  "Questions, partnerships or contributions — we would love to hear from you."
                )}
              </p>
              <div className="mt-6 space-y-3 text-sm text-maroon-700">
                <p>📍 {t("Pandharpur, Maharashtra, India")}</p>
                <p>✉️ contact@usowarkari.org</p>
                <p>📞 +91 20 0000 0000</p>
              </div>
            </div>
            <div className="rounded-2xl border border-cream-300 bg-cream-50 p-7">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-tulsi-500 text-white">
                    <CheckIcon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-maroon-800">
                    {t("Message sent")}
                  </h3>
                  <p className="mt-2 text-sm text-maroon-600/80">
                    {t("We will respond within two working days.")}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-4"
                >
                  <Field label={t("Your name")}>
                    <input required className={inputCls} />
                  </Field>
                  <Field label={t("Email address")}>
                    <input type="email" required className={inputCls} />
                  </Field>
                  <Field label={t("Message")}>
                    <textarea required rows={4} className={`${inputCls} resize-none`} />
                  </Field>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-saffron-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-saffron-500/30 transition hover:bg-saffron-600"
                  >
                    {t("Send Message")}
                  </button>
                </form>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

const inputCls =
  "w-full rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm text-maroon-800 placeholder:text-maroon-400 focus:border-saffron-400 focus:outline-none focus:ring-2 focus:ring-saffron-200";

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-maroon-600">
        {label}
      </span>
      {children}
    </label>
  );
}

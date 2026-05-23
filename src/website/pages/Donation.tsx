import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import {
  Container,
  PageBanner,
  Section,
  SectionHeading,
  usePageTitle,
} from "../components/ui";
import { BookIcon, CheckIcon, HeartIcon, LeafIcon, TempleIcon } from "../components/icons";

const causes = [
  {
    id: "gurukul",
    icon: BookIcon,
    accent: "from-saffron-400 to-saffron-600",
    title: { en: "Gurukul Funding", mr: "गुरुकुल निधी" },
    desc: {
      en: "Sponsor free spiritual education for students who cannot afford it.",
      mr: "गरजू विद्यार्थ्यांसाठी मोफत आध्यात्मिक शिक्षण प्रायोजित करा.",
    },
  },
  {
    id: "annadaan",
    icon: LeafIcon,
    accent: "from-tulsi-400 to-tulsi-600",
    title: { en: "Annadaan Seva", mr: "अन्नदान सेवा" },
    desc: {
      en: "Provide meals to Warkaris walking the Wari to Pandharpur.",
      mr: "पंढरपूरला चालणाऱ्या वारकऱ्यांना भोजन पुरवा.",
    },
  },
  {
    id: "heritage",
    icon: TempleIcon,
    accent: "from-maroon-500 to-maroon-700",
    title: { en: "Heritage Conservation", mr: "वारसा संवर्धन" },
    desc: {
      en: "Help preserve historic temples and structures at sacred sites.",
      mr: "पवित्र स्थळांवरील ऐतिहासिक मंदिरांचे जतन करण्यास मदत करा.",
    },
  },
  {
    id: "platform",
    icon: HeartIcon,
    accent: "from-saffron-500 to-maroon-600",
    title: { en: "Platform Support", mr: "व्यासपीठ सहाय्य" },
    desc: {
      en: "Keep the library, streams and courses free and ad-free for all.",
      mr: "ग्रंथालय, प्रक्षेपण व अभ्यासक्रम सर्वांसाठी मोफत ठेवा.",
    },
  },
];

const impact = [
  {
    en: "₹251 — feeds one Warkari for a day on the Wari",
    mr: "₹२५१ — वारीत एका वारकऱ्याचे एक दिवसाचे भोजन",
  },
  {
    en: "₹1,100 — sponsors a child's Kids Learning year",
    mr: "₹१,१०० — एका बालकाचे वर्षभराचे बाल शिक्षण",
  },
  {
    en: "₹5,100 — funds a full Gurukul scholarship",
    mr: "₹५,१०० — एक संपूर्ण गुरुकुल शिष्यवृत्ती",
  },
];

const amounts = [251, 501, 1100, 2500, 5100];

export default function Donation() {
  usePageTitle("Donation");
  const { t, i18n } = useTranslation();
  const loc = useLocalized();
  const [cause, setCause] = useState("gurukul");
  const [amount, setAmount] = useState(501);
  const [custom, setCustom] = useState("");
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [done, setDone] = useState(false);

  const effective = custom ? Number(custom) || 0 : amount;
  const fmt = (n: number) =>
    `₹${n.toLocaleString(i18n.language === "mr" ? "mr-IN" : "en-IN")}`;

  return (
    <>
      <PageBanner
        kicker={t("देणगी आणि सहभाग")}
        title={t("Donation & Contribution")}
        subtitle={t(
          "Support the Gurukul, Annadaan and heritage conservation through secure global payments."
        )}
      />

      {/* Causes */}
      <Section className="pb-0">
        <Container>
          <SectionHeading
            kicker={t("Choose a cause")}
            title={t("Where your offering goes")}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {causes.map((c) => {
              const Icon = c.icon;
              const selected = cause === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCause(c.id)}
                  className={`rounded-2xl border p-6 text-left transition ${
                    selected
                      ? "border-saffron-400 bg-saffron-50 shadow-lg shadow-saffron-500/10"
                      : "border-cream-300 bg-cream-50 hover:border-saffron-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${c.accent} text-cream-50`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                        selected
                          ? "border-saffron-500 bg-saffron-500 text-white"
                          : "border-cream-300"
                      }`}
                    >
                      {selected && <CheckIcon className="h-4 w-4" />}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-maroon-800">
                    {loc(c.title)}
                  </h3>
                  <p className="mt-1 text-sm text-maroon-600/80">{loc(c.desc)}</p>
                </button>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Donation form */}
      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-cream-300 bg-cream-50 p-8">
                {/* Frequency */}
                <div className="inline-flex rounded-full border border-cream-300 bg-cream-100 p-1">
                  {(["once", "monthly"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFrequency(f)}
                      className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                        frequency === f
                          ? "bg-saffron-500 text-white"
                          : "text-maroon-600"
                      }`}
                    >
                      {f === "once" ? t("One-time") : t("Monthly")}
                    </button>
                  ))}
                </div>

                {/* Amounts */}
                <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-maroon-600">
                  {t("Select an amount")}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {amounts.map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => {
                        setAmount(a);
                        setCustom("");
                      }}
                      className={`rounded-xl border py-3 text-sm font-semibold transition ${
                        !custom && amount === a
                          ? "border-saffron-400 bg-saffron-100 text-saffron-700"
                          : "border-cream-300 bg-white text-maroon-700 hover:border-saffron-300"
                      }`}
                    >
                      {fmt(a)}
                    </button>
                  ))}
                </div>
                <div className="mt-3">
                  <input
                    value={custom}
                    onChange={(e) => setCustom(e.target.value.replace(/\D/g, ""))}
                    inputMode="numeric"
                    placeholder={t("Or enter a custom amount (₹)")}
                    className="w-full rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm text-maroon-800 placeholder:text-maroon-400 focus:border-saffron-400 focus:outline-none focus:ring-2 focus:ring-saffron-200"
                  />
                </div>

                {/* Donor details */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <input
                    placeholder={t("Full name")}
                    className="rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm text-maroon-800 placeholder:text-maroon-400 focus:border-saffron-400 focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder={t("Email address")}
                    className="rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm text-maroon-800 placeholder:text-maroon-400 focus:border-saffron-400 focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setDone(true)}
                  disabled={effective <= 0}
                  className="mt-6 w-full rounded-full bg-saffron-500 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-saffron-500/30 transition hover:bg-saffron-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {t("Proceed to secure payment")} · {fmt(effective)}
                  {frequency === "monthly" && t(" / month")}
                </button>

                {done && (
                  <p className="mt-4 flex items-center gap-2 rounded-xl bg-tulsi-500/15 px-4 py-3 text-sm text-tulsi-600">
                    <CheckIcon className="h-4 w-4" />
                    {t(
                      "This is a demo — connect a payment gateway to accept live donations."
                    )}
                  </p>
                )}

                <p className="mt-4 text-center text-xs text-maroon-500">
                  🔒{" "}
                  {t("Secure global payments · UPI · Cards · Net Banking · PayPal")}
                </p>
              </div>
            </div>

            {/* Impact sidebar */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl bg-gradient-to-br from-maroon-700 to-maroon-900 p-8 text-cream-100">
                <h3 className="font-display text-2xl font-semibold text-cream-50">
                  {t("Your impact")}
                </h3>
                <ul className="mt-5 space-y-4 text-sm">
                  {impact.map((i) => (
                    <li key={i.en} className="flex items-start gap-3">
                      <HeartIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                      <span className="text-cream-200/85">{loc(i)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 rounded-2xl bg-maroon-800/60 p-5 text-center">
                  <p className="font-marathi text-lg text-gold-300">
                    ॥ दान करा, पुण्य मिळवा ॥
                  </p>
                  <p className="mt-2 text-xs text-cream-200/70">
                    {t("All contributions are tax-exempt under 80G.")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

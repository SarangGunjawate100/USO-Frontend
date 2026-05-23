import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useLocalized, type Localized } from "../i18n";
import {
  Container,
  PageBanner,
  Section,
  SectionHeading,
  usePageTitle,
} from "../components/ui";
import { LotusDivider } from "../components/Ornament";
import {
  ChatIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  GlobeIcon,
  HeartIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "../components/icons";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const infoCards = [
  {
    icon: PinIcon,
    accent: "from-saffron-400 to-saffron-600",
    title: { en: "Visit Us", mr: "भेट द्या" },
    lines: [
      { en: "USO Warkari Seva Kendra", mr: "यूएसओ वारकरी सेवा केंद्र" },
      { en: "Pandharpur, Solapur", mr: "पंढरपूर, सोलापूर" },
      { en: "Maharashtra 413304, India", mr: "महाराष्ट्र ४१३३०४, भारत" },
    ],
  },
  {
    icon: MailIcon,
    accent: "from-tulsi-400 to-tulsi-600",
    title: { en: "Email Us", mr: "ईमेल करा" },
    lines: [
      { en: "contact@usowarkari.org", mr: "contact@usowarkari.org" },
      { en: "support@usowarkari.org", mr: "support@usowarkari.org" },
    ],
  },
  {
    icon: PhoneIcon,
    accent: "from-maroon-500 to-maroon-700",
    title: { en: "Call Us", mr: "दूरध्वनी" },
    lines: [
      { en: "+91 20 0000 0000", mr: "+९१ २० ०००० ००००" },
      { en: "+91 98000 00000 (Helpline)", mr: "+९१ ९८००० ००००० (मदत क्रमांक)" },
    ],
  },
  {
    icon: ClockIcon,
    accent: "from-gold-400 to-gold-600",
    title: { en: "Office Hours", mr: "कार्यालयीन वेळ" },
    lines: [
      { en: "Mon – Sat: 9:00 AM – 7:00 PM", mr: "सोम – शनि: स. ९ – सायं. ७" },
      { en: "Sunday: 9:00 AM – 1:00 PM", mr: "रविवार: स. ९ – दु. १" },
    ],
  },
];

const subjects: Localized[] = [
  { en: "General Enquiry", mr: "सर्वसाधारण चौकशी" },
  { en: "Gurukul & Courses", mr: "गुरुकुल व अभ्यासक्रम" },
  { en: "Donation & Contribution", mr: "देणगी व योगदान" },
  { en: "Heritage & Volunteering", mr: "वारसा व स्वयंसेवा" },
  { en: "Temple Community Portal", mr: "मंदिर समुदाय पोर्टल" },
  { en: "Media & Partnerships", mr: "माध्यम व भागीदारी" },
];

const departments = [
  {
    name: { en: "Gurukul Admissions", mr: "गुरुकुल प्रवेश" },
    email: "gurukul@usowarkari.org",
  },
  {
    name: { en: "Donations & 80G", mr: "देणगी व ८०जी" },
    email: "donate@usowarkari.org",
  },
  {
    name: { en: "Heritage & Volunteers", mr: "वारसा व स्वयंसेवक" },
    email: "seva@usowarkari.org",
  },
  {
    name: { en: "Media & Press", mr: "माध्यम व प्रसिद्धी" },
    email: "media@usowarkari.org",
  },
];

const faqs = [
  {
    q: { en: "How do I enrol in the Online Gurukul?", mr: "ऑनलाइन गुरुकुलात नोंदणी कशी करावी?" },
    a: {
      en: "Create a free account, open the Gurukul page, choose a learning level and click Enrol. Free and premium tracks are available.",
      mr: "मोफत खाते तयार करा, गुरुकुल पृष्ठ उघडा, स्तर निवडा आणि नोंदणी करा. मोफत व प्रीमियम मार्ग उपलब्ध आहेत.",
    },
  },
  {
    q: { en: "Are donations tax-exempt?", mr: "देणग्या करमुक्त आहेत का?" },
    a: {
      en: "Yes. All contributions are eligible for tax exemption under Section 80G. A receipt is emailed to you automatically.",
      mr: "होय. सर्व योगदान कलम ८०जी अंतर्गत करमुक्त आहे. पावती आपोआप ईमेलद्वारे पाठवली जाते.",
    },
  },
  {
    q: { en: "How can I volunteer for heritage conservation?", mr: "वारसा संवर्धनासाठी स्वयंसेवा कशी करावी?" },
    a: {
      en: "Write to seva@usowarkari.org or select 'Heritage & Volunteering' in the form below. Our team will share upcoming clean-up drives near you.",
      mr: "seva@usowarkari.org वर लिहा किंवा खालील फॉर्ममध्ये 'वारसा व स्वयंसेवा' निवडा. आमची टीम जवळील मोहिमांची माहिती देईल.",
    },
  },
  {
    q: { en: "Is the content available in English?", mr: "मजकूर इंग्रजीत उपलब्ध आहे का?" },
    a: {
      en: "Yes — the entire platform supports both Marathi and English. Use the language toggle in the top navigation at any time.",
      mr: "होय — संपूर्ण व्यासपीठ मराठी व इंग्रजी दोन्हींना समर्थन देते. वरील नेव्हिगेशनमधील भाषा बटण कधीही वापरा.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const inputCls =
  "w-full rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm text-maroon-800 placeholder:text-maroon-400 focus:border-saffron-400 focus:outline-none focus:ring-2 focus:ring-saffron-200";

export default function Contact() {
  usePageTitle("Contact Us");
  const { t } = useTranslation();
  const loc = useLocalized();
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <PageBanner
        kicker={t("Contact Us")}
        title={t("We'd Love to Hear From You")}
        subtitle={t(
          "Questions about the Gurukul, donations, volunteering or partnerships — reach out and our seva team will respond with care."
        )}
      />

      {/* Info cards */}
      <Section className="pb-0">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {infoCards.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title.en}
                  className="rounded-2xl border border-cream-300 bg-cream-50 p-6 text-center transition hover:-translate-y-1 hover:shadow-xl hover:shadow-maroon-900/10"
                >
                  <span
                    className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${c.accent} text-cream-50 shadow-lg`}
                  >
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-maroon-800">
                    {loc(c.title)}
                  </h3>
                  <div className="mt-2 space-y-0.5">
                    {c.lines.map((l) => (
                      <p key={l.en} className="text-sm text-maroon-600/80">
                        {loc(l)}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Form + sidebar */}
      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-cream-300 bg-cream-50 p-8 sm:p-10">
                {sent ? (
                  <div className="flex flex-col items-center py-12 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-tulsi-500 text-white">
                      <CheckIcon className="h-8 w-8" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-maroon-800">
                      {t("Your message is on its way")}
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-maroon-600/80">
                      {t(
                        "Thank you for reaching out. Our seva team will reply within two working days."
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-6 rounded-full border border-maroon-300 px-6 py-2.5 text-sm font-semibold text-maroon-700 transition hover:border-saffron-400 hover:text-saffron-600"
                    >
                      {t("Send another message")}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <ChatIcon className="h-6 w-6 text-saffron-500" />
                      <h2 className="font-display text-2xl font-semibold text-maroon-800">
                        {t("Send us a message")}
                      </h2>
                    </div>
                    <p className="mt-1 text-sm text-maroon-600/80">
                      {t("Fill in the form below — fields marked * are required.")}
                    </p>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setSent(true);
                      }}
                      className="mt-6 space-y-4"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={`${t("Full name")} *`}>
                          <input
                            required
                            className={inputCls}
                            placeholder={t("Your name")}
                          />
                        </Field>
                        <Field label={`${t("Email address")} *`}>
                          <input
                            type="email"
                            required
                            className={inputCls}
                            placeholder="you@example.com"
                          />
                        </Field>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={t("Phone number")}>
                          <input
                            type="tel"
                            className={inputCls}
                            placeholder="+91 ..."
                          />
                        </Field>
                        <Field label={`${t("Subject")} *`}>
                          <select required className={inputCls} defaultValue="">
                            <option value="" disabled>
                              {t("Select a topic")}
                            </option>
                            {subjects.map((s) => (
                              <option key={s.en} value={s.en}>
                                {loc(s)}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                      <Field label={`${t("Message")} *`}>
                        <textarea
                          required
                          rows={5}
                          className={`${inputCls} resize-none`}
                          placeholder={t("How can we help you?")}
                        />
                      </Field>
                      <button
                        type="submit"
                        className="w-full rounded-full bg-saffron-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-saffron-500/30 transition hover:bg-saffron-600"
                      >
                        {t("Send Message")}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6 lg:col-span-2">
              <div className="rounded-3xl bg-gradient-to-br from-maroon-700 to-maroon-900 p-7 text-cream-100">
                <h3 className="font-display text-xl font-semibold text-cream-50">
                  {t("Department contacts")}
                </h3>
                <p className="mt-1 text-sm text-cream-200/70">
                  {t("Write directly to the right team for a faster reply.")}
                </p>
                <ul className="mt-5 space-y-3">
                  {departments.map((d) => (
                    <li
                      key={d.email}
                      className="rounded-xl bg-maroon-800/60 px-4 py-3"
                    >
                      <p className="text-sm font-semibold text-cream-50">
                        {loc(d.name)}
                      </p>
                      <a
                        href={`mailto:${d.email}`}
                        className="text-xs text-gold-300 hover:underline"
                      >
                        {d.email}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-cream-300 bg-cream-50 p-7">
                <div className="flex items-center gap-2 text-saffron-600">
                  <HeartIcon className="h-5 w-5" />
                  <h3 className="font-display text-lg font-semibold text-maroon-800">
                    {t("Join the community")}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-maroon-600/80">
                  {t(
                    "Follow USO Warkari for festival updates, new Abhangs and live Darshan schedules."
                  )}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Facebook", "Instagram", "YouTube", "WhatsApp"].map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-white px-3 py-1.5 text-xs font-semibold text-maroon-700"
                    >
                      <GlobeIcon className="h-3.5 w-3.5 text-saffron-500" />
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Map */}
      <Section className="pt-0">
        <Container>
          <div className="relative overflow-hidden rounded-3xl border border-cream-300">
            <div className="flex h-72 flex-col items-center justify-center bg-gradient-to-br from-cream-200 to-cream-300 text-center uso-paper">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-maroon-700 text-cream-100">
                <PinIcon className="h-8 w-8" />
              </span>
              <p className="mt-4 font-display text-xl font-semibold text-maroon-800">
                {t("Shri Vitthal-Rukmini Temple, Pandharpur")}
              </p>
              <p className="mt-1 text-sm text-maroon-600/80">
                {t("On the banks of the Chandrabhaga river")}
              </p>
              <a
                href="https://maps.google.com/?q=Pandharpur"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-saffron-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-saffron-600"
              >
                {t("Open in Google Maps")}
              </a>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section className="bg-cream-100 pt-0">
        <div className="pt-16 sm:pt-24">
          <Container>
            <SectionHeading
              kicker={t("Quick Answers")}
              title={t("Frequently asked questions")}
            />
            <div className="mx-auto mt-12 max-w-3xl space-y-3">
              {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div
                    key={f.q.en}
                    className="overflow-hidden rounded-2xl border border-cream-300 bg-cream-50"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-display text-base font-semibold text-maroon-800">
                        {loc(f.q)}
                      </span>
                      <ChevronDownIcon
                        className={`h-5 w-5 shrink-0 text-saffron-500 transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="border-t border-cream-300 px-5 py-4 text-sm leading-relaxed text-maroon-600/85">
                        {loc(f.a)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <LotusDivider className="mt-12" />
          </Container>
        </div>
      </Section>
    </>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-maroon-600">
        {label}
      </span>
      {children}
    </label>
  );
}

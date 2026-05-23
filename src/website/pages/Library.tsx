import { useEffect, useState, type ComponentType } from "react";
import { Link } from "react-router";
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
import {
  BookIcon,
  CheckIcon,
  LeafIcon,
  MicIcon,
  OmIcon,
  ScrollIcon,
  SearchIcon,
  SparkIcon,
  TempleIcon,
} from "../components/icons";
import { featuredAbhang, libraryCategories } from "../data/site";
import type { IconKey } from "../data/ecosystem";

const ICONS: Record<IconKey, ComponentType<{ className?: string }>> = {
  headphones: BookIcon,
  video: BookIcon,
  leaf: LeafIcon,
  kids: BookIcon,
  map: BookIcon,
  temple: TempleIcon,
  scroll: ScrollIcon,
  mic: MicIcon,
  book: BookIcon,
  search: SearchIcon,
  om: OmIcon,
};

/* Personal Study Notes — feature #7, persisted to localStorage. */
function StudyNote({ verseId }: { verseId: string }) {
  const { t } = useTranslation();
  const key = `uso-note-${verseId}`;
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setNote(window.localStorage.getItem(key) ?? "");
  }, [key]);

  const save = () => {
    window.localStorage.setItem(key, note);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-cream-300 bg-cream-50 p-6">
      <div className="flex items-center gap-2">
        <SparkIcon className="h-5 w-5 text-tulsi-500" />
        <h4 className="font-display text-lg font-semibold text-maroon-800">
          {t("Your Reflection (वैयक्तिक चिंतन)")}
        </h4>
      </div>
      <p className="mt-1 text-xs text-maroon-500">
        {t("Write your own meaning beside this verse — it stays private to you.")}
      </p>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        placeholder={t("What does this Abhang mean to you today?")}
        className="mt-3 w-full resize-none rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm text-maroon-800 placeholder:text-maroon-400 focus:border-saffron-400 focus:outline-none focus:ring-2 focus:ring-saffron-200"
      />
      <div className="mt-3 flex items-center gap-3">
        <Btn onClick={save} size="sm">
          {t("Save reflection")}
        </Btn>
        {saved && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-tulsi-600">
            <CheckIcon className="h-4 w-4" />
            {t("Saved")}
          </span>
        )}
      </div>
    </div>
  );
}

export default function Library() {
  usePageTitle("Library");
  const { t } = useTranslation();
  const loc = useLocalized();
  const [query, setQuery] = useState("");
  const [zen, setZen] = useState(false);

  return (
    <>
      <PageBanner
        kicker={t("संत साहित्य")}
        title={t("The Digital Library")}
        subtitle={t(
          "A comprehensive archive of historical texts, Abhangs and Ovis — preserved, searchable and open to every seeker."
        )}
      />

      {/* AI semantic search */}
      <Section className="pb-0">
        <Container>
          <div className="relative overflow-hidden rounded-3xl border border-tulsi-300 bg-gradient-to-br from-tulsi-500 to-tulsi-600 p-8 text-cream-50 sm:p-12">
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-cream-50/10 blur-2xl" />
            <div className="relative max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-cream-50/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                <SparkIcon className="h-4 w-4" />
                {t("AI-Assisted Semantic Search")}
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
                {t("Search by feeling, not just by title")}
              </h2>
              <p className="mt-2 text-sm text-cream-100/85">
                {t(
                  "Describe a moral question or an emotion — and find the verses that answer it."
                )}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="flex flex-1 items-center gap-2 rounded-full bg-cream-50 px-4 py-3 text-maroon-700">
                  <SearchIcon className="h-5 w-5 text-saffron-500" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t("e.g. how do I find peace in hardship?")}
                    className="w-full bg-transparent text-sm placeholder:text-maroon-400 focus:outline-none"
                  />
                </div>
                <Btn variant="light" size="md">
                  {t("Search")}
                </Btn>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { en: "Letting go of anger", mr: "राग सोडणे" },
                  { en: "Meaning of devotion", mr: "भक्तीचा अर्थ" },
                  { en: "Facing loss", mr: "दुःखाला सामोरे जाणे" },
                ].map((s) => (
                  <button
                    key={s.en}
                    type="button"
                    onClick={() => setQuery(loc(s))}
                    className="rounded-full bg-cream-50/15 px-3 py-1 text-xs text-cream-50 transition hover:bg-cream-50/25"
                  >
                    {loc(s)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Categories */}
      <Section>
        <Container>
          <SectionHeading
            kicker={t("Collections")}
            title={t("Browse the archive")}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {libraryCategories.map((c) => {
              const Icon = ICONS[c.icon];
              return (
                <Link
                  key={c.name.en}
                  to="/library"
                  className="group rounded-2xl border border-cream-300 bg-cream-50 p-6 transition hover:-translate-y-1 hover:border-saffron-300 hover:shadow-xl hover:shadow-maroon-900/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-maroon-700 text-cream-100">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full bg-saffron-100 px-3 py-1 text-xs font-bold text-saffron-700">
                      {c.count}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-maroon-800">
                    {loc(c.name)}
                  </h3>
                  <p className="mt-2 text-sm text-maroon-600/80">{loc(c.desc)}</p>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Featured verse + reading mode + study notes */}
      <Section className="bg-cream-100">
        <Container>
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div
                className={`rounded-3xl border p-8 transition-colors sm:p-10 ${
                  zen
                    ? "border-gray-200 bg-white"
                    : "border-cream-300 bg-gradient-to-br from-maroon-700 to-maroon-900 text-cream-100"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                      zen ? "text-gray-400" : "text-gold-300"
                    }`}
                  >
                    {t("Featured Abhang")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setZen((z) => !z)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      zen
                        ? "border-gray-300 text-gray-600 hover:bg-gray-100"
                        : "border-cream-100/30 text-cream-100 hover:bg-cream-50/10"
                    }`}
                  >
                    {zen ? t("Exit Zen Mode") : t("Zen Reading Mode")}
                  </button>
                </div>
                <blockquote
                  className={`mt-6 space-y-1.5 font-marathi text-2xl leading-relaxed sm:text-3xl ${
                    zen ? "text-gray-800" : "text-cream-50"
                  }`}
                >
                  {featuredAbhang.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </blockquote>
                <p
                  className={`mt-6 text-sm italic leading-relaxed ${
                    zen ? "text-gray-500" : "text-cream-200/80"
                  }`}
                >
                  “{loc(featuredAbhang.meaning)}”
                </p>
                <p
                  className={`mt-4 font-display text-lg ${
                    zen ? "text-gray-700" : "text-gold-300"
                  }`}
                >
                  — {loc(featuredAbhang.saint)}
                </p>
              </div>
            </div>
            <div className="lg:col-span-2">
              <StudyNote verseId={featuredAbhang.saint.en} />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

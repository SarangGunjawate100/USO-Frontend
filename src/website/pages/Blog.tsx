import { useMemo, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import { Btn, Container, PageBanner, Section, usePageTitle } from "../components/ui";
import { ArrowRightIcon } from "../components/icons";
import { blogPosts } from "../data/site";

export default function Blog() {
  usePageTitle("Blog");
  const { t, i18n } = useTranslation();
  const loc = useLocalized();
  const [active, setActive] = useState<string>("all");

  const categories = useMemo(() => {
    const set = new Map<string, { en: string; mr: string }>();
    blogPosts.forEach((p) => set.set(p.category.en, p.category));
    return Array.from(set.values());
  }, []);

  const featured = blogPosts.find((p) => p.featured) ?? blogPosts[0];
  const list = blogPosts.filter(
    (p) => (active === "all" || p.category.en === active) && p.id !== featured.id
  );

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(i18n.language === "mr" ? "mr-IN" : "en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <>
      <PageBanner
        kicker={t("The Blog")}
        title={t("Warkari Reflections")}
        subtitle={t(
          "Articles on Warkari philosophy, history and the practice of daily mindfulness."
        )}
      />

      <Section>
        <Container>
          {/* Featured post */}
          <div className="grid overflow-hidden rounded-3xl border border-cream-300 bg-cream-50 lg:grid-cols-2">
            <div
              className={`flex min-h-[16rem] items-center justify-center bg-gradient-to-br ${featured.accent} text-7xl`}
            >
              {featured.emoji}
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="inline-flex w-fit rounded-full bg-saffron-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-saffron-700">
                {t("Featured")} · {loc(featured.category)}
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-maroon-800">
                {loc(featured.title)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-maroon-600/80">
                {loc(featured.excerpt)}
              </p>
              <p className="mt-4 text-xs font-medium text-saffron-600">
                {fmtDate(featured.date)} · {featured.readTime}{" "}
                {t("min read")}
              </p>
              <div className="mt-6">
                <Btn to="/blog" withArrow>
                  {t("Read Article")}
                </Btn>
              </div>
            </div>
          </div>

          {/* Category filter */}
          <div className="mt-12 flex flex-wrap gap-2">
            <FilterChip active={active === "all"} onClick={() => setActive("all")}>
              {t("All")}
            </FilterChip>
            {categories.map((c) => (
              <FilterChip
                key={c.en}
                active={active === c.en}
                onClick={() => setActive(c.en)}
              >
                {loc(c)}
              </FilterChip>
            ))}
          </div>

          {/* Post grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <article
                key={p.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-maroon-900/10"
              >
                <div
                  className={`flex h-40 items-center justify-center bg-gradient-to-br ${p.accent} text-5xl`}
                >
                  {p.emoji}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-saffron-600">
                    {loc(p.category)}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-maroon-800 group-hover:text-saffron-700">
                    {loc(p.title)}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-maroon-600/80">
                    {loc(p.excerpt)}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-cream-300 pt-3 text-xs text-maroon-500">
                    <span>{fmtDate(p.date)}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-saffron-600">
                      {t("Read")}
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {list.length === 0 && (
            <p className="mt-10 text-center text-sm text-maroon-500">
              {t("No articles in this category yet.")}
            </p>
          )}
        </Container>
      </Section>
    </>
  );
}

function FilterChip({
  children,
  active,
  onClick,
}: {
  children: ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
        active
          ? "bg-saffron-500 text-white shadow-md shadow-saffron-500/30"
          : "border border-cream-300 bg-cream-50 text-maroon-700 hover:border-saffron-300"
      }`}
    >
      {children}
    </button>
  );
}

import { useMemo, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import {
  Container,
  PageBanner,
  Section,
  SectionHeading,
  usePageTitle,
} from "../components/ui";
import { MandalaRays } from "../components/Ornament";
import { SunIcon } from "../components/icons";
import { festivals, type Festival } from "../data/site";

function daysUntil(iso: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((new Date(iso).getTime() - today.getTime()) / 86400000);
}

const typeStyles: Record<
  Festival["type"],
  { label: { en: string; mr: string }; dot: string; chip: string }
> = {
  wari: {
    label: { en: "Wari", mr: "वारी" },
    dot: "bg-saffron-500",
    chip: "bg-saffron-100 text-saffron-700",
  },
  ekadashi: {
    label: { en: "Ekadashi", mr: "एकादशी" },
    dot: "bg-maroon-600",
    chip: "bg-maroon-100 text-maroon-700",
  },
  festival: {
    label: { en: "Festival", mr: "सण" },
    dot: "bg-tulsi-500",
    chip: "bg-tulsi-500/15 text-tulsi-600",
  },
  samadhi: {
    label: { en: "Samadhi Sohala", mr: "समाधी सोहळा" },
    dot: "bg-gold-500",
    chip: "bg-gold-200 text-gold-600",
  },
};

export default function Calendar() {
  usePageTitle("Calendar");
  const { t, i18n } = useTranslation();
  const loc = useLocalized();
  const [filter, setFilter] = useState<"all" | Festival["type"]>("all");

  const enriched = useMemo(
    () =>
      festivals
        .map((f) => ({ ...f, days: daysUntil(f.date) }))
        .sort((a, b) => a.days - b.days),
    []
  );

  const next = enriched.find((f) => f.days >= 0) ?? enriched[0];
  const list = enriched.filter((f) => filter === "all" || f.type === filter);

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(i18n.language === "mr" ? "mr-IN" : "en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <>
      <PageBanner
        kicker={t("उत्सव आणि दिनदर्शिका")}
        title={t("The Spiritual Calendar")}
        subtitle={t(
          "Track Ekadashi, Tukaram Beej, the Wari countdown and every major festival of the Sampradaya."
        )}
      />

      {/* Next event countdown */}
      <Section className="pb-0">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-saffron-500 via-saffron-600 to-maroon-700 p-8 text-cream-50 sm:p-12">
            <MandalaRays className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-cream-50/10 uso-spin-slow" />
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <span className="font-marathi-sans text-xs font-semibold uppercase tracking-[0.25em] text-cream-100/80">
                  {t("Next observance")}
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                  {loc(next.name)}
                </h2>
                <p className="mt-2 text-sm text-cream-100/85">
                  {fmtDate(next.date)} · {loc(next.place)}
                </p>
              </div>
              <div className="rounded-2xl bg-cream-50/15 px-8 py-5 text-center backdrop-blur">
                <div className="font-display text-5xl font-semibold">
                  {Math.max(next.days, 0)}
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-cream-100/80">
                  {t("days to go")}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Calendar list */}
      <Section>
        <Container>
          <SectionHeading
            kicker={t("Upcoming")}
            title={t("Festivals & observances")}
          />

          {/* Filters */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
              {t("All")}
            </FilterChip>
            {(Object.keys(typeStyles) as Festival["type"][]).map((k) => (
              <FilterChip
                key={k}
                active={filter === k}
                onClick={() => setFilter(k)}
              >
                {loc(typeStyles[k].label)}
              </FilterChip>
            ))}
          </div>

          {/* Timeline list */}
          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {list.map((f) => {
              const style = typeStyles[f.type];
              const d = new Date(f.date);
              return (
                <div
                  key={f.id}
                  className="flex gap-5 rounded-2xl border border-cream-300 bg-cream-50 p-5 transition hover:border-saffron-300"
                >
                  <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-maroon-700 py-3 text-cream-100">
                    <span className="font-display text-2xl font-semibold leading-none">
                      {d.getDate()}
                    </span>
                    <span className="mt-1 text-[10px] font-semibold uppercase tracking-wide">
                      {d.toLocaleDateString("en-IN", { month: "short" })}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${style.chip}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {loc(style.label)}
                      </span>
                      {f.days >= 0 && (
                        <span className="text-[11px] font-semibold text-saffron-600">
                          {f.days === 0
                            ? t("Today")
                            : t("in {{count}} days", { count: f.days })}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-maroon-800">
                      {loc(f.name)}
                    </h3>
                    <p className="mt-1 text-sm text-maroon-600/80">{loc(f.desc)}</p>
                  </div>
                  <SunIcon className="hidden h-6 w-6 shrink-0 text-saffron-400 sm:block" />
                </div>
              );
            })}
            {list.length === 0 && (
              <p className="text-center text-sm text-maroon-500">
                {t("No observances in this category.")}
              </p>
            )}
          </div>

          <p className="mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed border-saffron-300 bg-saffron-50 px-6 py-4 text-center text-sm text-maroon-600">
            🔔{" "}
            {t(
              "Create a free account to receive reminders before every Ekadashi and festival."
            )}
          </p>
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

import type { ComponentType } from "react";
import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import {
  Btn,
  Container,
  Section,
  SectionHeading,
  usePageTitle,
} from "../components/ui";
import { LotusDivider, MandalaRays } from "../components/Ornament";
import {
  BookIcon,
  CheckIcon,
  HeadphonesIcon,
  KidsIcon,
  LeafIcon,
  MapIcon,
  MicIcon,
  OmIcon,
  ScrollIcon,
  SearchIcon,
  TempleIcon,
  VideoIcon,
} from "../components/icons";
import { ecosystem, getFeature, type IconKey } from "../data/ecosystem";

const ICONS: Record<IconKey, ComponentType<{ className?: string }>> = {
  headphones: HeadphonesIcon,
  video: VideoIcon,
  leaf: LeafIcon,
  kids: KidsIcon,
  map: MapIcon,
  temple: TempleIcon,
  scroll: ScrollIcon,
  mic: MicIcon,
  book: BookIcon,
  search: SearchIcon,
  om: OmIcon,
};

export default function EcosystemPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const loc = useLocalized();
  const feature = getFeature(slug);

  usePageTitle(feature ? feature.title.en : "Explore");

  if (!feature) {
    return (
      <Section>
        <Container>
          <div className="mx-auto max-w-md rounded-3xl border border-cream-300 bg-cream-50 p-10 text-center">
            <h1 className="font-display text-2xl font-semibold text-maroon-800">
              {t("Feature not found")}
            </h1>
            <p className="mt-2 text-sm text-maroon-600/80">
              {t("This part of the ecosystem does not exist yet.")}
            </p>
            <div className="mt-6">
              <Btn to="/" withArrow>
                {t("Back to Home")}
              </Btn>
            </div>
          </div>
        </Container>
      </Section>
    );
  }

  const Icon = ICONS[feature.icon];
  const related = ecosystem.filter((f) => f.slug !== feature.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <header
        className={`relative overflow-hidden bg-gradient-to-br ${feature.accent} text-cream-50`}
      >
        <MandalaRays className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 text-cream-50/10 uso-spin-slow" />
        <div className="pointer-events-none absolute inset-0 bg-maroon-900/20" />
        <Container className="relative py-20 sm:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-cream-50/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur">
              {loc(feature.badge)}
            </span>
            <div className="mt-6 flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cream-50/15 backdrop-blur">
                <Icon className="h-8 w-8" />
              </span>
              <h1 className="font-display text-4xl font-semibold sm:text-5xl">
                {loc(feature.title)}
              </h1>
            </div>
            <p className="mt-5 text-lg leading-relaxed text-cream-50/90">
              {loc(feature.tagline)}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Btn to="/signin" variant="light" size="lg" withArrow>
                {t("Get Started")}
              </Btn>
              <Btn
                to="/"
                variant="outline"
                size="lg"
                className="border-cream-50/50 text-cream-50 hover:border-cream-50 hover:text-cream-50"
              >
                {t("Explore More")}
              </Btn>
            </div>
          </div>
        </Container>
      </header>

      {/* Intro + highlights */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                kicker={t("Overview")}
                title={t("About this feature")}
              />
              <p className="mt-5 text-base leading-relaxed text-maroon-700">
                {loc(feature.intro)}
              </p>
              <LotusDivider className="mt-8 justify-start" />
            </div>
            <div className="rounded-3xl border border-cream-300 bg-cream-50 p-8">
              <h3 className="font-display text-xl font-semibold text-maroon-800">
                {t("What you can do")}
              </h3>
              <ul className="mt-5 space-y-4">
                {feature.highlights.map((h) => (
                  <li key={h.en} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tulsi-500 text-white">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="text-sm leading-relaxed text-maroon-700">
                      {loc(h)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Related features */}
      <Section className="bg-cream-100">
        <Container>
          <SectionHeading
            kicker={t("Keep Exploring")}
            title={t("More of the ecosystem")}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {related.map((f) => {
              const RIcon = ICONS[f.icon];
              return (
                <Link
                  key={f.slug}
                  to={`/explore/${f.slug}`}
                  className="group rounded-2xl border border-cream-300 bg-cream-50 p-7 transition hover:-translate-y-1 hover:border-saffron-300 hover:shadow-xl hover:shadow-maroon-900/10"
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.accent} text-cream-50`}
                  >
                    <RIcon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-maroon-800 group-hover:text-saffron-700">
                    {loc(f.title)}
                  </h3>
                  <p className="mt-2 text-sm text-maroon-600/80">
                    {loc(f.tagline)}
                  </p>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}

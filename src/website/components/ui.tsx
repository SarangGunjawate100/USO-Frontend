/** Shared presentational primitives for the USO Warkari public website. */
import { useEffect, type ReactNode } from "react";
import { Link } from "react-router";
import { LotusDivider } from "./Ornament";
import { ArrowRightIcon } from "./icons";

/* ------------------------------------------------------------------ */
/* Layout helpers                                                      */
/* ------------------------------------------------------------------ */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${className}`}>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section heading                                                     */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  kicker?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
}) {
  const centered = align === "center";
  return (
    <div
      className={`max-w-2xl ${centered ? "mx-auto text-center" : "text-left"}`}
    >
      {kicker && (
        <span
          className={`inline-block font-marathi-sans text-xs font-semibold uppercase tracking-[0.25em] ${
            light ? "text-gold-300" : "text-saffron-600"
          }`}
        >
          {kicker}
        </span>
      )}
      <h2
        className={`mt-3 font-display text-3xl leading-tight sm:text-4xl md:text-[2.7rem] ${
          light ? "text-cream-50" : "text-maroon-800"
        }`}
      >
        {title}
      </h2>
      {centered && (
        <LotusDivider className={`mt-5 ${light ? "text-gold-400" : ""}`} />
      )}
      {subtitle && (
        <p
          className={`mt-5 text-[15px] leading-relaxed ${
            light ? "text-cream-200/80" : "text-maroon-600/80"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pill / badge                                                        */
/* ------------------------------------------------------------------ */

export function Pill({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-saffron-200 bg-saffron-50/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-saffron-700 ${className}`}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Button (link / anchor / button)                                     */
/* ------------------------------------------------------------------ */

type BtnVariant = "primary" | "outline" | "gold" | "ghost" | "light";
type BtnSize = "sm" | "md" | "lg";

const VARIANTS: Record<BtnVariant, string> = {
  primary:
    "bg-saffron-500 text-white shadow-lg shadow-saffron-500/30 hover:bg-saffron-600",
  gold: "bg-maroon-700 text-cream-100 shadow-lg shadow-maroon-900/30 hover:bg-maroon-800",
  outline:
    "border border-maroon-300 text-maroon-700 hover:border-saffron-500 hover:text-saffron-600",
  ghost: "text-maroon-700 hover:bg-saffron-50",
  light:
    "bg-cream-100 text-maroon-800 hover:bg-white shadow-lg shadow-maroon-900/20",
};

const SIZES: Record<BtnSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-[15px]",
};

export function Btn({
  children,
  to,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  withArrow = false,
}: {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: BtnVariant;
  size?: BtnSize;
  className?: string;
  withArrow?: boolean;
}) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
  const inner = (
    <>
      {children}
      {withArrow && (
        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Misc                                                                */
/* ------------------------------------------------------------------ */

/** Sets the browser tab title for a page. */
export function usePageTitle(title: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = `${title} · USO Warkari`;
    return () => {
      document.title = prev;
    };
  }, [title]);
}

/** Compact decorative page banner shown at the top of inner pages. */
export function PageBanner({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <header className="relative overflow-hidden bg-maroon-800 text-cream-100">
      <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 text-gold-500/20">
        <div className="uso-spin-slow h-full w-full">
          <svg viewBox="0 0 200 200" fill="none" stroke="currentColor">
            <circle cx="100" cy="100" r="90" strokeWidth="1" />
            <circle cx="100" cy="100" r="60" strokeWidth="1" strokeDasharray="3 7" />
          </svg>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-maroon-900 via-transparent to-saffron-700/20" />
      <Container className="relative py-16 text-center sm:py-20">
        <span className="font-marathi-sans text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
          {kicker}
        </span>
        <h1 className="mt-3 font-display text-4xl text-cream-50 sm:text-5xl">
          {title}
        </h1>
        <LotusDivider className="mt-5 text-gold-400" />
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-cream-200/80">
          {subtitle}
        </p>
      </Container>
    </header>
  );
}

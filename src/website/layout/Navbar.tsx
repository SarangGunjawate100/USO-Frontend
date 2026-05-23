import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import { navLinks } from "../data/site";
import { ecosystem } from "../data/ecosystem";
import {
  ArrowRightIcon,
  CloseIcon,
  GiftIcon,
  GlobeIcon,
  HeartIcon,
  MenuIcon,
} from "../components/icons";

/** Brand emblem — the USO Warkari logo on a clean tile. */
function Emblem({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ${className}`}
    >
      <img
        src="/images/logo/uso-warkari-logo.png"
        alt="USO Warkari logo"
        className="h-full w-full object-contain p-0.5"
      />
    </span>
  );
}

function LangToggle({ compact = false }: { compact?: boolean }) {
  const { i18n } = useTranslation();
  const isEnglish = i18n.language !== "mr";
  return (
    <button
      type="button"
      onClick={() => i18n.changeLanguage(isEnglish ? "mr" : "en")}
      aria-label="Toggle language"
      className={`inline-flex items-center gap-2 rounded-full border border-saffron-200 bg-white/70 font-semibold text-maroon-700 transition hover:border-saffron-400 hover:text-saffron-600 ${compact ? "px-3 py-2 text-xs" : "px-3.5 py-2 text-xs"
        }`}
    >
      <GlobeIcon className="h-4 w-4" />
      {isEnglish ? "मराठी" : "English"}
    </button>
  );
}

export default function Navbar() {
  const { t } = useTranslation();
  const loc = useLocalized();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
    setExploreOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Announcement strip */}
      <div className="bg-maroon-800 text-cream-100">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-5 py-1.5 text-center text-[11px] font-medium tracking-wide sm:text-xs">
          <span className="text-gold-300">🚩</span>
          {t("Ashadhi Wari 2026 — Palkhi Prasthan begins 25 June. Walk with us.")}
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-cream-50/95 shadow-[0_8px_30px_-12px_rgba(74,38,17,0.25)] backdrop-blur"
          : "bg-cream-50/80 backdrop-blur"
          }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3">
            <Emblem className="h-11 w-11" />
            <span className="leading-tight">
              <span className="block font-display text-xl font-semibold text-maroon-800">
                USO Warkari
              </span>
              <span className="block font-marathi-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-saffron-600">
                {t("The Living Tradition")}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-sm font-medium transition ${isActive
                    ? "bg-saffron-100 text-saffron-700"
                    : "text-maroon-700 hover:bg-saffron-50 hover:text-saffron-600"
                  }`
                }
              >
                {loc(link.label)}
              </NavLink>
            ))}

            {/* Explore mega-menu */}
            <div
              className="relative"
              onMouseEnter={() => setExploreOpen(true)}
              onMouseLeave={() => setExploreOpen(false)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition ${exploreOpen
                  ? "bg-saffron-100 text-saffron-700"
                  : "text-maroon-700 hover:bg-saffron-50"
                  }`}
              >
                {t("Explore")}
                <ArrowRightIcon
                  className={`h-3.5 w-3.5 transition-transform ${exploreOpen ? "rotate-90" : "rotate-90"
                    }`}
                />
              </button>
              {exploreOpen && (
                <div className="absolute right-0 top-full w-[34rem] pt-3">
                  <div className="grid grid-cols-2 gap-1 rounded-2xl border border-cream-300 bg-cream-50 p-3 shadow-2xl shadow-maroon-900/20">
                    {ecosystem.map((f) => (
                      <Link
                        key={f.slug}
                        to={`/explore/${f.slug}`}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-saffron-50"
                      >
                        <span
                          className={`mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br ${f.accent}`}
                        />
                        <span>
                          <span className="block text-sm font-semibold text-maroon-800 group-hover:text-saffron-700">
                            {loc(f.title)}
                          </span>
                          <span className="block text-xs text-maroon-500">
                            {loc(f.badge)}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LangToggle />
            </div>
            <Link
              to="/donation"
              className="hidden items-center gap-1.5 rounded-full bg-saffron-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-saffron-500/30 transition hover:bg-saffron-600 sm:inline-flex"
            >
              <GiftIcon className="h-4 w-4" />
              {t("Donate")}
            </Link>
            <Link
              to="/signin"
              className="hidden rounded-full border border-maroon-300 px-4 py-2 text-xs font-semibold text-maroon-700 transition hover:border-saffron-400 hover:text-saffron-600 md:inline-flex"
            >
              {t("Join Now")}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-full border border-cream-300 bg-white/70 p-2 text-maroon-700 lg:hidden"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-maroon-900/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col overflow-y-auto bg-cream-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-cream-300 px-5 py-4">
              <span className="font-display text-lg font-semibold text-maroon-800">
                {t("Menu")}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-full border border-cream-300 p-2 text-maroon-700"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium ${isActive
                      ? "bg-saffron-100 text-saffron-700"
                      : "text-maroon-700 hover:bg-saffron-50"
                    }`
                  }
                >
                  {loc(link.label)}
                </NavLink>
              ))}
            </div>
            <div className="px-4">
              <p className="px-4 pb-2 pt-1 font-marathi-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron-600">
                {t("Explore the Ecosystem")}
              </p>
              <div className="grid grid-cols-1 gap-1">
                {ecosystem.map((f) => (
                  <Link
                    key={f.slug}
                    to={`/explore/${f.slug}`}
                    className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-maroon-700 hover:bg-saffron-50"
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${f.accent}`}
                    />
                    {loc(f.title)}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-auto flex flex-col gap-3 border-t border-cream-300 p-5">
              <LangToggle compact />
              <Link
                to="/donation"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron-500 px-5 py-3 text-sm font-semibold text-white"
              >
                <HeartIcon className="h-4 w-4" />
                {t("Support the Mission")}
              </Link>
              <Link
                to="/signin"
                className="inline-flex items-center justify-center rounded-full border border-maroon-300 px-5 py-3 text-sm font-semibold text-maroon-700"
              >
                {t("Login / Join Now")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

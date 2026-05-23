import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import { navLinks } from "../data/site";
import { ecosystem } from "../data/ecosystem";
import { PaisleyBand } from "../components/Ornament";
import { ArrowRightIcon, CheckIcon } from "../components/icons";

export default function Footer() {
  const { t } = useTranslation();
  const loc = useLocalized();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  };

  return (
    <footer className="relative bg-maroon-900 text-cream-200">
      <PaisleyBand className="h-3 w-full text-gold-500/40" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm">
              <img
                src="/images/logo/uso-warkari-logo.png"
                alt="USO Warkari logo"
                className="h-full w-full object-contain p-0.5"
              />
            </span>
            <span className="font-display text-2xl font-semibold text-cream-50">
              USO Warkari
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-200/70">
            {t(
              "A digital home for the Warkari tradition — preserving the Sant Sahitya and carrying the living spirit of the Wari to seekers across the world."
            )}
          </p>
          <p className="mt-6 font-marathi text-lg text-gold-300">
            ॥ ज्ञानोबा माउली तुकाराम ॥
          </p>
        </div>

        {/* Link columns */}
        <div className="lg:col-span-2">
          <h4 className="font-marathi-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            {t("Navigate")}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-cream-200/70 transition hover:text-saffron-300">
                  {loc(l.label)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/donation" className="text-cream-200/70 transition hover:text-saffron-300">
                {t("Donation")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-marathi-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            {t("The Ecosystem")}
          </h4>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
            {ecosystem.slice(0, 7).map((f) => (
              <li key={f.slug}>
                <Link
                  to={`/explore/${f.slug}`}
                  className="text-cream-200/70 transition hover:text-saffron-300"
                >
                  {loc(f.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="lg:col-span-3">
          <h4 className="font-marathi-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            {t("Stay Connected")}
          </h4>
          <p className="mt-4 text-sm text-cream-200/70">
            {t(
              "Festival reminders, new Abhangs and Gurukul updates — once a month."
            )}
          </p>
          {done ? (
            <p className="mt-4 inline-flex items-center gap-2 rounded-xl bg-tulsi-500/20 px-4 py-3 text-sm text-tulsi-300">
              <CheckIcon className="h-4 w-4" />
              {t("Thank you for subscribing!")}
            </p>
          ) : (
            <form onSubmit={submit} className="mt-4">
              <div className="flex overflow-hidden rounded-full border border-maroon-600 bg-maroon-800 focus-within:border-saffron-400">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("Your email")}
                  className="w-full bg-transparent px-4 py-3 text-sm text-cream-100 placeholder:text-cream-200/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex items-center justify-center bg-saffron-500 px-4 text-white transition hover:bg-saffron-600"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
          <p className="mt-6 text-xs text-cream-200/50">
            {t("Pandharpur · Dehu · Alandi, Maharashtra")}
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-maroon-700">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-cream-200/50 sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} USO Warkari.{" "}
            {t("Made with devotion.")}
          </p>
          <div className="flex items-center gap-5">
            <Link to="/about" className="transition hover:text-saffron-300">
              {t("Privacy")}
            </Link>
            <Link to="/about" className="transition hover:text-saffron-300">
              {t("Terms")}
            </Link>
            <Link to="/admin" className="transition hover:text-saffron-300">
              {t("Admin")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

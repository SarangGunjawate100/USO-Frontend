/** Website-themed building blocks for the Sign In / Sign Up pages. */
import {
  useEffect,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { useLocalized } from "../i18n";
import { MandalaRays } from "./Ornament";
import { ArrowRightIcon, CheckIcon, EyeIcon, EyeOffIcon } from "./icons";

/* ------------------------------------------------------------------ */
/* Brand emblem                                                        */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/* Split-screen auth shell                                             */
/* ------------------------------------------------------------------ */

const benefits = [
  { en: "Save personal reflections on every Abhang", mr: "प्रत्येक अभंगावर वैयक्तिक चिंतन जतन करा" },
  { en: "Track your daily नित्यसाधना streak", mr: "आपल्या नित्यसाधनेचे सातत्य नोंदवा" },
  { en: "Get Ekadashi & festival reminders", mr: "एकादशी व उत्सवांची स्मरणपत्रे मिळवा" },
  { en: "Access the full Online Gurukul", mr: "संपूर्ण ऑनलाइन गुरुकुल वापरा" },
];

export function AuthShell({
  pageTitle,
  kicker,
  title,
  subtitle,
  children,
  footer,
  wide = false,
}: {
  pageTitle: string;
  kicker: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  const { t } = useTranslation();
  const loc = useLocalized();

  useEffect(() => {
    const prev = document.title;
    document.title = `${pageTitle} · USO Warkari`;
    return () => {
      document.title = prev;
    };
  }, [pageTitle]);

  return (
    <div className="flex min-h-screen bg-cream-50 font-outfit text-maroon-800 antialiased">
      {/* Brand panel */}
      <aside className="relative hidden w-[44%] max-w-2xl flex-col justify-between overflow-hidden bg-gradient-to-br from-maroon-700 via-maroon-800 to-maroon-900 p-12 text-cream-100 lg:flex">
        <MandalaRays className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 text-gold-500/15 uso-spin-slow" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-saffron-700/30 blur-3xl" />

        <Link to="/" className="relative flex items-center gap-3">
          <Emblem className="h-12 w-12" />
          <span className="leading-tight">
            <span className="block font-display text-2xl font-semibold text-cream-50">
              USO Warkari
            </span>
            <span className="block font-marathi-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300">
              {t("The Living Tradition")}
            </span>
          </span>
        </Link>

        <div className="relative">
          <p className="font-marathi text-3xl leading-snug text-gold-300">
            ॥ जय जय राम कृष्ण हरी ॥
          </p>
          <h2 className="mt-5 font-display text-3xl leading-tight text-cream-50">
            {t("Begin a personal spiritual journey.")}
          </h2>
          <ul className="mt-7 space-y-3.5">
            {benefits.map((b) => (
              <li key={b.en} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-saffron-500/90 text-white">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="text-sm text-cream-200/85">{loc(b)}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-cream-200/55">
          {t("Joining 40,000+ Warkaris across 26 countries.")}
        </p>
      </aside>

      {/* Form panel */}
      <main className="relative flex flex-1 flex-col">
        <div className="flex items-center justify-between px-6 py-5 sm:px-10">
          <Link to="/" className="flex items-center gap-2.5 lg:hidden">
            <Emblem className="h-9 w-9" />
            <span className="font-display text-lg font-semibold text-maroon-800">
              USO Warkari
            </span>
          </Link>
          <span className="hidden lg:block" />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 px-4 py-2 text-xs font-semibold text-maroon-700 transition hover:border-saffron-400 hover:text-saffron-600"
          >
            {t("Back to website")}
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 pb-14 sm:px-10">
          <div className={`w-full ${wide ? "max-w-2xl" : "max-w-md"}`}>
            <span className="font-marathi-sans text-xs font-semibold uppercase tracking-[0.25em] text-saffron-600">
              {kicker}
            </span>
            <h1 className="mt-2 font-display text-4xl font-semibold text-maroon-800">
              {title}
            </h1>
            <p className="mt-2 text-sm text-maroon-600/80">{subtitle}</p>
            <div className="mt-8">{children}</div>
            {footer && (
              <div className="mt-6 text-center text-sm text-maroon-600">
                {footer}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Form field helpers                                                  */
/* ------------------------------------------------------------------ */

export function authInputClass(hasError: boolean) {
  return `w-full rounded-xl border bg-white px-4 py-3 text-sm text-maroon-800 placeholder:text-maroon-400 transition focus:outline-none focus:ring-2 ${
    hasError
      ? "border-error-300 focus:border-error-400 focus:ring-error-500/20"
      : "border-cream-300 focus:border-saffron-400 focus:ring-saffron-200"
  }`;
}

export function AuthField({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-maroon-600"
      >
        {label}
        {required && <span className="text-saffron-600"> *</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-error-500">{error}</p>}
    </div>
  );
}

type AuthInputProps = InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

export function AuthInput({ hasError = false, className = "", ...props }: AuthInputProps) {
  return <input {...props} className={`${authInputClass(hasError)} ${className}`} />;
}

export function PasswordField({
  id,
  value,
  placeholder,
  autoComplete,
  hasError = false,
  onChange,
}: {
  id?: string;
  value: string;
  placeholder?: string;
  autoComplete?: string;
  hasError?: boolean;
  onChange: (value: string) => void;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className={`${authInputClass(hasError)} pr-11`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-maroon-400 transition hover:text-saffron-600"
      >
        {show ? (
          <EyeOffIcon className="h-5 w-5" />
        ) : (
          <EyeIcon className="h-5 w-5" />
        )}
      </button>
    </div>
  );
}

/** Error banner shown above a form on submit failure. */
export function AuthAlert({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 rounded-xl border border-error-300 bg-error-50 px-4 py-3 text-xs font-medium text-error-600">
      {children}
    </div>
  );
}

export function AuthSubmit({
  children,
  loading = false,
}: {
  children: ReactNode;
  loading?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-saffron-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-saffron-500/30 transition hover:bg-saffron-600 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {children}
    </button>
  );
}

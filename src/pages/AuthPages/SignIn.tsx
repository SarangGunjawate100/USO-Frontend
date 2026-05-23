import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { STATIC_ADMIN_CREDENTIALS, useAuth } from "../../context/AuthContext";
import {
  AuthAlert,
  AuthField,
  AuthInput,
  AuthShell,
  AuthSubmit,
  PasswordField,
} from "../../website/components/auth";
import { CheckIcon } from "../../website/components/icons";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LocationState {
  from?: { pathname?: string };
}

export default function SignIn() {
  const { t } = useTranslation();
  const { signIn, rememberedCredentials } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as LocationState | null)?.from?.pathname ?? "/admin";

  const [email, setEmail] = useState(rememberedCredentials?.email ?? "");
  const [password, setPassword] = useState(
    rememberedCredentials?.password ?? ""
  );
  const [remember, setRemember] = useState(Boolean(rememberedCredentials));
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { email?: string; password?: string } = {};
    if (!email.trim()) {
      next.email = t("Email is required");
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = t("Enter a valid email address");
    }
    if (!password) {
      next.password = t("Password is required");
    }
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    setFormError(null);
    window.setTimeout(() => {
      const result = signIn(email, password, remember);
      setSubmitting(false);
      if (result.ok) {
        navigate(redirectTo, { replace: true });
      } else {
        setFormError(result.error);
      }
    }, 350);
  };

  return (
    <AuthShell
      pageTitle="Sign In"
      kicker={t("Welcome back")}
      title={t("Sign in to continue")}
      subtitle={t("Enter your details to continue your spiritual journey.")}
      footer={
        <>
          {t("New to USO Warkari?")}{" "}
          <Link
            to="/signup"
            className="font-semibold text-saffron-600 hover:text-saffron-700"
          >
            {t("Create an account")}
          </Link>
        </>
      }
    >
      <div className="mb-5 rounded-xl border border-saffron-200 bg-saffron-50 px-4 py-3 text-xs leading-relaxed text-maroon-600">
        <span className="font-semibold text-saffron-700">
          {t("Demo admin login")}:{" "}
        </span>
        {STATIC_ADMIN_CREDENTIALS.email} / {STATIC_ADMIN_CREDENTIALS.password}
      </div>

      {formError && <AuthAlert>{formError}</AuthAlert>}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AuthField
          label={t("Email")}
          htmlFor="signin_email"
          required
          error={errors.email}
        >
          <AuthInput
            id="signin_email"
            type="email"
            placeholder="you@example.com"
            value={email}
            hasError={Boolean(errors.email)}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((p) => ({ ...p, email: undefined }));
              setFormError(null);
            }}
          />
        </AuthField>

        <AuthField
          label={t("Password")}
          htmlFor="signin_password"
          required
          error={errors.password}
        >
          <PasswordField
            id="signin_password"
            placeholder="••••••••"
            autoComplete="current-password"
            value={password}
            hasError={Boolean(errors.password)}
            onChange={(v) => {
              setPassword(v);
              setErrors((p) => ({ ...p, password: undefined }));
              setFormError(null);
            }}
          />
        </AuthField>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setRemember((r) => !r)}
            className="inline-flex items-center gap-2 text-sm text-maroon-600"
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-md border transition ${
                remember
                  ? "border-saffron-500 bg-saffron-500 text-white"
                  : "border-cream-300 bg-white"
              }`}
            >
              {remember && <CheckIcon className="h-3.5 w-3.5" />}
            </span>
            {t("Remember me")}
          </button>
          <button
            type="button"
            className="text-sm font-semibold text-saffron-600 hover:text-saffron-700"
          >
            {t("Forgot password?")}
          </button>
        </div>

        <AuthSubmit loading={submitting}>
          {submitting ? t("Signing in...") : t("Sign In")}
        </AuthSubmit>
      </form>
    </AuthShell>
  );
}

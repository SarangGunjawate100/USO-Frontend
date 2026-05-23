import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import { seededRoles } from "../../data/seed";
import { Gender } from "../../types/user";
import { useLocalized } from "../../website/i18n";
import {
  AuthAlert,
  AuthField,
  AuthInput,
  AuthShell,
  AuthSubmit,
  PasswordField,
  authInputClass,
} from "../../website/components/auth";

interface FormValues {
  first_name: string;
  last_name: string;
  email: string;
  mobile_no: string;
  role_id: string;
  gender: Gender | "";
  address: string;
  password: string;
  confirm_password: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[0-9]{10,15}$/;

const emptyValues: FormValues = {
  first_name: "",
  last_name: "",
  email: "",
  mobile_no: "",
  role_id: "",
  gender: "",
  address: "",
  password: "",
  confirm_password: "",
};

export default function SignUp() {
  const { t } = useTranslation();
  const loc = useLocalized();
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const genderOptions: { value: Gender; label: { en: string; mr: string } }[] =
    [
      { value: "male", label: { en: "Male", mr: "पुरुष" } },
      { value: "female", label: { en: "Female", mr: "स्त्री" } },
      { value: "other", label: { en: "Other", mr: "इतर" } },
    ];

  const setField = <K extends keyof FormValues>(
    key: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (formError) setFormError(null);
  };

  const validate = (v: FormValues): FormErrors => {
    const e: FormErrors = {};
    if (!v.first_name.trim()) e.first_name = t("First name is required");
    if (!v.last_name.trim()) e.last_name = t("Last name is required");
    if (!v.email.trim()) {
      e.email = t("Email is required");
    } else if (!EMAIL_REGEX.test(v.email.trim())) {
      e.email = t("Enter a valid email address");
    }
    if (!v.mobile_no.trim()) {
      e.mobile_no = t("Mobile number is required");
    } else if (!MOBILE_REGEX.test(v.mobile_no.trim())) {
      e.mobile_no = t("Enter a valid number (10–15 digits)");
    }
    if (!v.role_id) e.role_id = t("Please select a role");
    if (!v.gender) e.gender = t("Please select a gender");
    if (!v.address.trim()) e.address = t("Address is required");
    if (!v.password) {
      e.password = t("Password is required");
    } else if (v.password.length < 6) {
      e.password = t("Use at least 6 characters");
    }
    if (!v.confirm_password) {
      e.confirm_password = t("Please confirm your password");
    } else if (v.password !== v.confirm_password) {
      e.confirm_password = t("Passwords do not match");
    }
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const result = signUp({
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        mobile_no: values.mobile_no,
        role_id: values.role_id,
        gender: values.gender as Gender,
        address: values.address,
        password: values.password,
      });
      setSubmitting(false);
      if (result.ok) {
        navigate("/admin", { replace: true });
      } else {
        setFormError(result.error);
      }
    }, 400);
  };

  return (
    <AuthShell
      wide
      pageTitle="Sign Up"
      kicker={t("Join Now")}
      title={t("Create your account")}
      subtitle={t(
        "Register to begin a personalised journey on the Warkari path."
      )}
      footer={
        <>
          {t("Already have an account?")}{" "}
          <Link
            to="/signin"
            className="font-semibold text-saffron-600 hover:text-saffron-700"
          >
            {t("Sign in")}
          </Link>
        </>
      }
    >
      {formError && <AuthAlert>{formError}</AuthAlert>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
          <AuthField
            label={t("First name")}
            htmlFor="su_first"
            required
            error={errors.first_name}
          >
            <AuthInput
              id="su_first"
              placeholder={t("First name")}
              value={values.first_name}
              hasError={Boolean(errors.first_name)}
              onChange={(e) => setField("first_name", e.target.value)}
            />
          </AuthField>

          <AuthField
            label={t("Last name")}
            htmlFor="su_last"
            required
            error={errors.last_name}
          >
            <AuthInput
              id="su_last"
              placeholder={t("Last name")}
              value={values.last_name}
              hasError={Boolean(errors.last_name)}
              onChange={(e) => setField("last_name", e.target.value)}
            />
          </AuthField>

          <AuthField
            label={t("Email")}
            htmlFor="su_email"
            required
            error={errors.email}
          >
            <AuthInput
              id="su_email"
              type="email"
              placeholder="you@example.com"
              value={values.email}
              hasError={Boolean(errors.email)}
              onChange={(e) => setField("email", e.target.value)}
            />
          </AuthField>

          <AuthField
            label={t("Mobile number")}
            htmlFor="su_mobile"
            required
            error={errors.mobile_no}
          >
            <AuthInput
              id="su_mobile"
              type="tel"
              placeholder="9876543210"
              value={values.mobile_no}
              hasError={Boolean(errors.mobile_no)}
              onChange={(e) => setField("mobile_no", e.target.value)}
            />
          </AuthField>

          <AuthField
            label={t("Role")}
            htmlFor="su_role"
            required
            error={errors.role_id}
          >
            <select
              id="su_role"
              value={values.role_id}
              onChange={(e) => setField("role_id", e.target.value)}
              className={`${authInputClass(Boolean(errors.role_id))} ${
                values.role_id ? "text-maroon-800" : "text-maroon-400"
              }`}
            >
              <option value="" disabled>
                {t("Select a role")}
              </option>
              {seededRoles.map((role) => (
                <option key={role.id} value={role.id} className="text-maroon-800">
                  {role.role_name}
                </option>
              ))}
            </select>
          </AuthField>

          <AuthField
            label={t("Gender")}
            required
            error={errors.gender}
          >
            <div className="flex gap-2">
              {genderOptions.map((opt) => {
                const active = values.gender === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setField("gender", opt.value)}
                    className={`flex-1 rounded-xl border px-3 py-3 text-sm font-medium transition ${
                      active
                        ? "border-saffron-400 bg-saffron-100 text-saffron-700"
                        : "border-cream-300 bg-white text-maroon-600 hover:border-saffron-300"
                    }`}
                  >
                    {loc(opt.label)}
                  </button>
                );
              })}
            </div>
          </AuthField>

          <div className="sm:col-span-2">
            <AuthField
              label={t("Address")}
              htmlFor="su_address"
              required
              error={errors.address}
            >
              <textarea
                id="su_address"
                rows={2}
                placeholder={t("Street, City, State, PIN")}
                value={values.address}
                onChange={(e) => setField("address", e.target.value)}
                className={`${authInputClass(Boolean(errors.address))} resize-none`}
              />
            </AuthField>
          </div>

          <AuthField
            label={t("Password")}
            htmlFor="su_password"
            required
            error={errors.password}
          >
            <PasswordField
              id="su_password"
              placeholder="••••••••"
              autoComplete="new-password"
              value={values.password}
              hasError={Boolean(errors.password)}
              onChange={(v) => setField("password", v)}
            />
          </AuthField>

          <AuthField
            label={t("Confirm password")}
            htmlFor="su_confirm"
            required
            error={errors.confirm_password}
          >
            <PasswordField
              id="su_confirm"
              placeholder="••••••••"
              autoComplete="new-password"
              value={values.confirm_password}
              hasError={Boolean(errors.confirm_password)}
              onChange={(v) => setField("confirm_password", v)}
            />
          </AuthField>
        </div>

        <div className="mt-6">
          <AuthSubmit loading={submitting}>
            {submitting ? t("Creating account...") : t("Create Account")}
          </AuthSubmit>
        </div>

        <p className="mt-4 text-center text-xs text-maroon-500">
          {t(
            "By joining, you agree to walk the path with respect and devotion."
          )}
        </p>
      </form>
    </AuthShell>
  );
}

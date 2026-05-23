import { FC, FormEvent, useEffect, useState } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import { Gender, User } from "../../types/user";
import { Role } from "../../types/role";

interface UserInfoCardProps {
  user: User;
  roles: Role[];
  onUpdate: (updates: Partial<User>) => void;
}

type InfoFormValues = {
  first_name: string;
  last_name: string;
  email: string;
  mobile_no: string;
  role_id: string;
  gender: Gender | "";
};

type InfoErrors = Partial<Record<keyof InfoFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[0-9]{10,15}$/;

const genderOptions: { value: Gender; label: string }[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

const formatGender = (gender: Gender) =>
  gender.charAt(0).toUpperCase() + gender.slice(1);

const selectClasses = (hasValue: boolean, hasError: boolean) =>
  `h-11 w-full appearance-none rounded-lg border bg-transparent px-4 py-2.5 pr-11 text-sm shadow-theme-xs focus:outline-hidden focus:ring-3 dark:bg-gray-900 ${
    hasError
      ? "border-error-500 focus:border-error-300 focus:ring-error-500/20 dark:border-error-500"
      : "border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700 dark:focus:border-brand-800"
  } ${
    hasValue
      ? "text-gray-800 dark:text-white/90"
      : "text-gray-400 dark:text-gray-400"
  }`;

const UserInfoCard: FC<UserInfoCardProps> = ({ user, roles, onUpdate }) => {
  const { isOpen, openModal, closeModal } = useModal();
  const [values, setValues] = useState<InfoFormValues>({
    first_name: user.first_name,
    last_name: user.last_name,
    email: user.email,
    mobile_no: user.mobile_no,
    role_id: user.role_id,
    gender: user.gender,
  });
  const [errors, setErrors] = useState<InfoErrors>({});

  useEffect(() => {
    if (!isOpen) return;
    setValues({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      mobile_no: user.mobile_no,
      role_id: user.role_id,
      gender: user.gender,
    });
    setErrors({});
  }, [isOpen, user]);

  const roleName =
    roles.find((r) => r.id === user.role_id)?.role_name ?? "—";

  const setField = <K extends keyof InfoFormValues>(
    key: K,
    value: InfoFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (next: InfoFormValues): InfoErrors => {
    const e: InfoErrors = {};
    if (!next.first_name.trim()) e.first_name = "First name is required";
    if (!next.last_name.trim()) e.last_name = "Last name is required";

    if (!next.email.trim()) {
      e.email = "Email is required";
    } else if (!EMAIL_REGEX.test(next.email.trim())) {
      e.email = "Enter a valid email address";
    }

    if (!next.mobile_no.trim()) {
      e.mobile_no = "Mobile number is required";
    } else if (!MOBILE_REGEX.test(next.mobile_no.trim())) {
      e.mobile_no = "Enter a valid mobile number (10-15 digits)";
    }

    if (!next.role_id) e.role_id = "Role is required";
    if (!next.gender) e.gender = "Gender is required";
    return e;
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    onUpdate({
      first_name: values.first_name.trim(),
      last_name: values.last_name.trim(),
      email: values.email.trim(),
      mobile_no: values.mobile_no.trim(),
      role_id: values.role_id,
      gender: values.gender as Gender,
    });
    closeModal();
  };

  return (
    <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
            Personal Information
          </h4>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                First Name
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                {user.first_name || "—"}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Last Name
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                {user.last_name || "—"}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Email
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90 break-all">
                {user.email || "—"}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Mobile Number
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                {user.mobile_no || "—"}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Role
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                {roleName}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Gender
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                {formatGender(user.gender)}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={openModal}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
        >
          <svg
            className="fill-current"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
              fill="currentColor"
            />
          </svg>
          Edit
        </button>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        className="max-w-[700px] m-4 max-h-[90vh] flex flex-col"
      >
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={handleSave}
          noValidate
        >
          <div className="flex-shrink-0 border-b border-gray-200 px-6 py-5 dark:border-gray-800 lg:px-8 lg:py-6">
            <h4 className="pr-12 text-2xl font-semibold text-gray-800 dark:text-white/90">
              Edit Personal Information
            </h4>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Update your details to keep your profile up-to-date.
            </p>
          </div>

          <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-5 lg:px-8">
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                <div>
                  <Label htmlFor="info_first_name">
                    First Name <span className="text-error-500">*</span>
                  </Label>
                  <Input
                    id="info_first_name"
                    type="text"
                    value={values.first_name}
                    error={Boolean(errors.first_name)}
                    hint={errors.first_name}
                    onChange={(e) => setField("first_name", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="info_last_name">
                    Last Name <span className="text-error-500">*</span>
                  </Label>
                  <Input
                    id="info_last_name"
                    type="text"
                    value={values.last_name}
                    error={Boolean(errors.last_name)}
                    hint={errors.last_name}
                    onChange={(e) => setField("last_name", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="info_email">
                    Email <span className="text-error-500">*</span>
                  </Label>
                  <Input
                    id="info_email"
                    type="email"
                    value={values.email}
                    error={Boolean(errors.email)}
                    hint={errors.email}
                    onChange={(e) => setField("email", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="info_mobile_no">
                    Mobile Number <span className="text-error-500">*</span>
                  </Label>
                  <Input
                    id="info_mobile_no"
                    type="text"
                    value={values.mobile_no}
                    error={Boolean(errors.mobile_no)}
                    hint={errors.mobile_no}
                    onChange={(e) => setField("mobile_no", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="info_role_id">
                    Role <span className="text-error-500">*</span>
                  </Label>
                  <select
                    id="info_role_id"
                    value={values.role_id}
                    onChange={(e) => setField("role_id", e.target.value)}
                    className={selectClasses(
                      Boolean(values.role_id),
                      Boolean(errors.role_id)
                    )}
                  >
                    <option value="" disabled>
                      Select a role
                    </option>
                    {roles.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.role_name}
                      </option>
                    ))}
                  </select>
                  {errors.role_id && (
                    <p className="mt-1.5 text-xs text-error-500">
                      {errors.role_id}
                    </p>
                  )}
                </div>

                <div>
                  <Label>
                    Gender <span className="text-error-500">*</span>
                  </Label>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    {genderOptions.map((opt) => (
                      <label
                        key={opt.value}
                        className="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <input
                          type="radio"
                          name="info_gender"
                          value={opt.value}
                          checked={values.gender === opt.value}
                          onChange={() => setField("gender", opt.value)}
                          className="h-4 w-4 cursor-pointer accent-brand-500"
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                  {errors.gender && (
                    <p className="mt-1.5 text-xs text-error-500">
                      {errors.gender}
                    </p>
                  )}
                </div>
            </div>
          </div>

          <div className="flex flex-shrink-0 items-center justify-end gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-800 lg:px-8">
            <Button size="sm" variant="outline" onClick={closeModal}>
              Close
            </Button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-3 text-sm text-white shadow-theme-xs transition hover:bg-brand-600"
            >
              Save Changes
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default UserInfoCard;

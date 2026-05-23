import { ChangeEvent, FC, FormEvent, useEffect, useRef, useState } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import { Gender, User } from "../../types/user";
import { Role } from "../../types/role";

interface UserMetaCardProps {
  user: User;
  roles: Role[];
  onUpdate: (updates: Partial<User>) => void;
}

type MetaFormValues = {
  first_name: string;
  last_name: string;
  role_id: string;
  gender: Gender | "";
};

type MetaErrors = Partial<Record<keyof MetaFormValues, string>>;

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

const MAX_AVATAR_BYTES = 2 * 1024 * 1024;

const UserMetaCard: FC<UserMetaCardProps> = ({ user, roles, onUpdate }) => {
  const { isOpen, openModal, closeModal } = useModal();
  const [values, setValues] = useState<MetaFormValues>({
    first_name: user.first_name,
    last_name: user.last_name,
    role_id: user.role_id,
    gender: user.gender,
  });
  const [errors, setErrors] = useState<MetaErrors>({});
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarPick = () => {
    avatarInputRef.current?.click();
  };

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setAvatarError("Please select an image file.");
      return;
    }
    if (file.size > MAX_AVATAR_BYTES) {
      setAvatarError("Image must be 2MB or smaller.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUpdate({ avatar_url: reader.result });
        setAvatarError(null);
      }
    };
    reader.onerror = () => setAvatarError("Could not read the selected image.");
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (!isOpen) return;
    setValues({
      first_name: user.first_name,
      last_name: user.last_name,
      role_id: user.role_id,
      gender: user.gender,
    });
    setErrors({});
  }, [isOpen, user]);

  const roleName =
    roles.find((r) => r.id === user.role_id)?.role_name ?? "Unknown role";
  const fullName = `${user.first_name} ${user.last_name}`.trim();

  const setField = <K extends keyof MetaFormValues>(
    key: K,
    value: MetaFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (next: MetaFormValues): MetaErrors => {
    const e: MetaErrors = {};
    if (!next.first_name.trim()) e.first_name = "First name is required";
    if (!next.last_name.trim()) e.last_name = "Last name is required";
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
      role_id: values.role_id,
      gender: values.gender as Gender,
    });
    closeModal();
  };

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col items-center w-full gap-6 xl:flex-row">
            <div className="relative">
              <div className="w-20 h-20 overflow-hidden border border-gray-200 rounded-full dark:border-gray-800">
                <img
                  src={user.avatar_url || "/images/user/owner.jpg"}
                  alt={fullName || "user"}
                  className="object-cover w-full h-full"
                />
              </div>
              <button
                type="button"
                onClick={handleAvatarPick}
                aria-label="Change profile photo"
                title="Change profile photo"
                className="absolute -bottom-1 -right-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-500 text-white shadow-theme-xs ring-2 ring-white transition hover:bg-brand-600 dark:ring-gray-900"
              >
                <svg
                  className="fill-current"
                  width="14"
                  height="14"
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
              </button>
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>
            <div className="order-3 xl:order-2">
              <h4 className="mb-2 text-lg font-semibold text-center text-gray-800 dark:text-white/90 xl:text-left">
                {fullName || "—"}
              </h4>
              {avatarError && (
                <p className="mb-2 text-xs text-center text-error-500 xl:text-left">
                  {avatarError}
                </p>
              )}
              <div className="flex flex-col items-center gap-1 text-center xl:flex-row xl:gap-3 xl:text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {roleName}
                </p>
                <div className="hidden h-3.5 w-px bg-gray-300 dark:bg-gray-700 xl:block"></div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {formatGender(user.gender)}
                </p>
                <div className="hidden h-3.5 w-px bg-gray-300 dark:bg-gray-700 xl:block"></div>
                <p
                  className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1"
                  title={user.address}
                >
                  {user.address}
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
      </div>

      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        className="max-w-[600px] m-4 max-h-[90vh] flex flex-col"
      >
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={handleSave}
          noValidate
        >
          <div className="flex-shrink-0 border-b border-gray-200 px-6 py-5 dark:border-gray-800 lg:px-8 lg:py-6">
            <h4 className="pr-12 text-2xl font-semibold text-gray-800 dark:text-white/90">
              Edit Profile Header
            </h4>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Update the name, role and gender shown on your profile header.
            </p>
          </div>

          <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-5 lg:px-8">
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
              <div>
                <Label htmlFor="meta_first_name">
                  First Name <span className="text-error-500">*</span>
                </Label>
                <Input
                  id="meta_first_name"
                  type="text"
                  value={values.first_name}
                  error={Boolean(errors.first_name)}
                  hint={errors.first_name}
                  onChange={(e) => setField("first_name", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="meta_last_name">
                  Last Name <span className="text-error-500">*</span>
                </Label>
                <Input
                  id="meta_last_name"
                  type="text"
                  value={values.last_name}
                  error={Boolean(errors.last_name)}
                  hint={errors.last_name}
                  onChange={(e) => setField("last_name", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="meta_role_id">
                  Role <span className="text-error-500">*</span>
                </Label>
                <select
                  id="meta_role_id"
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
                        name="meta_gender"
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
    </>
  );
};

export default UserMetaCard;

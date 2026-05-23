import { FC, FormEvent, useEffect, useState } from "react";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import PasswordInput from "../form/input/PasswordInput";
import TextArea from "../form/input/TextArea";
import { Role } from "../../types/role";
import {
  Gender,
  User,
  UserFormErrors,
  UserFormValues,
  UserModalMode,
} from "../../types/user";

interface UserFormModalProps {
  isOpen: boolean;
  mode: UserModalMode;
  initialUser?: User | null;
  roles: Role[];
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (values: UserFormValues) => void;
}

const emptyValues: UserFormValues = {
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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[0-9]{10,15}$/;

const genderOptions: { value: Gender; label: string }[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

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

const UserFormModal: FC<UserFormModalProps> = ({
  isOpen,
  mode,
  initialUser,
  roles,
  isSubmitting = false,
  onClose,
  onSubmit,
}) => {
  const [values, setValues] = useState<UserFormValues>(emptyValues);
  const [errors, setErrors] = useState<UserFormErrors>({});

  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialUser) {
      setValues({
        first_name: initialUser.first_name,
        last_name: initialUser.last_name,
        email: initialUser.email,
        mobile_no: initialUser.mobile_no,
        role_id: initialUser.role_id,
        gender: initialUser.gender,
        address: initialUser.address,
        password: "",
        confirm_password: "",
      });
    } else {
      setValues(emptyValues);
    }
    setErrors({});
  }, [isOpen, mode, initialUser]);

  const setField = <K extends keyof UserFormValues>(
    key: K,
    value: UserFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (next: UserFormValues): UserFormErrors => {
    const e: UserFormErrors = {};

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
    if (!next.address.trim()) e.address = "Address is required";

    const isEdit = mode === "edit";
    const passwordProvided =
      next.password.length > 0 || next.confirm_password.length > 0;

    if (!isEdit || passwordProvided) {
      if (!next.password) {
        e.password = "Password is required";
      } else if (next.password.length < 6) {
        e.password = "Password must be at least 6 characters";
      }

      if (!next.confirm_password) {
        e.confirm_password = "Please confirm your password";
      } else if (next.password !== next.confirm_password) {
        e.confirm_password = "Passwords do not match";
      }
    }

    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    onSubmit({
      ...values,
      first_name: values.first_name.trim(),
      last_name: values.last_name.trim(),
      email: values.email.trim(),
      mobile_no: values.mobile_no.trim(),
      address: values.address.trim(),
    });
  };

  const isEdit = mode === "edit";
  const title = isEdit ? "Edit User" : "Add User";
  const description = isEdit
    ? "Update the user details below. Leave password blank to keep the current password."
    : "Fill in the details below to create a new user.";
  const submitLabel = isEdit ? "Update User" : "Add User";
  const submittingLabel = isEdit ? "Updating..." : "Adding...";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-[760px] m-4 max-h-[90vh] flex flex-col"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex min-h-0 flex-1 flex-col"
      >
        <div className="flex-shrink-0 border-b border-gray-200 px-6 py-5 dark:border-gray-800 lg:px-8 lg:py-6">
          <h4 className="pr-12 text-lg font-semibold text-gray-800 dark:text-white/90">
            {title}
          </h4>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>

        <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-5 lg:px-8">
          <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="first_name">
              First Name <span className="text-error-500">*</span>
            </Label>
            <Input
              id="first_name"
              name="first_name"
              placeholder="John"
              value={values.first_name}
              error={Boolean(errors.first_name)}
              hint={errors.first_name}
              onChange={(e) => setField("first_name", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="last_name">
              Last Name <span className="text-error-500">*</span>
            </Label>
            <Input
              id="last_name"
              name="last_name"
              placeholder="Doe"
              value={values.last_name}
              error={Boolean(errors.last_name)}
              hint={errors.last_name}
              onChange={(e) => setField("last_name", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="email">
              Email <span className="text-error-500">*</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="john.doe@example.com"
              value={values.email}
              error={Boolean(errors.email)}
              hint={errors.email}
              onChange={(e) => setField("email", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="mobile_no">
              Mobile Number <span className="text-error-500">*</span>
            </Label>
            <Input
              id="mobile_no"
              name="mobile_no"
              type="text"
              placeholder="9876543210"
              value={values.mobile_no}
              error={Boolean(errors.mobile_no)}
              hint={errors.mobile_no}
              onChange={(e) => setField("mobile_no", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="role_id">
              Role <span className="text-error-500">*</span>
            </Label>
            <select
              id="role_id"
              name="role_id"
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
              <p className="mt-1.5 text-xs text-error-500">{errors.role_id}</p>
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
                    name="gender"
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
              <p className="mt-1.5 text-xs text-error-500">{errors.gender}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <Label htmlFor="address">
              Address <span className="text-error-500">*</span>
            </Label>
            <TextArea
              placeholder="Street, City, State, ZIP"
              rows={3}
              value={values.address}
              error={Boolean(errors.address)}
              hint={errors.address}
              onChange={(value) => setField("address", value)}
            />
          </div>

          <div>
            <Label htmlFor="password">
              Password{" "}
              {!isEdit && <span className="text-error-500">*</span>}
              {isEdit && (
                <span className="ml-1 text-xs font-normal text-gray-400">
                  (leave blank to keep current)
                </span>
              )}
            </Label>
            <PasswordInput
              id="password"
              name="password"
              placeholder="••••••••"
              value={values.password}
              error={Boolean(errors.password)}
              hint={errors.password}
              autoComplete={isEdit ? "new-password" : "new-password"}
              onChange={(e) => setField("password", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="confirm_password">
              Confirm Password{" "}
              {!isEdit && <span className="text-error-500">*</span>}
            </Label>
            <PasswordInput
              id="confirm_password"
              name="confirm_password"
              placeholder="••••••••"
              value={values.confirm_password}
              error={Boolean(errors.confirm_password)}
              hint={errors.confirm_password}
              autoComplete="new-password"
              onChange={(e) => setField("confirm_password", e.target.value)}
            />
          </div>
        </div>

        </div>

        <div className="flex flex-shrink-0 flex-col-reverse gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-800 sm:flex-row sm:justify-end lg:px-8">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-5 py-3.5 text-sm text-white shadow-theme-xs transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-brand-300 sm:w-auto"
          >
            {isSubmitting ? submittingLabel : submitLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default UserFormModal;

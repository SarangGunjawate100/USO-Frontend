import { FC, FormEvent, useEffect, useState } from "react";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import { Role, RoleFormValues, RoleModalMode } from "../../types/role";

interface RoleFormModalProps {
  isOpen: boolean;
  mode: RoleModalMode;
  initialRole?: Role | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (values: RoleFormValues) => void;
}

const emptyValues: RoleFormValues = { role_name: "" };

const RoleFormModal: FC<RoleFormModalProps> = ({
  isOpen,
  mode,
  initialRole,
  isSubmitting = false,
  onClose,
  onSubmit,
}) => {
  const [values, setValues] = useState<RoleFormValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<keyof RoleFormValues, string>>>({});

  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialRole) {
      setValues({ role_name: initialRole.role_name });
    } else {
      setValues(emptyValues);
    }
    setErrors({});
  }, [isOpen, mode, initialRole]);

  const validate = (next: RoleFormValues) => {
    const nextErrors: Partial<Record<keyof RoleFormValues, string>> = {};
    if (!next.role_name.trim()) {
      nextErrors.role_name = "Role name is required";
    } else if (next.role_name.trim().length < 2) {
      nextErrors.role_name = "Role name must be at least 2 characters";
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSubmit({ role_name: values.role_name.trim() });
  };

  const title = mode === "edit" ? "Edit Role" : "Add Role";
  const description =
    mode === "edit"
      ? "Update the role details below."
      : "Create a new role by filling out the form below.";
  const submitLabel = mode === "edit" ? "Update Role" : "Add Role";
  const submittingLabel = mode === "edit" ? "Updating..." : "Adding...";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-[500px] m-4 max-h-[90vh] flex flex-col"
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
          <div>
            <Label htmlFor="role_name">
              Role Name <span className="text-error-500">*</span>
            </Label>
            <Input
              id="role_name"
              name="role_name"
              type="text"
              placeholder="e.g. Administrator"
              value={values.role_name}
              error={Boolean(errors.role_name)}
              hint={errors.role_name}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, role_name: e.target.value }))
              }
            />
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
            className={`inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-5 py-3.5 text-sm text-white shadow-theme-xs transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-brand-300 sm:w-auto`}
          >
            {isSubmitting ? submittingLabel : submitLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default RoleFormModal;

import { FC, ReactNode } from "react";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";

type ConfirmVariant = "success" | "warning" | "primary";

interface ConfirmActionModalProps {
  isOpen: boolean;
  title: string;
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  loadingLabel?: string;
  isLoading?: boolean;
  variant?: ConfirmVariant;
  icon?: ReactNode;
  onClose: () => void;
  onConfirm: () => void;
}

const variantStyles: Record<
  ConfirmVariant,
  { iconWrap: string; iconColor: string; button: string }
> = {
  success: {
    iconWrap: "bg-success-50 dark:bg-success-500/10",
    iconColor: "text-success-500",
    button:
      "bg-success-500 hover:bg-success-600 disabled:bg-success-300",
  },
  warning: {
    iconWrap: "bg-warning-50 dark:bg-warning-500/10",
    iconColor: "text-warning-500",
    button:
      "bg-warning-500 hover:bg-warning-600 disabled:bg-warning-300",
  },
  primary: {
    iconWrap: "bg-brand-50 dark:bg-brand-500/10",
    iconColor: "text-brand-500",
    button: "bg-brand-500 hover:bg-brand-600 disabled:bg-brand-300",
  },
};

const defaultIcon = (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5 12.5L10 17.5L19 8.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ConfirmActionModal: FC<ConfirmActionModalProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  loadingLabel = "Processing...",
  isLoading = false,
  variant = "primary",
  icon,
  onClose,
  onConfirm,
}) => {
  const styles = variantStyles[variant];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-[450px] m-4 p-6 lg:p-8"
    >
      <div className="flex flex-col items-center text-center">
        <div
          className={`mb-5 flex h-14 w-14 items-center justify-center rounded-full ${styles.iconWrap}`}
        >
          <span className={styles.iconColor}>{icon ?? defaultIcon}</span>
        </div>

        <h4 className="mb-2 text-lg font-semibold text-gray-800 dark:text-white/90">
          {title}
        </h4>
        <div className="mb-6 text-sm text-gray-500 dark:text-gray-400">
          {message}
        </div>

        <div className="flex w-full flex-col-reverse gap-3 sm:flex-row sm:justify-center">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="w-full sm:w-auto"
          >
            {cancelLabel}
          </Button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm text-white shadow-theme-xs transition disabled:cursor-not-allowed sm:w-auto ${styles.button}`}
          >
            {isLoading ? loadingLabel : confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmActionModal;

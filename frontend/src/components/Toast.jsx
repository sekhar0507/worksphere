import { HiOutlineCheckCircle, HiOutlineExclamationCircle, HiOutlineInformationCircle, HiOutlineX } from 'react-icons/hi';

const ICONS = {
  success: HiOutlineCheckCircle,
  error: HiOutlineExclamationCircle,
  info: HiOutlineInformationCircle,
};

/**
 * Toast notification component.
 * Rendered by any page that uses the useToast hook.
 *
 * @param {{ message: string, type: 'success'|'error'|'info' } | null} toast
 * @param {function} onClose
 */
const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  const Icon = ICONS[toast.type] || ICONS.info;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="toast-container"
    >
      <div className={`toast toast-${toast.type} justify-between`}>
        <span className="flex items-center gap-2">
          <Icon className="w-5 h-5 shrink-0" />
          {toast.message}
        </span>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Dismiss notification"
            className="ml-3 p-0.5 rounded hover:bg-white/20 transition-colors"
          >
            <HiOutlineX className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Toast;

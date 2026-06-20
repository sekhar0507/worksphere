import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineExclamationCircle } from 'react-icons/hi';

/**
 * Accessible confirmation modal — replaces window.confirm().
 *
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {string}  props.title
 * @param {string}  props.message
 * @param {string}  [props.confirmLabel='Delete']
 * @param {string}  [props.cancelLabel='Cancel']
 * @param {string}  [props.variant='danger'] - 'danger' | 'warning'
 * @param {function} props.onConfirm
 * @param {function} props.onCancel
 */
const ConfirmModal = ({
  isOpen,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) => {
  const cancelRef = useRef(null);

  // Focus trap: focus cancel button when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => cancelRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isOpen) onCancel();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onCancel]);

  const confirmClasses =
    variant === 'danger'
      ? 'bg-danger-500 hover:bg-danger-600 shadow-danger-500/25 focus:ring-danger-400'
      : 'bg-warning-500 hover:bg-warning-600 shadow-warning-500/25 focus:ring-warning-400';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onCancel}
            aria-hidden="true"
          />

          {/* Dialog */}
          <motion.div
            key="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-message"
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-sm bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700/50 shadow-2xl p-6">
              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-danger-400/10 dark:bg-danger-400/15 mx-auto mb-4">
                <HiOutlineExclamationCircle className="w-6 h-6 text-danger-500" />
              </div>

              {/* Text */}
              <h2
                id="confirm-title"
                className="text-base font-bold text-surface-900 dark:text-white text-center mb-2"
              >
                {title}
              </h2>
              {message && (
                <p
                  id="confirm-message"
                  className="text-sm text-surface-500 dark:text-surface-400 text-center mb-6"
                >
                  {message}
                </p>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  ref={cancelRef}
                  onClick={onCancel}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-surface-200 dark:border-surface-700 text-sm font-medium text-surface-600 dark:text-surface-400 hover:bg-surface-50 dark:hover:bg-surface-700 focus:outline-none focus:ring-2 focus:ring-surface-400 transition-colors"
                >
                  {cancelLabel}
                </button>
                <button
                  onClick={onConfirm}
                  className={`flex-1 px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-surface-800 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${confirmClasses}`}
                >
                  {confirmLabel}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ConfirmModal;

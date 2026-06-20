import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineExclamationCircle, HiOutlineCheckCircle } from 'react-icons/hi';

/**
 * Premium auth input with 5 visual states, icon support, and accessible validation.
 *
 * @param {object} props
 * @param {string} props.id - Unique input ID
 * @param {string} props.name - Input name attribute
 * @param {string} [props.type='text'] - Input type
 * @param {string} props.value - Controlled value
 * @param {function} props.onChange - Change handler
 * @param {string} [props.placeholder] - Placeholder text
 * @param {string} props.label - Visible label
 * @param {React.ComponentType} [props.icon] - Left icon component
 * @param {string} [props.error] - Error message (triggers error state)
 * @param {string} [props.success] - Success message (triggers success state)
 * @param {boolean} [props.disabled] - Disabled state
 * @param {function} [props.onBlur] - Blur handler for validation
 * @param {React.ReactNode} [props.rightElement] - Element rendered on the right (e.g. password toggle)
 * @param {string} [props.autoComplete] - Autocomplete attribute
 */
const AuthInput = ({
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  label,
  icon: Icon,
  error,
  success,
  disabled,
  onBlur,
  rightElement,
  autoComplete,
}) => {
  const hasError = !!error;
  const hasSuccess = !!success && !hasError;

  const stateClass = hasError
    ? 'input-error'
    : hasSuccess
      ? 'input-success'
      : '';

  // Safely generate messageId — fall back to a stable value if id is missing
  const messageId = id ? `${id}-message` : undefined;

  return (
    <div className="space-y-2">
      {/* Label */}
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-surface-700 dark:text-surface-200 tracking-wide"
        >
          {label}
        </label>
      )}

      {/* Input wrapper */}
      <div className="relative">
        {/* Left icon */}
        {Icon && (
          <Icon
            className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${
              hasError
                ? 'text-danger-400'
                : hasSuccess
                  ? 'text-success-400'
                  : 'text-surface-400'
            }`}
            aria-hidden="true"
          />
        )}

        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={hasError}
          aria-describedby={hasError || hasSuccess ? messageId : undefined}
          className={`auth-input w-full ${Icon ? 'pl-12' : 'pl-4'} ${rightElement ? 'pr-14' : 'pr-4'} bg-surface-50 dark:bg-surface-900/80 border border-surface-200 dark:border-surface-700 text-surface-800 dark:text-surface-100 placeholder-surface-400 dark:placeholder-surface-500 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed ${stateClass}`}
        />

        {/* Right element (e.g. password toggle) */}
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>

      {/* Validation message */}
      <AnimatePresence mode="wait">
        {hasError && (
          <motion.p
            key="error"
            id={messageId}
            role="alert"
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-1.5 text-sm text-danger-500 dark:text-danger-400"
          >
            <HiOutlineExclamationCircle className="w-4 h-4 shrink-0" />
            {error}
          </motion.p>
        )}
        {hasSuccess && (
          <motion.p
            key="success"
            id={messageId}
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-1.5 text-sm text-success-500 dark:text-success-400"
          >
            <HiOutlineCheckCircle className="w-4 h-4 shrink-0" />
            {success}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AuthInput;

import { useState, useMemo } from 'react';
import { HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import AuthInput from './AuthInput';

/**
 * Compute password strength from 0–4.
 *   0 = empty, 1 = weak, 2 = fair, 3 = medium, 4 = strong
 */
const computeStrength = (password) => {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return Math.min(score, 4);
};

const STRENGTH_CONFIG = {
  0: { label: '', color: 'transparent', width: '0%' },
  1: { label: 'Weak', color: '#ef4444', width: '25%' },
  2: { label: 'Fair', color: '#f97316', width: '50%' },
  3: { label: 'Medium', color: '#eab308', width: '75%' },
  4: { label: 'Strong', color: '#22c55e', width: '100%' },
};

/**
 * Password input with show/hide toggle and optional strength indicator.
 *
 * @param {object} props
 * @param {string} props.id - Unique input ID
 * @param {string} props.name - Input name
 * @param {string} props.value - Controlled value
 * @param {function} props.onChange - Change handler
 * @param {string} [props.placeholder] - Placeholder text
 * @param {string} props.label - Label text
 * @param {string} [props.error] - Error message
 * @param {string} [props.success] - Success message
 * @param {boolean} [props.showStrength=false] - Show strength indicator
 * @param {function} [props.onBlur] - Blur handler
 */
const PasswordInput = ({
  id,
  name,
  value,
  onChange,
  placeholder = 'Enter your password',
  label = 'Password',
  error,
  success,
  showStrength = false,
  onBlur,
}) => {
  const [visible, setVisible] = useState(false);

  const strength = useMemo(() => computeStrength(value), [value]);
  const cfg = STRENGTH_CONFIG[strength];

  const toggleButton = (
    <button
      type="button"
      onClick={() => setVisible((v) => !v)}
      className="p-1 rounded-lg text-surface-400 hover:text-surface-600 dark:hover:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-700/50 transition-all duration-150"
      aria-label={visible ? 'Hide password' : 'Show password'}
    >
      {visible ? (
        <HiOutlineEyeOff className="w-5 h-5" />
      ) : (
        <HiOutlineEye className="w-5 h-5" />
      )}
    </button>
  );

  return (
    <div className="space-y-2">
      <AuthInput
        id={id}
        name={name}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        label={label}
        icon={HiOutlineLockClosed}
        error={error}
        success={success}
        rightElement={toggleButton}
        autoComplete={showStrength ? 'new-password' : 'current-password'}
      />

      {/* Strength indicator */}
      {showStrength && value && (
        <div className="space-y-1.5 pt-0.5">
          <div className="strength-bar-track">
            <div
              className="strength-bar-fill"
              style={{ width: cfg.width, backgroundColor: cfg.color }}
            />
          </div>
          {cfg.label && (
            <p className="text-xs font-medium" style={{ color: cfg.color }}>
              Password strength: {cfg.label}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default PasswordInput;

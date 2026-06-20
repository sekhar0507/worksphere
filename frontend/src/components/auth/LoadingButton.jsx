import { motion } from 'framer-motion';

/**
 * Premium CTA button with gradient, glow, hover/press micro-animations, and loading state.
 *
 * @param {object} props
 * @param {boolean} [props.loading=false] - Whether the button is in loading state
 * @param {string} [props.loadingText='Please wait...'] - Text shown during loading
 * @param {React.ReactNode} props.children - Button label
 * @param {boolean} [props.disabled=false] - Disabled state
 * @param {string} [props.type='submit'] - Button type
 * @param {string} [props.id] - Button ID
 */
const LoadingButton = ({
  loading = false,
  loadingText = 'Please wait...',
  children,
  disabled = false,
  type = 'submit',
  id,
}) => {
  const isDisabled = loading || disabled;

  return (
    <motion.button
      type={type}
      id={id}
      disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.02 } : {}}
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={`
        relative w-full min-h-[52px] rounded-xl
        bg-gradient-to-r from-primary-500 via-primary-600 to-accent-500
        text-white text-[0.9375rem] font-semibold tracking-wide
        shadow-lg shadow-primary-500/25
        transition-all duration-300 ease-out
        cursor-pointer
        ${isDisabled
          ? 'opacity-55 cursor-not-allowed'
          : 'hover:shadow-xl hover:shadow-primary-500/35'
        }
      `}
    >
      {/* Glow overlay on hover */}
      {!isDisabled && (
        <span
          className="absolute inset-0 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300"
          style={{
            background: 'linear-gradient(to right, rgba(59,130,246,0.15), rgba(139,92,246,0.15))',
          }}
          aria-hidden="true"
        />
      )}

      <span className="relative inline-flex items-center justify-center gap-2.5">
        {loading && (
          <span
            className="w-5 h-5 border-2 border-white/25 border-t-white rounded-full animate-spin"
            aria-hidden="true"
          />
        )}
        {loading ? loadingText : children}
      </span>
    </motion.button>
  );
};

export default LoadingButton;

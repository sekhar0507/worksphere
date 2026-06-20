import { HiSun, HiMoon } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';

const DarkModeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      id="dark-mode-toggle"
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 dark:focus:ring-offset-surface-900"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #1e293b, #334155)'
          : 'linear-gradient(135deg, #fbbf24, #f59e0b)'
      }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span
        className={`absolute top-0.5 flex items-center justify-center w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${
          isDark ? 'left-[30px]' : 'left-0.5'
        }`}
      >
        {isDark ? (
          <HiMoon className="w-3.5 h-3.5 text-surface-700" />
        ) : (
          <HiSun className="w-3.5 h-3.5 text-amber-500" />
        )}
      </span>
    </button>
  );
};

export default DarkModeToggle;

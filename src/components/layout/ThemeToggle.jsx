import { AnimatePresence, motion } from 'framer-motion';
import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../../contexts/ThemeContext';

function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={
        'relative inline-flex h-9 w-9 items-center justify-center rounded-full ' +
        'border border-secondary-200 bg-white text-secondary-700 shadow-sm ' +
        'hover:bg-secondary-50 hover:text-primary-600 ' +
        'dark:border-secondary-700 dark:bg-secondary-800 dark:text-secondary-200 ' +
        'dark:hover:bg-secondary-700 dark:hover:text-primary-300 ' +
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ' +
        'dark:focus:ring-offset-secondary-900 transition-colors duration-300 ' +
        className
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon"
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute inline-flex"
          >
            <FiMoon size={18} />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute inline-flex"
          >
            <FiSun size={18} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export default ThemeToggle;

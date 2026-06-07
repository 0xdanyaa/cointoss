import { motion } from 'framer-motion'

/**
 * ThemeToggle
 * Props:
 *  theme      – 'dark' | 'light'
 *  onToggle   – function
 */
export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'

  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.92 }}
      className="
        flex items-center gap-2
        px-3.5 py-2 rounded-full
        font-mono text-[11px] tracking-[0.06em]
        border border-white/10 bg-white/[0.04]
        opacity-60 hover:opacity-100
        transition-opacity duration-200
        cursor-pointer
        focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30
      "
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -30, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="text-sm"
      >
        {isDark ? '☀' : '☽'}
      </motion.span>
      <span>{isDark ? 'Light' : 'Dark'}</span>
    </motion.button>
  )
}

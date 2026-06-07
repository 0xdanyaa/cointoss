import { AnimatePresence, motion } from 'framer-motion'

/**
 * Result
 * Props:
 *  result   – 'Heads' | 'Tails' | null
 *  flipping – boolean
 */
export default function Result({ result, flipping }) {
  const label = flipping ? 'Flipping…' : result ? 'Result' : 'Ready to flip'

  return (
    <div className="flex flex-col items-center gap-1 min-h-[64px] justify-center">
      {/* Status label */}
      <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#5a5a70] dark:text-[#5a5a70]">
        {label}
      </p>

      {/* Animated result value */}
      <AnimatePresence mode="wait">
        {result && !flipping && (
          <motion.p
            key={result}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-extrabold tracking-tight"
            style={{ color: result === 'Heads' ? '#4fc3a1' : '#a78bfa' }}
            aria-live="polite"
            aria-atomic="true"
          >
            {result}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

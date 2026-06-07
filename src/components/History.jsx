import { AnimatePresence, motion } from 'framer-motion'

/**
 * History
 * Props:
 *  history  – string[]  (newest first, max 10)
 *  onClear  – function
 */
export default function History({ history, onClear }) {
  return (
    <section
      aria-label="Toss history"
      className="
        w-full rounded-2xl overflow-hidden
        border border-white/[0.08]
        bg-white/[0.03]
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06]">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-40">
          Last 10 Tosses
        </span>
        {history.length > 0 && (
          <button
            onClick={onClear}
            className="font-mono text-[10px] tracking-[0.06em] opacity-30 hover:opacity-60 transition-opacity cursor-pointer"
            aria-label="Clear all history and statistics"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Pills */}
      <div className="px-5 py-4 flex flex-wrap gap-2 min-h-[64px] items-center">
        {history.length === 0 ? (
          <p className="font-mono text-[11px] opacity-25 w-full text-center py-2">
            No tosses yet — flip to begin
          </p>
        ) : (
          <AnimatePresence initial={false}>
            {history.map((r, i) => (
              <motion.span
                key={`${r}-${i}-${history.length}`}
                initial={i === 0 ? { opacity: 0, scale: 0.55 } : false}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 350, damping: 18 }}
                className="
                  px-3 py-1 rounded-full
                  font-mono text-[11px] font-medium tracking-[0.07em]
                  border
                "
                style={
                  r === 'Heads'
                    ? {
                        background: 'rgba(79,195,161,0.12)',
                        borderColor: 'rgba(79,195,161,0.3)',
                        color: '#4fc3a1',
                      }
                    : {
                        background: 'rgba(167,139,250,0.12)',
                        borderColor: 'rgba(167,139,250,0.3)',
                        color: '#a78bfa',
                      }
                }
              >
                {r}
              </motion.span>
            ))}
          </AnimatePresence>
        )}
      </div>
    </section>
  )
}

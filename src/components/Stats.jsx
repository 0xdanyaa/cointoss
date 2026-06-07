import { motion } from 'framer-motion'

/**
 * Stats
 * Props:
 *  total, heads, tails, headsPct, tailsPct
 */
export default function Stats({ total, heads, tails, headsPct, tailsPct }) {
  const cards = [
    {
      label: 'Total Tosses',
      value: total,
      display: total,
      barPct: Math.min(total, 100),
      barColor: '#f5c842',
    },
    {
      label: 'Heads',
      value: heads,
      display: heads,
      barPct: headsPct ?? 0,
      barColor: '#4fc3a1',
      textColor: '#4fc3a1',
    },
    {
      label: 'Tails',
      value: tails,
      display: tails,
      barPct: tailsPct ?? 0,
      barColor: '#a78bfa',
      textColor: '#a78bfa',
    },
    {
      label: 'Heads %',
      value: headsPct,
      display: headsPct != null ? `${headsPct}%` : '—',
      barPct: headsPct ?? 0,
      barColor: '#4fc3a1',
      textColor: '#4fc3a1',
    },
    {
      label: 'Tails %',
      value: tailsPct,
      display: tailsPct != null ? `${tailsPct}%` : '—',
      barPct: tailsPct ?? 0,
      barColor: '#a78bfa',
      textColor: '#a78bfa',
    },
  ]

  return (
    <section aria-label="Statistics" className="w-full">
      <p className="font-mono text-[10px] tracking-[0.15em] uppercase mb-3 opacity-40">
        Statistics
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="
              rounded-2xl p-4
              border border-white/[0.08]
              bg-white/[0.03]
              backdrop-blur-sm
              flex flex-col gap-1.5
            "
          >
            <span className="font-mono text-[9px] tracking-[0.12em] uppercase opacity-40">
              {c.label}
            </span>
            <span
              className="text-2xl font-bold tracking-tight tabular-nums"
              style={{ color: c.textColor ?? 'inherit' }}
            >
              {c.display}
            </span>

            {/* Progress bar */}
            <div className="h-[3px] rounded-full mt-1 overflow-hidden bg-white/10">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: c.barColor }}
                initial={{ width: 0 }}
                animate={{ width: `${c.barPct}%` }}
                transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

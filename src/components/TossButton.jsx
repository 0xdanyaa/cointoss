import { motion } from 'framer-motion'

/**
 * TossButton
 * Props:
 *  onClick   – function
 *  disabled  – boolean
 */
export default function TossButton({ onClick, disabled }) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { y: -3, boxShadow: '0 10px 40px rgba(245,200,66,0.4)' } : {}}
      whileTap={!disabled ? { scale: 0.96 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="
        relative overflow-hidden
        px-10 py-[14px] rounded-full
        font-syne font-bold text-base tracking-wide
        text-[#1a1000]
        toss-btn-glow
        disabled:opacity-40 disabled:cursor-not-allowed
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c842] focus-visible:ring-offset-2
      "
      style={{ background: '#f5c842' }}
      aria-label="Toss the coin"
    >
      {/* Sheen overlay */}
      <span
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: 'linear-gradient(rgba(255,255,255,0.18), transparent)',
        }}
      />

      <span className="relative z-10 flex items-center gap-2">
        {disabled ? (
          <>
            <FlipIcon />
            Flipping…
          </>
        ) : (
          'Toss Coin'
        )}
      </span>
    </motion.button>
  )
}

function FlipIcon() {
  return (
    <motion.span
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
      className="inline-block text-sm"
    >
      ↻
    </motion.span>
  )
}

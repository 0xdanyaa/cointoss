import { useEffect, useRef, useState } from 'react'

export default function Coin({ flipping, pendingOutcome, result, onClick }) {
  const coinRef = useRef(null)
  const [displaySide, setDisplaySide] = useState('Heads')

  // When animation finishes, swap the coin face content to match result
  useEffect(() => {
    if (!flipping && result) {
      setDisplaySide(result)
    }
  }, [flipping, result])

  // Drive the spin animation via JS style
  useEffect(() => {
    const el = coinRef.current
    if (!el) return

    if (flipping && pendingOutcome) {
      // Always spin 1440° (4 full rotations) — lands face-forward
      // Content swaps AFTER spin, so it always looks correct
      el.style.transition = 'none'
      el.style.transform = 'rotateY(0deg)'
      void el.offsetWidth
      el.style.transition = 'transform 1.8s cubic-bezier(0.4, 0, 0.2, 1)'
      el.style.transform = 'rotateY(1440deg)'
    }

    if (!flipping) {
      el.style.transition = 'none'
      el.style.transform = 'rotateY(0deg)'
    }
  }, [flipping, pendingOutcome])

  const isHeads = displaySide === 'Heads'

  return (
    <div style={{ width: 180, height: 180, position: 'relative' }}>
      <div
        ref={coinRef}
        onClick={onClick}
        role="button"
        aria-label="Toss coin"
        tabIndex={0}
        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onClick()}
        style={{
          width: 180, height: 180, borderRadius: '50%',
          cursor: 'pointer', userSelect: 'none',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 6,
          position: 'relative',
          background: isHeads
            ? 'radial-gradient(circle at 35% 35%, #fde882, #c8950a 50%, #8a6400)'
            : 'radial-gradient(circle at 65% 35%, #f0c85a, #b07808 50%, #7a5400)',
          boxShadow: 'inset -8px -8px 20px rgba(0,0,0,0.3), inset 4px 4px 12px rgba(255,255,255,0.3)',
        }}
      >
        <div style={{ fontSize: '3rem', lineHeight: 1 }}>
          {isHeads ? '♛' : '✦'}
        </div>
        <div style={{
          fontFamily: 'DM Mono, monospace', fontSize: 10,
          fontWeight: 700, letterSpacing: '0.18em', color: 'rgba(0,0,0,0.5)',
        }}>
          {isHeads ? 'HEADS' : 'TAILS'}
        </div>
        <div style={{
          position: 'absolute', inset: 10, borderRadius: '50%',
          border: '2.5px solid rgba(255,255,255,0.22)', pointerEvents: 'none',
        }} />
      </div>
    </div>
  )
}
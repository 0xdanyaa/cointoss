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
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 8px 40px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3)',
  }}
>
  <img
    src={isHeads ? '/heads.png' : '/tails.png'}
    alt={isHeads ? 'Heads' : 'Tails'}
    style={{
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '50%',
      display: 'block',
    }}
  />
</div>
    </div>
  )
}
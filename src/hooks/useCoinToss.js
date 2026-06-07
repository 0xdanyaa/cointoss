import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'coinflip_state_v1'
const THEME_KEY   = 'coinflip_theme_v1'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return null
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (_) {}
}

export function useCoinToss() {
  // ── Theme ────────────────────────────────────────────────
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem(THEME_KEY) || 'dark' } catch { return 'dark' }
  })

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light')
    } else {
      document.body.classList.remove('light')
    }
    try { localStorage.setItem(THEME_KEY, theme) } catch (_) {}
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme(t => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  // ── Toss state ───────────────────────────────────────────
  const saved = loadFromStorage()

  const [total,   setTotal]   = useState(saved?.total   ?? 0)
  const [heads,   setHeads]   = useState(saved?.heads   ?? 0)
  const [tails,   setTails]   = useState(saved?.tails   ?? 0)
  const [history, setHistory] = useState(saved?.history ?? [])
  const [result,  setResult]  = useState(null)    // 'Heads' | 'Tails' | null
  const [flipping, setFlipping] = useState(false)

  // Persist whenever stats change
  useEffect(() => {
    saveToStorage({ total, heads, tails, history })
  }, [total, heads, tails, history])

  // ── Toss action ──────────────────────────────────────────
  const toss = useCallback(() => {
    if (flipping) return

    const outcome = Math.random() < 0.5 ? 'Heads' : 'Tails'
    setFlipping(true)
    setResult(null)

    // After animation completes (~1.85s), commit result
    setTimeout(() => {
      setResult(outcome)
      setTotal(t => t + 1)
      if (outcome === 'Heads') setHeads(h => h + 1)
      else                     setTails(t => t + 1)
      setHistory(h => [outcome, ...h].slice(0, 10))
      setFlipping(false)
    }, 1850)

    return outcome   // returned so Coin can start animation immediately
  }, [flipping])

  // We need the outcome BEFORE setState settles so the coin animation class
  // can be set right away. Store it in a ref-like pattern via a callback.
  const [pendingOutcome, setPendingOutcome] = useState(null)

  const startToss = useCallback(() => {
    if (flipping) return
    const outcome = Math.random() < 0.5 ? 'Heads' : 'Tails'
    setPendingOutcome(outcome)
    setFlipping(true)
    setResult(null)

    setTimeout(() => {
      setResult(outcome)
      setTotal(t => t + 1)
      if (outcome === 'Heads') setHeads(h => h + 1)
      else                     setTails(t => t + 1)
      setHistory(h => [outcome, ...h].slice(0, 10))
      setFlipping(false)
      setPendingOutcome(null)
    }, 1850)
  }, [flipping])

  // ── Clear ────────────────────────────────────────────────
  const clearAll = useCallback(() => {
    setTotal(0); setHeads(0); setTails(0)
    setHistory([]); setResult(null)
    saveToStorage({ total: 0, heads: 0, tails: 0, history: [] })
  }, [])

  // ── Derived stats ────────────────────────────────────────
  const headsPct = total > 0 ? Math.round((heads / total) * 100) : null
  const tailsPct = total > 0 ? Math.round((tails / total) * 100) : null

  return {
    // state
    theme, flipping, result, pendingOutcome,
    total, heads, tails, history,
    headsPct, tailsPct,
    // actions
    startToss, clearAll, toggleTheme,
  }
}

import Coin        from './components/Coin.jsx'
import TossButton  from './components/TossButton.jsx'
import Result      from './components/Result.jsx'
import Stats       from './components/Stats.jsx'
import History     from './components/History.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { useCoinToss } from './hooks/useCoinToss.js'

export default function App() {
  const {
    theme, flipping, result, pendingOutcome,
    total, heads, tails, headsPct, tailsPct,
    history,
    startToss, clearAll, toggleTheme,
  } = useCoinToss()

  return (
    <div
      className="min-h-screen flex flex-col items-center px-4 pb-16 pt-8 transition-colors duration-300"
      style={{ maxWidth: 680, margin: '0 auto' }}
    >
      {/* ── Header ─────────────────────────────────────── */}
      <header className="w-full flex items-center justify-between mb-12 pb-5 border-b border-white/[0.08]">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#f5c842]">
            CoinFlip
          </h1>
          <p className="text-[11px] font-mono tracking-wide opacity-40">
            Instantly make decisions with a virtual coin toss.
          </p>
        </div>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      {/* ── Main coin section ───────────────────────────── */}
      <main className="w-full flex flex-col items-center gap-7 mb-12">
        {/* Coin */}
        <div className="relative flex items-center justify-center" style={{ height: 210 }}>
          <Coin
            flipping={flipping}
            pendingOutcome={pendingOutcome}
            result={result}
            onClick={startToss}
          />
        </div>

        {/* Result text */}
        <Result result={result} flipping={flipping} />

        {/* Toss button */}
        <TossButton onClick={startToss} disabled={flipping} />
      </main>

      {/* ── Divider ─────────────────────────────────────── */}
      <div className="w-full h-px bg-white/[0.06] mb-8" />

      {/* ── Stats ───────────────────────────────────────── */}
      <div className="w-full mb-8">
        <Stats
          total={total}
          heads={heads}
          tails={tails}
          headsPct={headsPct}
          tailsPct={tailsPct}
        />
      </div>

      {/* ── Divider ─────────────────────────────────────── */}
      <div className="w-full h-px bg-white/[0.06] mb-8" />

      {/* ── History ─────────────────────────────────────── */}
      <div className="w-full">
        <History history={history} onClear={clearAll} />
      </div>
    </div>
  )
}

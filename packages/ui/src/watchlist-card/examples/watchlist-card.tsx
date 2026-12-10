import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { WatchlistCard } from "@kumi/ui/watchlist-card"

function Stepper({ onMinus, onPlus }: { onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Decrease value" onClick={onMinus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none">
        <Minus size={14} weight="light" aria-hidden />
      </button>
      <button type="button" aria-label="Increase value" onClick={onPlus} className="inline-flex size-8 items-center justify-center rounded-lg border border-border/35 bg-card text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none">
        <Plus size={14} weight="light" aria-hidden />
      </button>
    </div>
  )
}

export function WatchlistCardExample() {
  const [value, setValue] = useState(760)
  return (
    <div className="grid w-full max-w-md gap-4">
      <WatchlistCard
        label="p95 latency"
        value={value}
        unit="ms"
        deltaLabel="+8.1% / 1H"
        threshold={800}
        sparkline={[690, 705, 720, 745, 730, 760]}
      />
      <Stepper
        onMinus={() => setValue((v) => Math.max(0, v - 40))}
        onPlus={() => setValue((v) => Math.min(1200, v + 40))}
      />
      <WatchlistCard label="error rate" value={0.4} unit="%" decimals={2} threshold={2} operator="above" deltaLabel="+0.1 / 1H" />
    </div>
  )
}

export default WatchlistCardExample

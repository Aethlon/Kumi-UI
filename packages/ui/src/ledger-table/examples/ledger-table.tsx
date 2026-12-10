import { useState } from "react"

import { LedgerTable, type LedgerEntry } from "@kumi/ui/ledger-table"
import { cn } from "@kumi/utils"

const QUEUE: LedgerEntry[] = [
  { id: "e2", date: "2026-12-02", description: "Service fee \u00b7 batch 118", account: "Fees", credit: 120 },
  { id: "e3", date: "2026-12-03", description: "Payout to supplier", account: "Payables", debit: 45.5 },
  { id: "e4", date: "2026-12-04", description: "Refund \u00b7 order 8841", account: "Revenue", debit: 19.99 },
]

export function LedgerTableExample() {
  const [entries, setEntries] = useState<LedgerEntry[]>([
    { id: "e1", date: "2026-12-01", description: "Opening transfer", account: "Cash", credit: 1000 },
  ])
  const next = QUEUE[entries.length - 1]
  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div>
        <button
          type="button"
          disabled={!next}
          onClick={() => next && setEntries((current) => [...current, next])}
          className={cn(
            "rounded-lg bg-primary px-3 py-1.5 text-sm font-normal text-primary-foreground transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
          )}
        >
          {next ? "Post next entry" : "All entries posted"}
        </button>
      </div>
      <LedgerTable entries={entries} openingBalance={250} caption="Operating account \u00b7 December" />
    </div>
  )
}

export default LedgerTableExample

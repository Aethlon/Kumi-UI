import { useMemo, useState } from "react"

import { VirtualGrid, type VirtualGridRowData } from "@kumi/ui/virtual-grid"
import { cn } from "@kumi/utils"

const COUNTS = [100, 1000, 5000]

function makeRows(count: number): VirtualGridRowData[] {
  return Array.from({ length: count }, (_, index) => {
    const n = index + 1
    return {
      id: `row-${n}`,
      values: {
        index: `#${String(n).padStart(4, "0")}`,
        name: `Relay ${((n - 1) % 12) + 1} \u00b7 station ${n}`,
        status: n % 7 === 0 ? "Standby" : "Online",
        uptime: `${(97 + ((n * 13) % 300) / 100).toFixed(1)}%`,
      },
    }
  })
}

export function VirtualGridExample() {
  const [count, setCount] = useState(1000)
  const rows = useMemo(() => makeRows(count), [count])
  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Row count">
        {COUNTS.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={count === value}
            onClick={() => setCount(value)}
            className={cn(
              "rounded-md px-2.5 py-1.5 font-dotmatrix text-sm font-normal transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none",
              count === value ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            {value.toLocaleString("en-US")} rows
          </button>
        ))}
      </div>
      <VirtualGrid
        caption="Relay telemetry \u00b7 scroll the grid"
        columns={[
          { key: "index", label: "#" },
          { key: "name", label: "Relay" },
          { key: "status", label: "Status" },
          { key: "uptime", label: "Uptime", align: "right" },
        ]}
        rows={rows}
      />
    </div>
  )
}

export default VirtualGridExample

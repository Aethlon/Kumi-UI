import { useState } from "react"

import { LogTable, type LogEntry, type LogLevel } from "@kumi/ui/log-table"
import { cn } from "@kumi/utils"

const ENTRIES: LogEntry[] = [
  { id: "l1", time: "10:01:04.812", level: "info", source: "relay/m2", message: "Zone profile loaded (8 zones, soak 142s)." },
  { id: "l2", time: "10:01:05.104", level: "debug", source: "relay/m2", message: "Thermocouple sampling at 4 Hz." },
  { id: "l3", time: "10:02:41.557", level: "warn", source: "conveyor", message: "Belt speed drift +2.3% against profile." },
  { id: "l4", time: "10:03:02.090", level: "error", source: "press/9", message: "Die temperature below threshold; cycle held." },
  { id: "l5", time: "10:03:19.664", level: "info", source: "press/9", message: "Die recovered to 181.4 \u00b0C; cycle resumed." },
]

const LEVELS: { id: LogLevel | "all"; label: string }[] = [
  { id: "all", label: "All levels" },
  { id: "warn", label: "Warn + above" },
  { id: "error", label: "Errors only" },
]

export function LogTableExample() {
  const [level, setLevel] = useState<LogLevel | "all">("all")
  const visible =
    level === "all" ? ENTRIES
    : level === "warn" ? ENTRIES.filter((entry) => entry.level === "warn" || entry.level === "error")
    : ENTRIES.filter((entry) => entry.level === "error")
  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by level">
        {LEVELS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={level === item.id}
            onClick={() => setLevel(item.id)}
            className={cn(
              "rounded-md px-2.5 py-1.5 text-sm font-normal transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none",
              level === item.id ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <LogTable entries={visible} caption="Line 4 \u00b7 relay output" emptyMessage="No entries at this level." />
    </div>
  )
}

export default LogTableExample

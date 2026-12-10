import { useState } from "react"

import { AuditTable, type AuditEntry, type AuditResult } from "@kumi/ui/audit-table"
import { cn } from "@kumi/utils"

const ENTRIES: AuditEntry[] = [
  { id: "a1", time: "08:42:11", actor: "jenit@aethlon.dev", action: "Updated workspace settings", target: "Billing", result: "success" },
  { id: "a2", time: "09:03:48", actor: "m.osman", action: "Deleted project archive", target: "atlas-web", result: "denied" },
  { id: "a3", time: "09:17:02", actor: "deploy-bot", action: "Promoted release to production", target: "v2.4.1", result: "success" },
  { id: "a4", time: "09:44:37", actor: "s.rana", action: "Changed API key scope", target: "key_live_51", result: "failure" },
  { id: "a5", time: "10:02:19", actor: "jenit@aethlon.dev", action: "Exported audit log", target: "CSV \u00b7 Q4", result: "success" },
]

const FILTERS: { id: AuditResult | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "success", label: "Success" },
  { id: "failure", label: "Failure" },
  { id: "denied", label: "Denied" },
]

export function AuditTableExample() {
  const [filter, setFilter] = useState<AuditResult | "all">("all")
  const visible = filter === "all" ? ENTRIES : ENTRIES.filter((entry) => entry.result === filter)
  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by result">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
            className={cn(
              "rounded-md px-2.5 py-1.5 text-sm font-normal transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none",
              filter === item.id ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <AuditTable entries={visible} caption="Workspace audit trail" />
    </div>
  )
}

export default AuditTableExample

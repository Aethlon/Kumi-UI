import * as React from "react"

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
  const [filter, setFilter] = React.useState<AuditResult | "all">("all")
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => {
      setFilter((current) => {
        const index = FILTERS.findIndex((item) => item.id === current)
        return FILTERS[(index + 1) % FILTERS.length].id
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const visible = filter === "all" ? ENTRIES : ENTRIES.filter((entry) => entry.result === filter)
  return (
    <div
      className="flex w-full max-w-full flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by result">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
            className={cn(
              "inline-flex min-h-11 items-center rounded-md px-2.5 py-1.5 text-sm font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none",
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

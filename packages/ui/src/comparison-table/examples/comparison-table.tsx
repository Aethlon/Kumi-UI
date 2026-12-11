import * as React from "react"

import { ComparisonTable } from "@kumi/ui/comparison-table"
import type { ComparisonColumn, ComparisonRow } from "@kumi/ui/comparison-table"

const ROWS: ComparisonRow[] = [
  { id: "projects", label: "Projects", group: "Core", values: [5, 50, "Unlimited"] },
  { id: "storage", label: "Storage", group: "Core", values: ["10 GB", "200 GB", "2 TB"] },
  { id: "guests", label: "Guest seats", group: "Core", values: [0, 10, "Unlimited"] },
  { id: "sso", label: "SSO / SAML", group: "Security", values: [false, true, true] },
  { id: "audit", label: "Audit log", group: "Security", values: [false, false, true] },
  { id: "scim", label: "SCIM provisioning", group: "Security", values: [false, false, true] },
  { id: "support", label: "Priority support", group: "Support", values: [false, true, true] },
  { id: "sla", label: "99.9% uptime SLA", group: "Support", values: [null, false, true] },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

function ComparisonTableExample() {
  const [yearly, setYearly] = React.useState(false)
  const [onlyPro, setOnlyPro] = React.useState(false)
  const loop = useLivingLoop(() => setYearly((current) => !current))

  const columns: ComparisonColumn[] = [
    { id: "starter", label: "Starter", sublabel: yearly ? "$24/mo billed yearly" : "$29/mo" },
    { id: "pro", label: "Pro", sublabel: yearly ? "$79/mo billed yearly" : "$99/mo", highlight: true },
    { id: "enterprise", label: "Enterprise", sublabel: yearly ? "Custom, yearly" : "Custom" },
  ]

  const rows = onlyPro
    ? ROWS.filter((row) => row.values[1] !== false && row.values[1] !== null)
    : ROWS

  return (
    <div {...loop.loopProps} className="grid w-full max-w-2xl gap-4">
      <ComparisonTable
        label="Plan comparison"
        columns={columns}
        rows={rows}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          aria-pressed={yearly}
          onClick={() => {
            loop.handOver()
            setYearly((y) => !y)
          }}
          className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-muted/50 px-3 text-xs font-normal text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
        >
          {yearly ? "Yearly billing" : "Monthly billing"}
        </button>
        <button
          type="button"
          aria-pressed={onlyPro}
          onClick={() => {
            loop.handOver()
            setOnlyPro((s) => !s)
          }}
          className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-muted/50 px-3 text-xs font-normal text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
        >
          {onlyPro ? "Showing Pro features only" : "Show Pro features only"}
        </button>
        <span
          key={rows.length}
          className="s02-pop-in ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
        >
          {rows.length} features shown
        </span>
      </div>
    </div>
  )
}

export { ComparisonTableExample }
export default ComparisonTableExample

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

function ComparisonTableExample() {
  const [yearly, setYearly] = React.useState(false)
  const [onlyPro, setOnlyPro] = React.useState(false)

  const columns: ComparisonColumn[] = [
    { id: "starter", label: "Starter", sublabel: yearly ? "$24/mo billed yearly" : "$29/mo" },
    { id: "pro", label: "Pro", sublabel: yearly ? "$79/mo billed yearly" : "$99/mo", highlight: true },
    { id: "enterprise", label: "Enterprise", sublabel: yearly ? "Custom, yearly" : "Custom" },
  ]

  const rows = onlyPro
    ? ROWS.filter((row) => row.values[1] !== false && row.values[1] !== null)
    : ROWS

  return (
    <div className="grid w-full max-w-2xl gap-4">
      <ComparisonTable
        label="Plan comparison"
        columns={columns}
        rows={rows}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          aria-pressed={yearly}
          onClick={() => setYearly((y) => !y)}
          className="rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {yearly ? "Yearly billing" : "Monthly billing"}
        </button>
        <button
          type="button"
          aria-pressed={onlyPro}
          onClick={() => setOnlyPro((s) => !s)}
          className="rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {onlyPro ? "Showing Pro features only" : "Show Pro features only"}
        </button>
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {rows.length} features shown
        </span>
      </div>
    </div>
  )
}

export { ComparisonTableExample }
export default ComparisonTableExample

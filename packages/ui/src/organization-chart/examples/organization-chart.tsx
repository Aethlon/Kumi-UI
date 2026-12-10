import * as React from "react"

import { OrganizationChart, type OrgChartNode } from "@kumi/ui/organization-chart"

const productOrg: OrgChartNode = {
  id: "head-product",
  name: "Maya Chen",
  role: "Head of Product",
  tone: "brand",
  children: [
    {
      id: "design",
      name: "Jonas Berg",
      role: "Design Lead",
      meta: "4 designers",
      tone: "violet",
      children: [
        { id: "illustration", name: "Priya Nair", role: "Illustrator", tone: "rose" },
        { id: "motion", name: "Tom Alvarez", role: "Motion Designer", tone: "cyan" },
      ],
    },
    {
      id: "research",
      name: "Elena Ruiz",
      role: "Research Lead",
      meta: "2 researchers",
      tone: "sky",
    },
    {
      id: "pm",
      name: "David Kim",
      role: "Product Manager",
      meta: "3 squads",
      tone: "emerald",
    },
  ],
}

const platformOrg: OrgChartNode = {
  id: "head-platform",
  name: "Sofia Marino",
  role: "Head of Platform",
  tone: "brand",
  children: [
    { id: "infra", name: "Omar Haddad", role: "Infra Lead", meta: "on-call", tone: "orange" },
    { id: "api", name: "Katya Petrova", role: "API Lead", tone: "sky" },
  ],
}

const datasets = [
  { id: "product", label: "Product org", root: productOrg },
  { id: "platform", label: "Platform org", root: platformOrg },
]

export default function OrganizationChartDemo() {
  const [datasetId, setDatasetId] = React.useState("product")
  const dataset = datasets.find((entry) => entry.id === datasetId) ?? datasets[0]

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Organization">
        {datasets.map((entry) => (
          <button
            key={entry.id}
            type="button"
            aria-pressed={entry.id === datasetId}
            onClick={() => setDatasetId(entry.id)}
            className={
              entry.id === datasetId
                ? "rounded-md border border-brand bg-accent px-3 py-1 text-xs font-normal text-foreground transition-[background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                : "rounded-md border border-border/35 bg-card px-3 py-1 text-xs font-normal text-muted-foreground transition-[background-color,border-color,color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:border-border hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
            }
          >
            {entry.label}
          </button>
        ))}
      </div>
      <OrganizationChart key={dataset.id} root={dataset.root} />
    </div>
  )
}

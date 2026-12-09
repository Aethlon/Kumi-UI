import * as React from "react"

import {
  GeneratedTableCard,
  type GeneratedTableDataset,
} from "@kumi/ui/generated-table-card"

const DATASETS: GeneratedTableDataset[] = [
  {
    id: "relay-usage",
    title: "Q3 relay usage",
    sourceNote: "Generated from the billing export · 5 relays · verify totals",
    columns: [
      { key: "relay", label: "Relay" },
      { key: "region", label: "Region" },
      { key: "runs", label: "Runs", align: "right" },
      { key: "uptime", label: "Uptime" },
      { key: "cost", label: "Cost", align: "right" },
    ],
    rows: [
      { relay: "relay-07", region: "eu-west-1", runs: 128, uptime: "99.95%", cost: "$12.40" },
      { relay: "relay-12", region: "eu-west-1", runs: 94, uptime: "99.91%", cost: "$9.10" },
      { relay: "relay-03", region: "us-east-1", runs: 61, uptime: "99.87%", cost: "$5.85" },
      { relay: "relay-21", region: "ap-south-1", runs: 47, uptime: "99.92%", cost: "$4.60" },
      { relay: "relay-18", region: "us-west-2", runs: 33, uptime: "99.88%", cost: "$3.15" },
    ],
  },
  {
    id: "ticket-topics",
    title: "Support tickets by topic",
    sourceNote: "Generated from the help desk · last 30 days · sample of 412",
    columns: [
      { key: "topic", label: "Topic" },
      { key: "tickets", label: "Tickets", align: "right" },
      { key: "medianReply", label: "Median reply" },
      { key: "resolved", label: "Resolved", align: "right" },
    ],
    rows: [
      { topic: "Billing", tickets: 142, medianReply: "26m", resolved: 138 },
      { topic: "Access", tickets: 97, medianReply: "41m", resolved: 90 },
      { topic: "Exports", tickets: 63, medianReply: "1h 12m", resolved: 55 },
      { topic: "Integrations", tickets: 58, medianReply: "2h 04m", resolved: 49 },
    ],
  },
  {
    id: "deploy-frequency",
    title: "Deploy frequency",
    sourceNote: "Generated from CI events · trailing 4 weeks · all services",
    columns: [
      { key: "service", label: "Service" },
      { key: "deploys", label: "Deploys", align: "right" },
      { key: "rollbacks", label: "Rollbacks", align: "right" },
      { key: "changeFail", label: "Change-fail rate" },
    ],
    rows: [
      { service: "api-gateway", deploys: 86, rollbacks: 2, changeFail: "2.3%" },
      { service: "worker-queue", deploys: 64, rollbacks: 1, changeFail: "1.6%" },
      { service: "search-index", deploys: 41, rollbacks: 3, changeFail: "7.3%" },
    ],
  },
]

export function GeneratedTableCardExample() {
  const [status, setStatus] = React.useState(
    "Ready — Regenerate cycles 3 datasets, Copy TSV writes the visible table.",
  )

  return (
    <div className="flex w-full min-w-0 max-w-2xl flex-col gap-3">
      <GeneratedTableCard
        datasets={DATASETS}
        onDatasetChange={(dataset) =>
          setStatus(`Regenerated · ${dataset.title ?? dataset.id}`)
        }
        onCopyTsv={(tsv) =>
          setStatus(
            `Copied TSV · ${tsv.split("\n").length} lines · first line: ${tsv.split("\n")[0] ?? ""}`,
          )
        }
      />
      <GeneratedTableCard
        title="Empty result"
        sourceNote="Generated from the same source · no rows matched the filter"
        columns={[
          { key: "name", label: "Name" },
          { key: "count", label: "Count", align: "right" },
        ]}
        rows={[]}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs font-normal break-all text-muted-foreground"
      >
        {status}
      </p>
    </div>
  )
}

export default GeneratedTableCardExample

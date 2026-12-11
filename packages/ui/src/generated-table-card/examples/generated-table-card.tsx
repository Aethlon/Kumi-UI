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

export function GeneratedTableCardExample() {
  const [datasetIndex, setDatasetIndex] = React.useState(0)
  const [status, setStatus] = React.useState(
    "Ready — Regenerate cycles 3 datasets, Copy TSV writes the visible table.",
  )

  const loop = useLivingLoop(() => {
    const nextIndex = (datasetIndex + 1) % DATASETS.length
    setDatasetIndex(nextIndex)
    setStatus(`Regenerated · ${DATASETS[nextIndex].title ?? DATASETS[nextIndex].id}`)
  })

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-2xl flex-col gap-3">
      <GeneratedTableCard
        datasets={DATASETS}
        datasetIndex={datasetIndex}
        onDatasetChange={(dataset, index) => {
          loop.handOver()
          setDatasetIndex(index)
          setStatus(`Regenerated · ${dataset.title ?? dataset.id}`)
        }}
        onCopyTsv={(tsv) => {
          loop.handOver()
          setStatus(
            `Copied TSV · ${tsv.split("\n").length} lines · first line: ${tsv.split("\n")[0] ?? ""}`,
          )
        }}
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

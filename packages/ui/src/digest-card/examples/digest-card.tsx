import * as React from "react"

import { Button } from "@kumi/ui/button"
import { DigestCard, type DigestItem } from "@kumi/ui/digest-card"

const ITEMS: DigestItem[] = [
  {
    id: "launch",
    title: "Launch checklist is ready for review",
    category: "Release",
    meta: "Product · 08:12",
  },
  {
    id: "metrics",
    title: "Weekly metrics: activation up 3 points",
    category: "Metrics",
    meta: "Data · 07:40",
  },
  {
    id: "incident",
    title: "Incident retro published",
    category: "Ops",
    meta: "Infra · 07:05",
  },
  {
    id: "old",
    title: "Office move announcement",
    category: "People",
    meta: "Mon · 09:00",
    unread: false,
  },
]

export default function DigestCardExample() {
  const [opened, setOpened] = React.useState<string[]>([])
  const [runId, setRunId] = React.useState(0)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <DigestCard
        key={runId}
        title="Morning digest"
        periodLabel="Today"
        subtitle="Everything that landed since yesterday's digest."
        items={ITEMS}
        onItemSelect={(item) =>
          setOpened((prev) =>
            prev.includes(item.id) ? prev : [...prev, item.id],
          )
        }
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={opened.length === 0 && runId === 0}
          onClick={() => {
            setOpened([])
            setRunId((value) => value + 1)
          }}
          className="min-h-10 sm:min-h-7"
        >
          Reset digest
        </Button>
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          Opened: {opened.length} · {opened.join(", ") || "none"}
        </p>
      </div>
    </div>
  )
}

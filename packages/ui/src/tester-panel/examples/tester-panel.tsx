import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TesterPanel, type TesterCase } from "@kumi/ui/tester-panel"

const INITIAL: TesterCase[] = [
  { id: "t1", name: "rounds half-up at line total", suite: "pricing/round.test.ts", duration: "0.8s", status: "passed" },
  { id: "t2", name: "keeps multi-line totals stable", suite: "pricing/totals.test.ts", duration: "2.4s", status: "failed" },
  { id: "t3", name: "formats cents without drift", suite: "pricing/format.test.ts", duration: "1.1s", status: "running" },
  { id: "t4", name: "skips legacy invoice fixtures", suite: "billing/invoice.test.ts", status: "skipped" },
  { id: "t5", name: "rejects negative quantities", suite: "pricing/round.test.ts", status: "pending" },
]

const SEQUENCE: TesterCase["status"][] = ["pending", "running", "passed", "failed", "skipped"]

function nextStatus(status: TesterCase["status"]): TesterCase["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
}

export function TesterPanelExample() {
  const [cases, setCases] = React.useState(INITIAL)

  const advance = (id: string) =>
    setCases((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: nextStatus(c.status) } : c)),
    )

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <TesterPanel
        title="Test results"
        subtitle="Advance a case to cycle pending, running, passed, failed, skipped"
        cases={cases}
        onAdvanceCase={advance}
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setCases(INITIAL)}>
          Reset results
        </Button>
      </div>
    </div>
  )
}

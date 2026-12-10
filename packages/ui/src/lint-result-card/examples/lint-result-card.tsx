import * as React from "react"

import { LintResultCard, type LintResultCardFinding } from "@kumi/ui/lint-result-card"

const FINDINGS: LintResultCardFinding[] = [
  {
    id: "f1",
    rule: "no-unused-vars",
    message: "'theme' is defined but never used",
    severity: "error",
    file: "packages/ui/src/patch-view/patch-view.tsx",
    line: 12,
    column: 9,
  },
  {
    id: "f2",
    rule: "prefer-const",
    message: "Prefer const over let for 'lines'",
    severity: "warning",
    file: "packages/ui/src/diff-viewer-pro/diff-viewer-pro.tsx",
    line: 31,
    column: 3,
  },
  {
    id: "f3",
    rule: "import-order",
    message: "Imports should be grouped by source",
    severity: "info",
    file: "packages/ui/src/pr-card/pr-card.tsx",
    line: 1,
    column: 1,
  },
]

export default function LintResultCardDemo() {
  const [note, setNote] = React.useState("Select a finding")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <LintResultCard
        findings={FINDINGS}
        onFindingSelect={(finding) =>
          setNote(`${finding.severity} · ${finding.rule} · ${finding.file}:${finding.line}`)
        }
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {note}
      </p>
    </div>
  )
}

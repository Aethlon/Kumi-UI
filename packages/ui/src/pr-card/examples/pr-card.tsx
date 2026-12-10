import * as React from "react"

import { PrCard } from "@kumi/ui/pr-card"
import { Button } from "@kumi/ui/button"

const PRS = [
  {
    number: 248,
    title: "feat(diff): gutter-numbered diff viewer pro",
    status: "open" as const,
    author: "jenit",
    branch: "feat/diff-viewer-pro",
    checks: { passed: 11, total: 14, failed: 1 },
    additions: 612,
    deletions: 84,
    filesChanged: 9,
  },
  {
    number: 247,
    title: "fix(theme): matte surfaces in light mode",
    status: "merged" as const,
    author: "mina",
    branch: "fix/light-matte",
    checks: { passed: 14, total: 14 },
    additions: 31,
    deletions: 19,
    filesChanged: 3,
  },
]

export default function PrCardDemo() {
  const [checks, setChecks] = React.useState(PRS[0].checks)
  const [opened, setOpened] = React.useState("Select a pull request")

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <PrCard {...PRS[0]} checks={checks} onOpen={(n) => setOpened(`Opened #${n}`)} />
      <PrCard {...PRS[1]} onOpen={(n) => setOpened(`Opened #${n}`)} />
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setChecks({ passed: 14, total: 14, failed: 0 })}
        >
          Mark checks passing
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {opened}
        </p>
      </div>
    </div>
  )
}

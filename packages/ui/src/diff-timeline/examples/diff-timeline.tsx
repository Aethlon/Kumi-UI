import * as React from "react"

import { DiffTimeline } from "@kumi/ui/diff-timeline"
import type { DiffTimelineFile } from "@kumi/ui/diff-timeline"

const STEPS: DiffTimelineFile[][] = [
  [
    {
      path: "src/components/ui/inline-diff.tsx",
      added: 128,
      removed: 34,
      edits: [
        { label: "Add InlineDiff prose renderer", added: 96, removed: 0 },
        { label: "Rework segment state", added: 32, removed: 34 },
      ],
    },
    {
      path: "src/docs/catalog.ts",
      added: 12,
      removed: 3,
      edits: [{ label: "Register Developer entries", added: 12, removed: 3 }],
    },
    {
      path: "src/lib/index.ts",
      added: 3,
      removed: 1,
      edits: [{ label: "Export new components", added: 3, removed: 1 }],
    },
    { path: "src/components/ui/diff-viewer.tsx", added: 0, removed: 8, edits: [] },
  ],
  [
    {
      path: "src/components/ui/inline-diff.tsx",
      added: 160,
      removed: 12,
      edits: [
        { label: "Add InlineDiff prose renderer", added: 128, removed: 0 },
        { label: "Rework segment state", added: 32, removed: 12 },
      ],
    },
    {
      path: "src/docs/catalog.ts",
      added: 12,
      removed: 3,
      edits: [{ label: "Register Developer entries", added: 12, removed: 3 }],
    },
    {
      path: "src/lib/index.ts",
      added: 3,
      removed: 1,
      edits: [{ label: "Export new components", added: 3, removed: 1 }],
    },
    {
      path: "src/components/ui/diff-timeline.tsx",
      added: 24,
      removed: 6,
      edits: [{ label: "Tween bar widths on data change", added: 24, removed: 6 }],
    },
  ],
]

export default function DiffTimelineDemo() {
  const [step, setStep] = React.useState(0)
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
    const id = window.setInterval(() => setStep((value) => (value + 1) % STEPS.length), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="w-full max-w-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <DiffTimeline files={STEPS[step]} />
    </div>
  )
}

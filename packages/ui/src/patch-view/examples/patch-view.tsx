import * as React from "react"

import { PatchView } from "@kumi/ui/patch-view"

const PATCHES = [
  [
    "diff --git a/src/theme.ts b/src/theme.ts",
    "--- a/src/theme.ts",
    "+++ b/src/theme.ts",
    "@@ -1,3 +1,3 @@",
    ' import { theme } from "@kumi/tokens"',
    '-export const font = "instrument-sans"',
    '+export const font = "inter"',
    " export const radius = 8",
  ].join("\n"),
  [
    "diff --git a/src/theme.ts b/src/theme.ts",
    "--- a/src/theme.ts",
    "+++ b/src/theme.ts",
    "@@ -2,3 +2,4 @@",
    ' export const font = "inter"',
    "-export const radius = 8",
    "+export const radius = 8",
    "+export const density = \"comfortable\"",
  ].join("\n"),
]

const LOOP_MS = 2800

/* Living demo loop: swaps the patch every 2.8s, replaying the diff entrance.
   Hover/focus pauses it, copying hands over for good, reduced motion never
   starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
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
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function PatchViewDemo() {
  const [variant, setVariant] = React.useState(0)
  const [note, setNote] = React.useState("Patch ready to copy")
  const { handOver, pauseProps } = useLivingLoop(() => {
    setVariant((value) => (value + 1) % PATCHES.length)
    setNote("Patch ready to copy")
  })

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3" {...pauseProps}>
      <PatchView
        key={variant}
        patch={PATCHES[variant] ?? PATCHES[0]!}
        filename="theme.patch"
        onCopy={(patch) => {
          handOver()
          setNote(`Copied ${patch.split("\n").length} patch lines`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {note}
      </p>
    </div>
  )
}

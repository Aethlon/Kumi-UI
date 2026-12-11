import * as React from "react"

import { DiffViewer } from "@kumi/ui/diff-viewer"

const DIFFS = [
  [
    "@@ -1,3 +1,3 @@",
    " export function theme() {",
    '-  return "instrument-sans"',
    '+  return "inter"',
    " }",
  ].join("\n"),
  [
    "@@ -4,3 +4,4 @@",
    " export const tokens = {",
    "-  radius: 4,",
    "+  radius: 8,",
    "+  shadow: \"surface\",",
    " }",
  ].join("\n"),
]

export default function DiffViewerDemo() {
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
    const id = window.setInterval(() => setStep((value) => (value + 1) % DIFFS.length), 2600)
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
      <DiffViewer filename="src/fonts.ts" code={DIFFS[step]} />
    </div>
  )
}

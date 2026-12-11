import * as React from "react"

import { UnifiedDiff } from "@kumi/ui/unified-diff"
import { Button } from "@kumi/ui/button"

const FILES = {
  "src/theme.ts": [
    "@@ -1,3 +1,4 @@",
    ' import { theme } from "@kumi/tokens"',
    '-export const font = "instrument-sans"',
    '+export const font = "inter"',
    '+export const telemetry = "openmono"',
    " export const radius = 8",
  ].join("\n"),
  "src/motion.ts": [
    "@@ -10,3 +10,4 @@",
    " export const easeSnappy = {",
    "-  duration: 0.12,",
    "+  duration: 0.25,",
    "   ease: [0.25, 1, 0.5, 1],",
    "+  note: 'eased tween only',",
    " }",
  ].join("\n"),
} as const

type FileName = keyof typeof FILES
const FILE_NAMES = Object.keys(FILES) as FileName[]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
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
    if (paused || handedOver || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduced, intervalMs])

  const handOver = () => setHandedOver(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": handedOver ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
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

export default function UnifiedDiffDemo() {
  const [file, setFile] = React.useState<FileName>("src/theme.ts")
  const [wrap, setWrap] = React.useState(false)
  const loop = useLivingLoop(() =>
    setFile((current) => FILE_NAMES[(FILE_NAMES.indexOf(current) + 1) % FILE_NAMES.length] ?? current),
  )

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col gap-3">
      <UnifiedDiff filename={file} code={FILES[file]} wrap={wrap} />
      <div className="flex flex-wrap items-center gap-2">
        {FILE_NAMES.map((name) => (
          <Button
            key={name}
            size="sm"
            variant={name === file ? "default" : "secondary"}
            aria-pressed={name === file}
            onClick={() => {
              loop.handOver()
              setFile(name)
            }}
            className="min-h-11 font-dotmatrix text-xs transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] sm:min-h-9"
          >
            {name}
          </Button>
        ))}
        <Button
          size="sm"
          variant="ghost"
          aria-pressed={wrap}
          className="min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] sm:min-h-9"
          onClick={() => {
            loop.handOver()
            setWrap((v) => !v)
          }}
        >
          Wrap lines
        </Button>
      </div>
    </div>
  )
}

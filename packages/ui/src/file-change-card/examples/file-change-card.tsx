import * as React from "react"

import { FileChangeCard } from "@kumi/ui/file-change-card"

const FILES = [
  { path: "packages/ui/src/theme.ts", status: "modified" as const, additions: 12, deletions: 3, language: "TypeScript" },
  { path: "apps/docs/src/pages/AgentGallery.tsx", status: "added" as const, additions: 48, deletions: 0, language: "TSX" },
  { path: "docs/old-guide.mdx", status: "deleted" as const, additions: 0, deletions: 96, language: "MDX" },
]

const LOOP_MS = 2600

/* Calm autoplay: cycles state every ~2.6s, pauses on hover/focus, hands over
   permanently on interaction, and never runs under reduced motion. */
function useLivingLoop(tick: () => void) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  React.useEffect(() => {
    tickRef.current = tick
  })
  React.useEffect(() => {
    if (paused || handedOver) return
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    if (media?.matches) return
    const timer = window.setInterval(() => tickRef.current(), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [paused, handedOver])
  return {
    handOver: () => setHandedOver(true),
    loopProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function FileChangeCardDemo() {
  const [selected, setSelected] = React.useState(FILES[0]?.path ?? "")
  const { handOver, loopProps } = useLivingLoop(() => {
    setSelected((current) => {
      const index = FILES.findIndex((file) => file.path === current)
      return FILES[(index + 1) % FILES.length]?.path ?? current
    })
  })

  return (
    <div
      className="flex w-full max-w-md flex-col gap-2"
      {...loopProps}
      onClickCapture={handOver}
    >
      {FILES.map((file) => (
        <FileChangeCard
          key={file.path}
          {...file}
          selected={selected === file.path}
          onSelect={setSelected}
        />
      ))}
      <p aria-live="polite" className="mt-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Selected · {selected}
      </p>
    </div>
  )
}

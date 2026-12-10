import * as React from "react"

import { EvidencePanel } from "@kumi/ui/evidence-panel"
import type { EvidencePanelItem } from "@kumi/ui/evidence-panel"

const ITEMS: EvidencePanelItem[] = [
  {
    id: "e1",
    title: "Token docs state semantic-only consumption explicitly.",
    detail: "The architecture guide repeats the rule in the component contract and the AGENTS file.",
    confidence: 94,
    stance: "supports",
    source: "docs · token-architecture",
  },
  {
    id: "e2",
    title: "A legacy card still references a raw primitive class.",
    detail: "One archived example predates the token migration and would fail the boundaries check today.",
    confidence: 67,
    stance: "contradicts",
    source: "archive · changelog",
  },
  {
    id: "e3",
    title: "Run #2048 consolidated settings panels into one shell.",
    detail: "Context for why the preferences memory is phrased the way it is.",
    confidence: 58,
    stance: "context",
    source: "run #2048",
  },
]

const SELECT_ORDER = ITEMS.map((item) => item.id)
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

export default function EvidencePanelDemo() {
  const [last, setLast] = React.useState("none")
  const [selected, setSelected] = React.useState<string | null>(null)
  const { handOver, loopProps } = useLivingLoop(() => {
    setSelected((current) => {
      const index = current ? SELECT_ORDER.indexOf(current) : -1
      return SELECT_ORDER[(index + 1) % SELECT_ORDER.length] ?? null
    })
  })

  return (
    <div
      className="grid w-full max-w-lg gap-3"
      {...loopProps}
      onClickCapture={handOver}
    >
      <EvidencePanel
        items={ITEMS}
        selectedId={selected ?? undefined}
        onSelect={(item) => {
          setLast(item.id)
          setSelected((current) => (current === item.id ? null : item.id))
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST SELECTED / {last.toUpperCase()}
      </p>
    </div>
  )
}

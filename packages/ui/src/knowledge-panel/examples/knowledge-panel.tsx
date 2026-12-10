import * as React from "react"

import { KnowledgePanel } from "@kumi/ui/knowledge-panel"
import type {
  KnowledgePanelFact,
  KnowledgePanelSource,
} from "@kumi/ui/knowledge-panel"

/* Living example: autoplay the primary state change, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (engaged || paused || typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, intervalMs])

  return {
    engaged,
    engage: () => setEngaged(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  }
}

const SOURCES: KnowledgePanelSource[] = [
  {
    id: "s1",
    title: "Kumi token architecture",
    url: "https://kumi.aethlon.xyz/docs",
    snippet: "Tokens flow primitives, then semantic, then themes — one direction only.",
    accessed: "08:41",
  },
  {
    id: "s2",
    title: "Base UI interaction notes",
    url: "https://base-ui.com",
    snippet: "Menu items highlight with data-highlighted during keyboard traversal.",
    accessed: "08:43",
  },
]

const FACTS: KnowledgePanelFact[] = [
  {
    id: "f1",
    text: "Components consume semantic tokens only — never raw primitives.",
    sourceId: "s1",
    confidence: 94,
  },
  {
    id: "f2",
    text: "Select and menu items style data-highlighted, not data-active.",
    sourceId: "s2",
    confidence: 71,
  },
  {
    id: "f3",
    text: "Motion is eased tweens only; spring physics is forbidden.",
    confidence: 58,
  },
]

export default function KnowledgePanelDemo() {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const programmatic = React.useRef(false)
  const [last, setLast] = React.useState("none")
  const loop = useLivingLoop(() => {
    const tabs = hostRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
    if (!tabs || tabs.length < 2) return
    const next = [...tabs].find((tab) => tab.getAttribute("aria-selected") === "false")
    programmatic.current = true
    next?.click()
    programmatic.current = false
  })

  return (
    <div
      ref={hostRef}
      className="grid w-full max-w-md gap-3"
      {...loop.pauseProps}
      onClick={() => {
        if (!programmatic.current) loop.engage()
      }}
      onKeyDown={loop.engage}
    >
      <KnowledgePanel
        sources={SOURCES}
        facts={FACTS}
        onFactSelect={(fact) => setLast(fact.id)}
        onSourceSelect={(source) => setLast(source.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST SELECTED / {last.toUpperCase()}
      </p>
      <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {loop.engaged ? "You have the controls" : "Autoplay: switching tabs"}
      </p>
    </div>
  )
}

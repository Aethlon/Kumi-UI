import * as React from "react"

import { MemoryPanelPro } from "@kumi/ui/memory-panel-pro"
import type { MemoryPanelProItem } from "@kumi/ui/memory-panel-pro"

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

const ITEMS: MemoryPanelProItem[] = [
  {
    id: "m1",
    text: "Operator prefers matte obsidian surfaces and teal for live state only.",
    type: "semantic",
    source: "settings · preferences",
    updated: "2D AGO",
    importance: 92,
    tags: ["preferences", "ui"],
  },
  {
    id: "m2",
    text: "Last run consolidated the settings panels into one shell.",
    type: "episodic",
    source: "run #2048",
    updated: "1H AGO",
    importance: 64,
    tags: ["runs"],
  },
  {
    id: "m3",
    text: "Always run typecheck before reporting a component as done.",
    type: "procedural",
    source: "operator rule",
    updated: "3D AGO",
    importance: 81,
    tags: ["workflow"],
  },
  {
    id: "m4",
    text: "Deployment checks open on the release branch, not main.",
    type: "procedural",
    source: "run #2041",
    updated: "5D AGO",
    importance: 57,
    tags: ["workflow", "release"],
  },
]

export default function MemoryPanelProDemo() {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const programmatic = React.useRef(false)
  const [last, setLast] = React.useState("none")
  const loop = useLivingLoop(() => {
    const host = hostRef.current
    if (!host) return
    programmatic.current = true
    const undo = host.querySelector<HTMLButtonElement>('button[aria-label^="Undo forgetting"]')
    if (undo) {
      undo.click()
    } else {
      host.querySelector<HTMLButtonElement>('button[aria-label="Forget memory"]')?.click()
    }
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
      <MemoryPanelPro
        items={ITEMS}
        onSelect={(item) => setLast(`selected ${item.id}`)}
        onForget={(item) => setLast(`forgot ${item.id}`)}
        onUndo={(item) => setLast(`restored ${item.id}`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}

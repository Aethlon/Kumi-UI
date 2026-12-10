import * as React from "react"

import { ContextBreakdown } from "@kumi/ui/context-breakdown"
import type { ContextBreakdownSegment } from "@kumi/ui/context-breakdown"

const CHAT: ContextBreakdownSegment[] = [
  {
    id: "system",
    label: "System prompt",
    tokens: 1840,
    tone: "brand",
    detail: "Instructions, tool schemas and safety policy pinned for the run.",
  },
  {
    id: "history",
    label: "Conversation history",
    tokens: 5920,
    tone: "sky",
    detail: "Last 14 turns, compacted once at turn 9 to free headroom.",
  },
  {
    id: "retrieval",
    label: "Retrieved chunks",
    tokens: 3110,
    tone: "emerald",
    detail: "Three chunks from the product docs index, reranked above 0.70.",
  },
  {
    id: "memory",
    label: "Memory recall",
    tokens: 960,
    tone: "violet",
    detail: "Four memories matched to this thread, oldest first.",
  },
  {
    id: "tools",
    label: "Tool results",
    tokens: 1420,
    tone: "amber",
    detail: "Search and file-read outputs from the last two steps.",
  },
]

const RESEARCH: ContextBreakdownSegment[] = [
  {
    id: "brief",
    label: "Research brief",
    tokens: 720,
    tone: "brand",
    detail: "The question and constraints the run was scoped with.",
  },
  {
    id: "sources",
    label: "Source excerpts",
    tokens: 8840,
    tone: "cyan",
    detail: "Nine excerpts across six sources, trimmed to cited spans.",
  },
  {
    id: "scratch",
    label: "Working notes",
    tokens: 2670,
    tone: "orange",
    detail: "Intermediate findings the agent wrote before synthesis.",
  },
]

const LOOP_MS = 2600

/* Living demo loop: walks the selected segment every 2.6s. Hover/focus pauses
   it, any select hands over for good, and reduced motion never starts it. */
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

export default function ContextBreakdownDemo() {
  const [dataset, setDataset] = React.useState<"chat" | "research">("chat")
  const segments = dataset === "chat" ? CHAT : RESEARCH
  const [selectedId, setSelectedId] = React.useState(CHAT[0]!.id)
  const [last, setLast] = React.useState("none")
  const { handOver, pauseProps } = useLivingLoop(() => {
    setSelectedId((prev) => {
      const index = segments.findIndex((segment) => segment.id === prev)
      return segments[(index + 1) % segments.length]!.id
    })
  })

  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
      <div className="flex flex-wrap gap-1.5" aria-label="Dataset">
        {(["chat", "research"] as const).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={dataset === name}
            onClick={() => {
              handOver()
              setDataset(name)
              setSelectedId((name === "chat" ? CHAT : RESEARCH)[0]!.id)
            }}
            className={
              dataset === name
                ? "min-h-11 rounded-lg bg-primary px-2.5 py-1 text-xs font-normal text-primary-foreground outline-none transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:min-h-6"
                : "min-h-11 rounded-lg bg-muted px-2.5 py-1 text-xs font-normal text-muted-foreground outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:min-h-6"
            }
          >
            {name === "chat" ? "Chat run" : "Research run"}
          </button>
        ))}
      </div>
      <ContextBreakdown
        key={dataset}
        segments={segments}
        maxTokens={16384}
        selectedId={selectedId}
        onSegmentSelect={(segment) => {
          handOver()
          setSelectedId(segment.id)
          setLast(segment.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED SEGMENT / {last.toUpperCase()}
      </p>
    </div>
  )
}

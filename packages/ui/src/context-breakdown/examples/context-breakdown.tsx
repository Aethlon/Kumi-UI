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

export default function ContextBreakdownDemo() {
  const [dataset, setDataset] = React.useState<"chat" | "research">("chat")
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex flex-wrap gap-1.5" aria-label="Dataset">
        {(["chat", "research"] as const).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={dataset === name}
            onClick={() => setDataset(name)}
            className={
              dataset === name
                ? "rounded-lg bg-primary px-2.5 py-1 text-xs font-normal text-primary-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50"
                : "rounded-lg bg-muted px-2.5 py-1 text-xs font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            }
          >
            {name === "chat" ? "Chat run" : "Research run"}
          </button>
        ))}
      </div>
      <ContextBreakdown
        key={dataset}
        segments={dataset === "chat" ? CHAT : RESEARCH}
        maxTokens={16384}
        onSegmentSelect={(segment) => setLast(segment.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED SEGMENT / {last.toUpperCase()}
      </p>
    </div>
  )
}

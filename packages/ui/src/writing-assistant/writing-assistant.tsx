import * as React from "react"
import { Microphone, PencilSimple } from "@phosphor-icons/react"

import { AgentStatusPill, AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { cn } from "@kumi/utils"

const REWRITE_PRESETS: Record<string, string> = {
  Concise: "We capped retries at 5 attempts with full jitter to stop the eu-west latency spike.",
  Formal:
    "Following root-cause verification, exponential backoff jitter has been capped at five attempts across eu-west gateways.",
  "Bullet list":
    "• Root cause: unbounded retry loop in checkout/retry.ts\n• Fix: capped attempts at 5 with jitter\n• Status: 42/42 checks green",
}

function WritingAssistant({
  initialDraft = "We noticed checkout retries kept spinning without a limit so we added jitter and a 5x cap to stop the spike.",
  suggestions = ["Concise", "Formal", "Bullet list"],
  title = "Writing assistant",
  subtitle,
  className,
}: {
  initialDraft?: string
  suggestions?: string[]
  title?: string
  subtitle?: string
  className?: string
}) {
  const [draft, setDraft] = React.useState(initialDraft)
  const [dictating, setDictating] = React.useState(false)
  const [activeTone, setActiveTone] = React.useState<string | null>(null)

  function applySuggestion(name: string) {
    setActiveTone(name)
    if (REWRITE_PRESETS[name]) setDraft(REWRITE_PRESETS[name])
  }

  return (
    <AgentSurface
      data-slot="writing-assistant"
      aria-label={title}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<PencilSimple size={15} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            {dictating ? <AgentStatusPill status="running" label="Listening" /> : null}
            <Button
              size="xs"
              variant={dictating ? "default" : "ghost"}
              aria-pressed={dictating}
              onClick={() => setDictating((v) => !v)}
              className="gap-1 font-dotmatrix text-[0.65rem]"
            >
              <Microphone size={12} weight="light" aria-hidden />
              {dictating ? "Stop" : "Dictate"}
            </Button>
          </div>
        }
      />

      <Textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={3}
        aria-label="Draft copy"
      />

      <div className="flex flex-wrap items-center gap-1.5">
        {suggestions.map((item) => (
          <Button
            key={item}
            size="xs"
            variant={activeTone === item ? "secondary" : "ghost"}
            onClick={() => applySuggestion(item)}
          >
            {item}
          </Button>
        ))}
        <span className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {draft.length} CHARS
        </span>
      </div>
    </AgentSurface>
  )
}

export { WritingAssistant }

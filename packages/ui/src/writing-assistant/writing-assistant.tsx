import * as React from "react"
import { MicrophoneIcon as Microphone, PencilSimpleIcon as PencilSimple } from "@kumi/icons"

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
  draft: controlledDraft,
  onDraftChange,
  activeSuggestion: controlledTone,
  onActiveSuggestionChange,
}: {
  initialDraft?: string
  suggestions?: string[]
  title?: string
  subtitle?: string
  className?: string
  /** Controlled draft text. Additive; omit for uncontrolled use. */
  draft?: string
  onDraftChange?: (draft: string) => void
  /** Controlled active tone preset name. Additive; omit for uncontrolled use. */
  activeSuggestion?: string | null
  onActiveSuggestionChange?: (suggestion: string | null) => void
}) {
  const [uncontrolledDraft, setUncontrolledDraft] = React.useState(initialDraft)
  const [uncontrolledTone, setUncontrolledTone] = React.useState<string | null>(null)
  const [dictating, setDictating] = React.useState(false)
  const draft = controlledDraft ?? uncontrolledDraft
  const activeTone = controlledTone !== undefined ? controlledTone : uncontrolledTone

  function setDraft(next: string) {
    if (controlledDraft === undefined) setUncontrolledDraft(next)
    onDraftChange?.(next)
  }

  function setActiveTone(next: string | null) {
    if (controlledTone === undefined) setUncontrolledTone(next)
    onActiveSuggestionChange?.(next)
  }

  // Controlled tone drives the preset text, so a parent can advance tones
  // (e.g. a living demo) without clicking the preset buttons.
  React.useEffect(() => {
    if (controlledTone !== undefined && controlledTone && REWRITE_PRESETS[controlledTone]) {
      const preset = REWRITE_PRESETS[controlledTone] as string
      if (draft !== preset) setDraft(preset)
    }
    // setDraft is stable-scoped; draft is intentionally re-checked via guard.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controlledTone, draft])

  function applySuggestion(name: string) {
    setActiveTone(name)
    if (REWRITE_PRESETS[name]) setDraft(REWRITE_PRESETS[name])
  }

  function handleDraftChange(next: string) {
    setDraft(next)
    // Manual edits no longer match any preset.
    if (activeTone !== null) setActiveTone(null)
  }

  const touchTarget =
    "min-h-11 transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-6"

  return (
    <AgentSurface
      data-slot="writing-assistant"
      data-dictating={dictating || undefined}
      data-active-suggestion={activeTone ?? undefined}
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
              aria-label={dictating ? "Stop dictation" : "Start dictation"}
              onClick={() => setDictating((v) => !v)}
              className={cn(touchTarget, "gap-1 font-dotmatrix text-[0.65rem]")}
            >
              <Microphone size={12} weight="light" aria-hidden />
              {dictating ? "Stop" : "Dictate"}
            </Button>
          </div>
        }
      />

      <Textarea
        value={draft}
        onChange={(e) => handleDraftChange(e.target.value)}
        rows={3}
        aria-label="Draft copy"
        className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
      />

      <div className="flex flex-wrap items-center gap-1.5">
        {suggestions.map((item) => (
          <Button
            key={item}
            size="xs"
            variant={activeTone === item ? "secondary" : "ghost"}
            aria-pressed={activeTone === item}
            onClick={() => applySuggestion(item)}
            className={touchTarget}
          >
            {item}
          </Button>
        ))}
        <span className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {draft.length} CHARS
        </span>
      </div>
      <span aria-live="polite" className="sr-only">
        {dictating ? "Listening" : activeTone ? `${activeTone} applied` : ""}
      </span>
    </AgentSurface>
  )
}

export { WritingAssistant }

import { MessageActions } from "../message-actions/message-actions"
import { ReasoningSummary, type ReasoningStep } from "../reasoning-summary/reasoning-summary"
import { SourceCard } from "../source-card/source-card"
import { StreamingText } from "../streaming-text/streaming-text"
import { cn } from "@kumi/utils"

interface AiAnswerSource {
  title: string
  url: string
  snippet?: string
}

function AiAnswer({
  text,
  reasoningSteps,
  reasoningDuration,
  sources,
  streaming = false,
  onRegenerate,
  className,
}: {
  text: string
  reasoningSteps?: ReasoningStep[]
  reasoningDuration?: string
  sources?: AiAnswerSource[]
  streaming?: boolean
  onRegenerate?: () => void
  className?: string
}) {
  return (
    <div
      data-slot="ai-answer"
      data-streaming={streaming || undefined}
      className={cn("grid w-full max-w-2xl gap-3", className)}
    >
      {reasoningSteps && reasoningSteps.length > 0 ? (
        <ReasoningSummary steps={reasoningSteps} totalDuration={reasoningDuration} />
      ) : null}
      <p
        aria-live={streaming ? "polite" : undefined}
        className="text-sm font-normal whitespace-pre-wrap text-foreground"
      >
        {streaming ? <StreamingText text={text} /> : text}
      </p>
      {sources && sources.length > 0 ? (
        <div data-slot="ai-answer-sources" className="s02-list-in grid gap-2">
          <p className="text-micro">Sources</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {sources.map((source, index) => (
              <SourceCard
                key={`${source.url}-${index}`}
                title={source.title}
                url={source.url}
                snippet={source.snippet}
                className="max-w-none"
              />
            ))}
          </div>
        </div>
      ) : null}
      <MessageActions text={text} onRegenerate={onRegenerate} />
    </div>
  )
}

export { AiAnswer }
export type { AiAnswerSource }

import { cn } from "@/lib/utils"

type AgentActivityKind = "step" | "tool" | "handoff" | "question"

interface AgentActivityEvent {
  time: string
  kind: AgentActivityKind
  actor: string
  text: string
}

const KIND_DOT: Record<AgentActivityKind, string> = {
  step: "bg-brand",
  tool: "bg-rx-sky",
  handoff: "bg-rx-amber",
  question: "bg-rx-amber",
}

function AgentActivityLog({
  events,
  title = "Activity log",
  className,
}: {
  events: AgentActivityEvent[]
  title?: string
  className?: string
}) {
  return (
    <div
      data-slot="agent-activity-log"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {events.length} EVENTS
        </p>
      </div>

      {events.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">
          No activity yet.
        </p>
      ) : (
        <ol className="relative grid gap-0.5" aria-label={title}>
          <span
            aria-hidden
            className="absolute top-4 bottom-4 left-[68px] w-px bg-border/60"
          />
          {events.map((event, index) => (
            <li
              key={`${event.time}-${index}`}
              data-kind={event.kind}
              className={cn(
                "relative flex items-start gap-3 rounded-lg px-2 py-2",
                event.kind === "question" && "bg-brand/10",
              )}
            >
              <span className="w-11 shrink-0 pt-0.5 font-dotmatrix text-xs text-muted-foreground">
                {event.time}
              </span>
              <span className="relative z-10 mt-1.5 flex size-2 shrink-0 justify-center">
                <span
                  aria-hidden
                  className={cn("size-2 rounded-full", KIND_DOT[event.kind])}
                />
              </span>
              <p className="min-w-0 flex-1 text-sm font-normal text-foreground">
                <span
                  className={cn(
                    "mr-2 inline-flex -translate-y-px items-center rounded-md px-1.5 py-0.5 align-middle font-dotmatrix text-[0.6rem] tracking-widest uppercase",
                    event.kind === "question"
                      ? "bg-brand/10 text-brand"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {event.actor}
                </span>
                {event.text}
              </p>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

export { AgentActivityLog }
export type { AgentActivityEvent, AgentActivityKind }

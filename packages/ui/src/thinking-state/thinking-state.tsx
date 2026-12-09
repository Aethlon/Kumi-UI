import * as React from "react"
import { CaretDown } from "@phosphor-icons/react"

import { AgentStatusPill } from "../agent-ui"
import { Spinner } from "../spinner/spinner"
import { cn } from "@kumi/utils"

function ThinkingState({
  title = "Thinking",
  elapsedSeconds = 4,
  sources = [],
  steps,
  active = true,
  className,
}: {
  title?: string
  elapsedSeconds?: number
  sources?: string[]
  steps: string[]
  active?: boolean
  className?: string
}) {
  const [open, setOpen] = React.useState(true)
  const [seconds, setSeconds] = React.useState(elapsedSeconds)

  React.useEffect(() => {
    if (!active) return
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(timer)
  }, [active])

  return (
    <section
      data-slot="thinking-state"
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col rounded-2xl bg-card shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-11 items-center justify-between gap-2 rounded-2xl px-4 py-2.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="flex items-center gap-2 text-sm text-foreground">
          {active ? <Spinner className="size-3.5 shrink-0" /> : null}
          <span>{title}</span>
        </span>
        <span className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <AgentStatusPill status={active ? "running" : "done"} label={`${seconds}s`} />
          <CaretDown
            size={13}
            weight="light"
            className={cn("transition-transform duration-200", open && "rotate-180")}
            aria-hidden
          />
        </span>
      </button>

      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
          open ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]",
        )}
        inert={!open}
      >
        <div className="overflow-hidden">
          <div className="grid gap-3 border-t border-border/25 px-4 py-3">
            {sources.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {sources.map((src) => (
                  <span
                    key={src}
                    className="rounded-md bg-muted/50 px-2 py-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground"
                  >
                    {src}
                  </span>
                ))}
              </div>
            ) : null}
            <ol className="grid gap-1.5">
              {steps.map((step, idx) => (
                <li
                  key={`${step}-${idx}`}
                  className="flex items-baseline gap-2.5 text-xs text-muted-foreground"
                >
                  <span className="font-dotmatrix text-[0.65rem] text-foreground/70 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

export { ThinkingState }

import * as React from "react"
import { ChevronDownIcon as CaretDown } from "@kumi/icons"

import { AgentStatusPill } from "../agent-ui"
import { Spinner } from "../spinner/spinner"
import { cn } from "@kumi/utils"

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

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
  const reduceMotion = usePrefersReducedMotion()
  const ticking = active && !reduceMotion
  const panelId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")

  React.useEffect(() => {
    setSeconds(elapsedSeconds)
  }, [elapsedSeconds])

  React.useEffect(() => {
    if (!ticking) return
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(timer)
  }, [ticking])

  return (
    <section
      data-slot="thinking-state"
      data-open={open || undefined}
      data-active={active || undefined}
      data-motion={reduceMotion ? "reduced" : "animated"}
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col rounded-2xl bg-card shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`thinking-state-${panelId}`}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex min-h-11 items-center justify-between gap-2 px-4 py-2.5 text-left outline-none transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/60 focus-visible:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none",
          open ? "rounded-t-2xl" : "rounded-2xl",
        )}
      >
        <span className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          {active ? <Spinner className="size-3.5 shrink-0" /> : null}
          <span className="truncate">{title}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span className="sr-only">{active ? "Running" : "Done"}</span>
          <AgentStatusPill status={active ? "running" : "done"} label={`${seconds}s`} />
          <CaretDown
            size={13}
            weight="light"
            className={cn(
              "transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              open && "rotate-180",
            )}
            aria-hidden
          />
        </span>
      </button>

      <div
        id={`thinking-state-${panelId}`}
        data-slot="thinking-state-panel"
        data-open={open || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
          open ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
        inert={!open}
      >
        <div className="min-h-0 overflow-hidden">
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
            <ol className="s02-list-in grid gap-1.5">
              {steps.map((step, idx) => (
                <li
                  key={`${step}-${idx}`}
                  className="flex items-baseline gap-2.5 text-xs font-normal text-muted-foreground"
                >
                  <span className="font-dotmatrix text-[0.65rem] text-foreground/70 tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">{step}</span>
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

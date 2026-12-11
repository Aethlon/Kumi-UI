import * as React from "react"

import { cn } from "@kumi/utils"

export interface InlineDiffSegment {
  text: string
  kind: "same" | "add" | "del"
}

type Resolution = "accepted" | "rejected"

/* InlineDiff — interactive chunks cycle pending→accepted→rejected; styling
   marks kept vs discarded (inverted for deletions). */
function InlineDiff({
  segments,
  interactive = false,
  className,
}: {
  segments: InlineDiffSegment[]
  interactive?: boolean
  className?: string
}) {
  const [accepted, setAccepted] = React.useState<Set<number>>(new Set())
  const [rejected, setRejected] = React.useState<Set<number>>(new Set())

  const changeIndexes = React.useMemo(
    () =>
      segments.flatMap((segment, index) =>
        segment.kind === "same" ? [] : [index],
      ),
    [segments],
  )
  const total = changeIndexes.length
  const resolved = React.useMemo(
    () => new Set<number>([...accepted, ...rejected]),
    [accepted, rejected],
  )

  function cycle(index: number) {
    if (accepted.has(index)) {
      setAccepted((prev) => {
        const next = new Set(prev)
        next.delete(index)
        return next
      })
      setRejected((prev) => new Set(prev).add(index))
    } else if (rejected.has(index)) {
      setRejected((prev) => {
        const next = new Set(prev)
        next.delete(index)
        return next
      })
    } else {
      setAccepted((prev) => new Set(prev).add(index))
    }
  }

  function reset() {
    setAccepted(new Set())
    setRejected(new Set())
  }

  function stateFor(index: number): Resolution | "pending" {
    if (accepted.has(index)) return "accepted"
    if (rejected.has(index)) return "rejected"
    return "pending"
  }

  function chunkClassName(kind: "add" | "del", state: Resolution | "pending") {
    if (!interactive || state === "pending") {
      return cn(
        kind === "add" && "bg-rx-emerald/10 text-foreground",
        kind === "del" &&
          "bg-rx-rose/10 text-foreground line-through decoration-rx-rose/70",
      )
    }
    if (kind === "add") {
      return state === "accepted"
        ? "text-rx-emerald"
        : "text-muted-foreground line-through opacity-60"
    }
    return state === "accepted"
      ? "text-muted-foreground line-through opacity-60"
      : "text-foreground"
  }

  return (
    <div
      data-slot="inline-diff"
      data-interactive={interactive}
      data-resolved={resolved.size}
      className={cn(
        "w-full max-w-xl rounded-2xl bg-card shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <p className="px-5 pt-5 pb-4 text-sm leading-7 font-normal whitespace-pre-wrap text-foreground">
        {segments.map((segment, index) => {
          if (segment.kind === "same") {
            return (
              <span key={index} className="text-muted-foreground">
                {segment.text}
              </span>
            )
          }

          if (!interactive) {
            return (
              <span
                key={index}
                data-kind={segment.kind}
                className={cn(
                  "rounded px-0.5 transition-colors duration-200 ease-[var(--ease-snappy)]",
                  chunkClassName(segment.kind, "pending"),
                )}
              >
                {segment.text}
              </span>
            )
          }

          const state = stateFor(index)
          return (
            <button
              key={index}
              type="button"
              data-kind={segment.kind}
              data-state={state}
              aria-pressed={state === "accepted"}
              aria-label={
                state === "pending"
                  ? `Accept ${segment.kind === "add" ? "addition" : "deletion"}: ${segment.text}`
                  : state === "accepted"
                    ? `Accepted ${segment.kind === "add" ? "addition" : "deletion"}: ${segment.text}. Activate to reject`
                    : `Rejected ${segment.kind === "add" ? "addition" : "deletion"}: ${segment.text}. Activate to reset`
              }
              title={
                state === "pending"
                  ? "Click to accept"
                  : state === "accepted"
                    ? "Click to reject"
                    : "Click to reset"
              }
              onClick={() => cycle(index)}
              className={cn(
                "rounded px-0.5 transition-[color,background-color,opacity] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/70 focus-visible:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:opacity-70 motion-reduce:transition-none",
                chunkClassName(segment.kind, state),
              )}
            >
              {segment.text}
            </button>
          )
        })}
      </p>

      {interactive ? (
        <div className="flex items-center gap-3 px-5 pt-3 pb-4">
          <span className="font-dotmatrix text-xs text-muted-foreground">
            <span key={`${accepted.size}-${resolved.size}`} className="s02-pop-in inline-block tabular-nums motion-reduce:animate-none">
              {accepted.size}/{total} accepted
              {resolved.size > 0 ? ` · ${resolved.size} resolved` : ""}
            </span>
          </span>
          <button
            type="button"
            onClick={reset}
            disabled={resolved.size === 0}
            className={cn(
              "ml-auto min-h-11 rounded-lg bg-secondary px-3 py-1.5 text-xs font-normal text-secondary-foreground shadow-[var(--shadow-surface)] transition-[transform,background-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              "hover:scale-[1.015] hover:bg-accent active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 disabled:hover:scale-100",
              "focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
            )}
          >
            Reset
          </button>
        </div>
      ) : null}
    </div>
  )
}

export { InlineDiff }

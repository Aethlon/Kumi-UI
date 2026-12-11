import * as React from "react"
import { Loader2Icon as CircleNotch, TriangleAlertIcon as Warning } from "@kumi/icons"

import { cn } from "@kumi/utils"

type RootCauseStatus = "checking" | "ruled-out" | "confirmed"

interface RootCauseHypothesis {
  label: string
  status: RootCauseStatus
  detail?: string
}

const STATUS_LABEL: Record<RootCauseStatus, string> = {
  checking: "CHECKING",
  "ruled-out": "RULED OUT",
  confirmed: "CONFIRMED",
}

/* Stagger rows in on mount, capped so the cascade tops out at 300ms. */
function revealDelay(index: number) {
  return { animationDelay: `${Math.min(index, 9) * 30}ms` }
}

function StatusGlyph({ status }: { status: RootCauseStatus }) {
  if (status === "checking") {
    return (
      <CircleNotch
        size={15}
        weight="light"
        aria-hidden
        className="shrink-0 animate-spin text-rx-sky motion-reduce:animate-none"
      />
    )
  }
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-[15px] shrink-0 items-center justify-center font-dotmatrix text-xs",
        status === "confirmed" ? "s02-check-pop text-brand motion-reduce:animate-none" : "text-muted-foreground",
      )}
    >
      {status === "confirmed" ? "✓" : "✕"}
    </span>
  )
}

/* RootCauseTree — one failure root, hypotheses eliminated one by one. The
   confirmed path stays on the brand rail; the footer names the cause. */
function RootCauseTree({
  failure,
  rootLabel,
  hypotheses,
  title = "Root cause",
  className,
}: {
  failure?: string
  rootLabel?: string
  hypotheses: RootCauseHypothesis[]
  title?: string
  className?: string
}) {
  const root = failure ?? rootLabel ?? "Run failure"
  const confirmed = hypotheses.find((hypothesis) => hypothesis.status === "confirmed")
  const checking = hypotheses.filter((hypothesis) => hypothesis.status === "checking").length
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      data-slot="root-cause-tree"
      data-cause={confirmed?.label}
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl min-w-0 flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground tabular-nums uppercase">
          {hypotheses.length} HYPOTHESES{checking > 0 ? ` · ${checking} OPEN` : ""}
        </p>
      </div>

      <div className="flex flex-col">
        <div className="s02-reveal flex items-center gap-2.5 self-start rounded-xl bg-rx-rose/10 px-3 py-2 motion-reduce:animate-none">
          <Warning size={15} weight="light" aria-hidden className="shrink-0 text-rx-rose" />
          <p className="min-w-0 text-sm font-normal wrap-break-word text-foreground">{root}</p>
        </div>

        {hypotheses.length === 0 ? (
          <p className="pt-3 pl-4 text-sm font-normal text-muted-foreground">
            No hypotheses recorded yet.
          </p>
        ) : (
          <ol className="relative mt-1 ml-[7px] flex flex-col border-l border-border/40">
            {hypotheses.map((hypothesis, index) => {
              const isConfirmed = hypothesis.status === "confirmed"
              const isLast = index === hypotheses.length - 1
              return (
                <li
                  key={`${hypothesis.label}-${index}`}
                  data-status={hypothesis.status}
                  style={revealDelay(index)}
                  className={cn(
                    "s02-reveal relative flex gap-3 py-2.5 pr-2 pl-5 transition-colors duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:animate-none motion-reduce:transition-none",
                    isConfirmed && "-ml-px rounded-r-xl bg-brand/10",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1/2 left-0 h-px w-4 transition-colors duration-200 ease-[var(--ease-snappy)]",
                      isConfirmed ? "bg-brand" : "bg-border/60",
                      isLast && "h-[calc(50%+1px)]",
                    )}
                  />
                  {isConfirmed ? (
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-0 bottom-0 -left-px w-0.5 origin-top rounded-full bg-brand transition-transform duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                        mounted ? "scale-y-100" : "scale-y-0",
                      )}
                    />
                  ) : null}
                  <StatusGlyph status={hypothesis.status} />
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <p
                        className={cn(
                          "text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
                          isConfirmed
                            ? "text-brand"
                            : hypothesis.status === "ruled-out"
                              ? "text-muted-foreground line-through decoration-muted-foreground/40"
                              : "text-foreground",
                        )}
                      >
                        {hypothesis.label}
                      </p>
                      <span
                        className={cn(
                          "font-dotmatrix text-[0.6rem] tracking-widest uppercase transition-colors duration-200 ease-[var(--ease-snappy)]",
                          isConfirmed ? "text-brand" : hypothesis.status === "checking" ? "text-rx-sky" : "text-muted-foreground",
                        )}
                      >
                        {STATUS_LABEL[hypothesis.status]}
                      </span>
                    </div>
                    {hypothesis.detail ? (
                      <p className="text-xs font-normal text-muted-foreground">
                        {hypothesis.detail}
                      </p>
                    ) : null}
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>

      <p className="font-dotmatrix text-[0.65rem] tracking-widest tabular-nums uppercase">
        <span className="text-muted-foreground">CAUSE / </span>
        <span
          key={confirmed?.label ?? "unconfirmed"}
          className={cn(
            "s02-pop-in inline-block motion-reduce:animate-none",
            confirmed ? "text-brand" : "text-muted-foreground",
          )}
        >
          {confirmed ? confirmed.label : "UNCONFIRMED"}
        </span>
      </p>
    </section>
  )
}

export { RootCauseTree }
export type { RootCauseHypothesis, RootCauseStatus }

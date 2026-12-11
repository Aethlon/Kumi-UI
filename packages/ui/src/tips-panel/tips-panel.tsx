import * as React from "react"

import { resolveIcon, useIconPack } from "@kumi/icons"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"
import type { TipItem } from "./tips-panel.types"

function TipsPanel({
  tips,
  title = "Quick improvements",
  onApply,
  className,
}: {
  tips: TipItem[]
  title?: string
  onApply?: (id: string) => void
  className?: string
}) {
  const [done, setDone] = React.useState<Record<string, boolean>>({})
  const pack = useIconPack()
  const CheckGlyph = resolveIcon("check", pack)
  const ArrowRightGlyph = resolveIcon("arrow-right", pack)
  const total = tips.length
  const appliedCount = tips.reduce(
    (count, tip) => count + (done[tip.id] ? 1 : 0),
    0,
  )

  return (
    <section
      data-slot="tips-panel"
      aria-label={title}
      className={cn("flex w-full max-w-2xl flex-col gap-3", className)}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-micro">{title}</p>
        <div className="flex items-center gap-2">
          <span
            role="progressbar"
            aria-label="Tips applied"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={appliedCount}
            className="h-1 w-16 overflow-hidden rounded-full bg-muted"
          >
            <span
              data-slot="tips-panel-progress"
              className="block h-full rounded-full bg-rx-emerald transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{ width: total ? `${(appliedCount / total) * 100}%` : "0%" }}
            />
          </span>
          <span
            aria-live="polite"
            className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
          >
            {appliedCount}/{total} applied
          </span>
        </div>
      </div>
      <div className="s02-list-in grid gap-2.5 sm:grid-cols-3">
        {tips.map((tip) => {
          const applied = Boolean(done[tip.id])
          return (
            <div
              key={tip.id}
              data-slot="tips-panel-item"
              data-applied={applied ? "true" : "false"}
              className={cn(
                "group/tip flex flex-col justify-between gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)] transition-[opacity,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:border-border/60",
                applied && "opacity-60",
              )}
            >
              <div>
                <p className="text-sm font-normal text-foreground">{tip.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {tip.description}
                </p>
              </div>
              <Button
                size="xs"
                variant={applied ? "ghost" : "secondary"}
                aria-pressed={applied}
                onClick={() => {
                  setDone((prev) => ({ ...prev, [tip.id]: !prev[tip.id] }))
                  if (!applied) onApply?.(tip.id)
                }}
                className="w-fit gap-1 active:scale-[0.98] max-sm:min-h-11"
              >
                {applied ? (
                  <>
                    <CheckGlyph
                      size={12}
                      aria-hidden
                      className="s02-check-pop"
                    />
                    Done
                  </>
                ) : (
                  <>
                    {tip.actionLabel}
                    <ArrowRightGlyph
                      size={12}
                      aria-hidden
                      className="transition-transform duration-150 ease-[var(--ease-snappy)] group-hover/tip:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </>
                )}
              </Button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export { TipsPanel }

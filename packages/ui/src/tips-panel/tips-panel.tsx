import * as React from "react"
import { ArrowRight, Check } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface TipItem {
  id: string
  title: string
  description: string
  actionLabel: string
}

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

  return (
    <section
      data-slot="tips-panel"
      aria-label={title}
      className={cn("flex w-full max-w-2xl flex-col gap-3", className)}
    >
      <p className="text-micro">{title}</p>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {tips.map((tip) => {
          const applied = Boolean(done[tip.id])
          return (
            <div
              key={tip.id}
              className={cn(
                "flex flex-col justify-between gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] transition-opacity duration-200",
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
                disabled={applied}
                onClick={() => {
                  setDone((prev) => ({ ...prev, [tip.id]: true }))
                  onApply?.(tip.id)
                }}
                className="w-fit gap-1"
              >
                {applied ? (
                  <>
                    <Check size={12} weight="light" aria-hidden />
                    Done
                  </>
                ) : (
                  <>
                    {tip.actionLabel}
                    <ArrowRight size={12} weight="light" aria-hidden />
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
export type { TipItem }

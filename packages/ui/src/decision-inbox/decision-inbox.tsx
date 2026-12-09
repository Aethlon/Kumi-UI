import * as React from "react"
import { Check } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface QuickDecision {
  id: string
  prompt: string
  optionA: string
  optionB: string
}

function DecisionInbox({
  items,
  title = "Open decisions",
  onDecide,
  className,
}: {
  items: QuickDecision[]
  title?: string
  onDecide?: (id: string, choice: string) => void
  className?: string
}) {
  const [choices, setChoices] = React.useState<Record<string, string>>({})
  const openCount = items.filter((i) => !(i.id in choices)).length

  return (
    <section
      data-slot="decision-inbox"
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {openCount} OPEN
        </span>
      </div>

      <ul className="grid gap-2">
        {items.map((item) => {
          const picked = choices[item.id]
          if (picked) {
            return (
              <li
                key={item.id}
                className="s02-pop-in flex items-center justify-between gap-2 rounded-xl bg-muted/30 px-3 py-2 text-xs text-muted-foreground"
              >
                <span className="flex min-w-0 items-center gap-2 truncate">
                  <Check size={13} weight="light" className="shrink-0 text-foreground" aria-hidden />
                  <span className="truncate">
                    <span className="text-foreground">{picked}</span> · {item.prompt}
                  </span>
                </span>
                <Button
                  size="xs"
                  variant="ghost"
                  onClick={() =>
                    setChoices((prev) => {
                      const next = { ...prev }
                      delete next[item.id]
                      return next
                    })
                  }
                >
                  Undo
                </Button>
              </li>
            )
          }
          return (
            <li
              key={item.id}
              className="flex flex-col gap-2.5 rounded-xl bg-muted/45 p-3"
            >
              <p className="text-sm font-normal text-foreground">{item.prompt}</p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  className="min-h-10 sm:min-h-8"
                  onClick={() => {
                    setChoices((prev) => ({ ...prev, [item.id]: item.optionA }))
                    onDecide?.(item.id, item.optionA)
                  }}
                >
                  {item.optionA}
                </Button>
                <Button
                  size="sm"
                  className="min-h-10 sm:min-h-8"
                  onClick={() => {
                    setChoices((prev) => ({ ...prev, [item.id]: item.optionB }))
                    onDecide?.(item.id, item.optionB)
                  }}
                >
                  {item.optionB}
                </Button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export { DecisionInbox }
export type { QuickDecision }

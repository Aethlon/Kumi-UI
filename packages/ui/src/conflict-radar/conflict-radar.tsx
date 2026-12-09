import * as React from "react"
import { GitMerge } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface FileConflict {
  file: string
  choices: { agent: string; summary: string }[]
}

function ConflictRadar({
  conflicts,
  title = "Branch conflict radar",
  onMerge,
  className,
}: {
  conflicts: FileConflict[]
  title?: string
  onMerge?: (picks: Record<string, string>) => void
  className?: string
}) {
  const [picks, setPicks] = React.useState<Record<string, string>>({})
  const [merged, setMerged] = React.useState(false)

  const resolvedCount = conflicts.filter((c) => c.file in picks).length
  const allResolved = conflicts.length > 0 && resolvedCount === conflicts.length

  return (
    <section
      data-slot="conflict-radar"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-micro">{title}</p>
        <div className="flex items-center gap-2">
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {resolvedCount}/{conflicts.length} SETTLED
          </span>
          <Button
            size="xs"
            disabled={!allResolved || merged}
            onClick={() => {
              setMerged(true)
              onMerge?.(picks)
            }}
            className="gap-1"
          >
            <GitMerge size={13} weight="light" aria-hidden />
            {merged ? "Merged" : "Merge"}
          </Button>
        </div>
      </div>

      <div className="grid gap-2.5">
        {conflicts.map((conflict) => {
          const picked = picks[conflict.file]
          return (
            <div key={conflict.file} className="rounded-xl bg-muted/35 p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-dotmatrix text-xs text-foreground">
                  {conflict.file}
                </span>
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                  {picked ? `TAKE · ${picked}` : "PICK BRANCH"}
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {conflict.choices.map((choice) => {
                  const selected = picked === choice.agent
                  return (
                    <button
                      key={choice.agent}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setMerged(false)
                        setPicks((prev) => ({ ...prev, [conflict.file]: choice.agent }))
                      }}
                      className={cn(
                        "rounded-lg p-2.5 text-left transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        selected
                          ? "bg-foreground text-background shadow-[var(--shadow-surface)]"
                          : "bg-card text-foreground hover:bg-muted/70",
                      )}
                    >
                      <span className="block font-dotmatrix text-[0.65rem] opacity-75 uppercase">
                        {choice.agent}
                      </span>
                      <span className="mt-1 block text-xs leading-snug">
                        {choice.summary}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export { ConflictRadar }
export type { FileConflict }

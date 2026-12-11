import * as React from "react"
import { CheckIcon as Check } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { cn } from "@kumi/utils"

type DecisionRisk = "low" | "medium" | "high"

interface DecisionTreeRoot {
  label: string
}

interface DecisionBranch {
  label: string
  consequence: string
  risk?: DecisionRisk
  chosen?: boolean
}

const RISK_LABEL: Record<DecisionRisk, string> = {
  low: "LOW RISK",
  medium: "MEDIUM RISK",
  high: "HIGH RISK",
}

function DecisionTree({
  root,
  branches,
  onChoose,
  onCustom,
  onCustomSubmit,
  customPlaceholder = "Describe your own path…",
  className,
}: {
  root: DecisionTreeRoot
  branches: DecisionBranch[]
  onChoose?: (index: number) => void
  onCustom?: (value: string) => void
  onCustomSubmit?: (value: string) => void
  customPlaceholder?: string
  className?: string
}) {
  const initialSelected = branches.findIndex((branch) => branch.chosen)
  const [selectedIndex, setSelectedIndex] = React.useState(initialSelected)
  const [customText, setCustomText] = React.useState("")

  function choose(index: number) {
    setSelectedIndex(index)
    onChoose?.(index)
  }

  function submitCustom(event: React.FormEvent) {
    event.preventDefault()
    const value = customText.trim()
    if (!value) return
    onCustom?.(value)
    onCustomSubmit?.(value)
    setCustomText("")
  }

  const count = branches.length
  const edgePct = count > 0 ? 50 / count : 50
  const selectedBranch = selectedIndex >= 0 ? branches[selectedIndex] : undefined

  return (
    <div
      data-slot="decision-tree"
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="mx-auto flex w-fit max-w-full flex-col items-center gap-0.5 rounded-2xl bg-muted/60 px-5 py-3 text-center transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
        <span className="text-micro">Decision</span>
        <span className="text-sm font-normal text-foreground">{root.label}</span>
      </div>

      {count > 0 ? (
        <>
          <div aria-hidden className="flex flex-col items-center">
            <span className="h-4 w-px origin-top bg-border motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]" />
          </div>

          <div className="s02-list-in relative flex flex-col gap-3 sm:flex-row">
            <span
              aria-hidden
              className="absolute top-0 hidden h-px bg-border sm:block"
              style={{ left: `${edgePct}%`, right: `${edgePct}%` }}
            />
            {branches.map((branch, index) => {
              const chosen = branch.chosen ?? selectedIndex === index
              return (
                <div key={`${branch.label}-${index}`} className="relative flex-1">
                  <span
                    aria-hidden
                    className="absolute top-0 left-1/2 hidden h-4 w-px -translate-x-1/2 bg-border sm:block"
                  />
                  <div
                    data-chosen={chosen || undefined}
                    className={cn(
                      "flex h-full flex-col gap-2 rounded-2xl bg-muted/40 p-3.5 transition-[background-color,box-shadow] duration-300 ease-[var(--ease-smooth)] focus-within:ring-2 focus-within:ring-ring/50 motion-reduce:transition-none",
                      chosen && "bg-brand/10 shadow-[var(--shadow-card)] ring-2 ring-brand",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-dotmatrix text-xs text-muted-foreground">
                        #{index + 1}
                      </span>
                      {branch.risk ? (
                        <Badge
                          variant="secondary"
                          className={cn(
                            "font-dotmatrix text-[0.6rem]",
                            branch.risk === "high" && "bg-rx-rose/10 text-rx-rose",
                            branch.risk === "medium" && "bg-rx-amber/10 text-rx-amber",
                          )}
                        >
                          {RISK_LABEL[branch.risk]}
                        </Badge>
                      ) : chosen ? (
                        <Badge
                          variant="secondary"
                          className="bg-brand/10 font-dotmatrix text-[0.6rem] text-brand motion-safe:s02-check-pop"
                        >
                          CHOSEN
                        </Badge>
                      ) : null}
                    </div>
                    <p className="text-sm font-normal text-foreground">{branch.label}</p>
                    <p className="flex-1 text-xs leading-relaxed font-normal text-muted-foreground">
                      {branch.consequence}
                    </p>
                    <Button
                      size="sm"
                      variant={chosen ? "default" : "secondary"}
                      aria-pressed={chosen}
                      onClick={() => choose(index)}
                      className="mt-1 min-h-11 w-full gap-1.5 active:scale-[0.98] sm:min-h-7"
                    >
                      {chosen ? <Check size={14} weight="light" className="s02-check-pop" /> : null}
                      Choose path
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      ) : null}

      <div
        data-open={selectedBranch ? "true" : "false"}
        data-slot="decision-tree-selection"
        aria-live="polite"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          selectedBranch ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <p className="min-h-0 overflow-hidden rounded-lg bg-brand/10 px-3 font-dotmatrix text-xs text-brand">
          {selectedBranch ? (
            <span className="flex items-center gap-1.5 py-2">
              <Check size={13} weight="light" aria-hidden className="shrink-0" />
              <span className="truncate">SELECTED / {selectedBranch.label}</span>
            </span>
          ) : null}
        </p>
      </div>

      <form onSubmit={submitCustom} className="flex items-center gap-2">
        <Input
          value={customText}
          onChange={(event) => setCustomText(event.target.value)}
          placeholder={customPlaceholder}
          aria-label="Write my own path"
          className="min-h-11 flex-1 sm:min-h-9"
        />
        <Button
          type="submit"
          variant="secondary"
          size="sm"
          disabled={customText.trim().length === 0}
          className="min-h-11 shrink-0 active:scale-[0.98] sm:min-h-7"
        >
          Write my own
        </Button>
      </form>
    </div>
  )
}

export { DecisionTree }
export type { DecisionBranch, DecisionRisk, DecisionTreeRoot }

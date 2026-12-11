import * as React from "react"

import { cn } from "@kumi/utils"

interface PromptVersion {
  version: string | number
  label?: string
  score?: number | string
  active?: boolean
}

function versionChip(version: string | number): string {
  const text = String(version)
  return text.startsWith("v") || text.startsWith("V") ? text.toLowerCase() : `v${text}`
}

function formatScore(score: number | string): string {
  if (typeof score === "string") return score
  if (!Number.isFinite(score)) return "—"
  return score > 0 && score <= 1 ? `${Math.round(score * 100)}%` : String(score)
}

/*
 * PromptVersionCard — selectable prompt revisions in a card. Each row
 * carries a mono version chip, a label, a dotmatrix score and an
 * Active brand badge on the production revision. Selection is
 * controlled via selectedVersion / onSelect or unmanaged internally.
 */
function PromptVersionCard({
  title = "Prompt versions",
  versions,
  selectedVersion,
  defaultSelectedVersion,
  onSelect,
  diffSummary,
  className,
}: {
  title?: string
  versions: PromptVersion[]
  selectedVersion?: string | number
  defaultSelectedVersion?: string | number
  onSelect?: (version: PromptVersion) => void
  diffSummary?: string
  className?: string
}) {
  const activeItem = versions.find((item) => item.active) ?? versions[0]
  const [internalSelected, setInternalSelected] = React.useState<string | number>(
    defaultSelectedVersion ?? activeItem?.version ?? "",
  )
  const selected = selectedVersion ?? internalSelected

  function select(item: PromptVersion) {
    if (selectedVersion === undefined) setInternalSelected(item.version)
    onSelect?.(item)
  }

  return (
    <section
      data-slot="prompt-version-card"
      aria-label={title}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-normal text-foreground">{title}</h3>
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
          {versions.length} REVISION{versions.length === 1 ? "" : "S"}
        </span>
      </div>

      <div className="s02-list-in flex flex-col gap-1" aria-label="Prompt versions">
        {versions.map((item) => {
          const isSelected = String(item.version) === String(selected)
          return (
            <button
              key={String(item.version)}
              type="button"
              aria-pressed={isSelected}
              aria-current={item.active ? "true" : undefined}
              onClick={() => select(item)}
              className={cn(
                "flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                isSelected
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "shrink-0 rounded-md px-1.5 py-0.5 font-dotmatrix text-xs",
                  isSelected
                    ? "bg-brand/10 text-brand"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {versionChip(item.version)}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-normal">
                {item.label ?? `Revision ${versionChip(item.version)}`}
              </span>
              {item.active ? (
                <span className="shrink-0 rounded-md bg-brand/10 px-1.5 py-0.5 font-dotmatrix text-[0.65rem] tracking-widest text-brand uppercase">
                  Active
                </span>
              ) : null}
              {item.score !== undefined ? (
                <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                  {formatScore(item.score)}
                </span>
              ) : null}
            </button>
          )
        })}
        {versions.length === 0 ? (
          <p className="px-2.5 py-2 text-sm font-normal text-muted-foreground">
            No prompt versions yet.
          </p>
        ) : null}
      </div>

      {diffSummary ? (
        <p className="rounded-lg bg-muted/50 px-2.5 py-2 font-dotmatrix text-xs text-muted-foreground">
          {diffSummary}
        </p>
      ) : null}
    </section>
  )
}

export { PromptVersionCard }
export type { PromptVersion }

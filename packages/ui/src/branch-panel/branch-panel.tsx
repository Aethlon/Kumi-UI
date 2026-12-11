import * as React from "react"
import { GitBranchIcon as GitBranch } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { branchPanelVariants, type BranchPanelVariantProps } from "./branch-panel.variants"
import type { BranchPanelProps } from "./branch-panel.types"

function BranchPanel({
  branches,
  title = "Branches",
  selectedId,
  defaultSelectedId,
  onSelect,
  variant,
  density,
  className,
  ...props
}: BranchPanelProps & BranchPanelVariantProps) {
  const [internalId, setInternalId] = React.useState<string | undefined>(
    defaultSelectedId ?? branches.find((b) => b.current)?.id ?? branches[0]?.id,
  )
  const activeId = selectedId ?? internalId
  const active = branches.find((b) => b.id === activeId) ?? branches.find((b) => b.current)

  function select(branch: BranchPanelProps["branches"][number]) {
    if (selectedId === undefined) setInternalId(branch.id)
    onSelect?.(branch)
  }

  return (
    <div data-slot="branch-panel" className={cn(branchPanelVariants({ variant, density }), className)} {...props}>
      <div className="flex items-center gap-2">
        <GitBranch size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</h3>
        <span key={branches.length} className="s02-pop-in font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {branches.length} local
        </span>
      </div>

      {branches.length === 0 ? (
        <p className="s02-pop-in mt-3 text-sm font-normal text-muted-foreground">No branches yet.</p>
      ) : (
        <ul className="s02-list-in mt-3 flex flex-col gap-1" aria-label={title}>
          {branches.map((branch) => {
            const isActive = branch.id === activeId
            return (
              <li key={branch.id}>
                <button
                  type="button"
                  onClick={() => select(branch)}
                  aria-pressed={isActive}
                  data-branch-id={branch.id}
                  data-active={isActive || undefined}
                  className={cn(
                    "flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg border border-transparent px-2.5 py-2 text-left outline-none transition-[background-color,color,transform,border-color] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-9",
                    isActive ? "bg-muted text-foreground" : "text-muted-foreground",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 shrink-0 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)]",
                      branch.current ? "bg-brand" : "bg-border",
                      isActive && "scale-125",
                    )}
                  />
                  <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">
                    {branch.name}
                  </span>
                  {branch.current ? (
                    <Badge variant="outline" className="shrink-0 font-dotmatrix text-[0.65rem]">
                      current
                    </Badge>
                  ) : null}
                  {(branch.ahead ?? 0) > 0 || (branch.behind ?? 0) > 0 ? (
                    <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {(branch.ahead ?? 0) > 0 ? <span>↑{branch.ahead}</span> : null}
                      {(branch.ahead ?? 0) > 0 && (branch.behind ?? 0) > 0 ? " " : null}
                      {(branch.behind ?? 0) > 0 ? <span>↓{branch.behind}</span> : null}
                    </span>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>
      )}

      {active ? (
        <p key={active.id} aria-live="polite" className="s02-pop-in mt-3 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
          {active.name}
          {active.upstream ? ` → ${active.upstream}` : ""}
          {(active.ahead ?? 0) > 0 ? ` · ahead ${active.ahead}` : ""}
          {(active.behind ?? 0) > 0 ? ` · behind ${active.behind}` : ""}
          {active.updatedAt ? ` · ${active.updatedAt}` : ""}
        </p>
      ) : null}
    </div>
  )
}

export { BranchPanel }

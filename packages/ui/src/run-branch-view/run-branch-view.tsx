import * as React from "react"
import { GitBranchIcon as GitBranch, GitForkIcon as GitFork } from "@kumi/icons"

import { AgentMark, AgentStatusPill, AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { runBranchViewVariants } from "./run-branch-view.variants"
import type { RunBranchViewProps } from "./run-branch-view.types"

const PILL: Record<string, { status: "running" | "done" | "paused" | "failed"; label: string }> = {
  running: { status: "running", label: "Running" },
  done: { status: "done", label: "Done" },
  paused: { status: "paused", label: "Paused" },
  failed: { status: "failed", label: "Failed" },
}

function RunBranchView({
  branches,
  title = "Run branches",
  subtitle,
  currentBranchId,
  selectedBranchId,
  defaultSelectedBranchId,
  onSelectBranch,
  onForkBranch,
  density = "comfortable",
  className,
}: RunBranchViewProps) {
  const currentId =
    currentBranchId ?? branches.find((b) => b.status === "current")?.id ?? branches[0]?.id
  const [internalId, setInternalId] = React.useState<string | undefined>(
    () =>
      defaultSelectedBranchId ??
      branches.find((b) => b.id === currentId)?.id ??
      branches[0]?.id,
  )
  const controlled = selectedBranchId !== undefined
  const selectedId = controlled ? selectedBranchId : internalId
  const selected = branches.find((b) => b.id === selectedId) ?? branches[0]

  function select(id: string) {
    if (!controlled) setInternalId(id)
    onSelectBranch?.(id)
  }

  return (
    <AgentSurface
      data-slot="run-branch-view"
      data-selected-branch={selected?.id}
      aria-label={title}
      className={cn(runBranchViewVariants({ density }), className)}
    >
      <AgentSurfaceHeader
        icon={<GitBranch size={16} weight="light" aria-hidden className="text-foreground" />}
        title={title}
        subtitle={subtitle}
        right={
          <Badge key={branches.length} variant="outline" className="s02-pop-in font-dotmatrix text-[0.65rem] motion-reduce:animate-none">
            {branches.length} BRANCHES
          </Badge>
        }
      />
      {branches.length === 0 ? (
        <p className="s02-reveal rounded-lg bg-muted/40 px-3 py-6 text-center text-sm font-normal text-muted-foreground motion-reduce:animate-none">
          No branches yet. Fork the run to start a parallel branch.
        </p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {branches.map((branch, index) => {
            const isCurrent = branch.id === currentId
            const isSelected = branch.id === selected?.id
            const pill = PILL[branch.status]
            return (
              <li
                key={branch.id}
                data-selected={isSelected || undefined}
                style={{ animationDelay: `${Math.min(index, 9) * 30}ms` }}
                className={cn(
                  "s02-reveal flex items-center gap-1 rounded-lg px-2 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:animate-none",
                  isSelected
                    ? "bg-muted/75 shadow-[var(--shadow-surface)]"
                    : "hover:bg-muted/40",
                )}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  aria-current={isCurrent ? "true" : undefined}
                  aria-label={`${branch.label}${isCurrent ? ", current branch" : ""}`}
                  onClick={() => select(branch.id)}
                  className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 py-2 text-left outline-none transition-[transform,background-color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.995] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:min-h-0"
                >
                  <AgentMark name={branch.agent ?? branch.label} size="sm" active={branch.status === "running" || isCurrent} />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-normal text-foreground">{branch.label}</span>
                    <span className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {[branch.agent, branch.head, branch.updatedAt].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                </button>
                {isCurrent ? (
                  <Badge className="shrink-0 font-dotmatrix text-[0.6rem]">CURRENT</Badge>
                ) : pill ? (
                  <AgentStatusPill
                    status={pill.status}
                    label={pill.label}
                    className="hidden transition-[color,background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] sm:inline-flex"
                  />
                ) : null}
                {onForkBranch ? (
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Fork ${branch.label}`}
                    onClick={() => onForkBranch(branch.id)}
                    className="size-11 shrink-0 active:scale-[0.95] sm:size-7"
                  >
                    <GitFork size={16} weight="light" aria-hidden />
                  </Button>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
      {selected ? (
        <div
          key={selected.id}
          className="s02-reveal flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2.5 motion-reduce:animate-none"
        >
          <p className="min-w-0 flex-1 text-xs font-normal text-muted-foreground">
            {selected.detail ?? `${selected.label} · ${selected.head ?? "no head recorded"}`}
          </p>
          {onForkBranch ? (
            <Button variant="secondary" size="xs" onClick={() => onForkBranch(selected.id)} className="min-h-11 shrink-0 gap-1 active:scale-[0.98] sm:min-h-6">
              <GitFork size={12} weight="light" aria-hidden />
              Fork branch
            </Button>
          ) : null}
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { RunBranchView }

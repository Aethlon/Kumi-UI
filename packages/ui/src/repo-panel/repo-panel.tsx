import * as React from "react"
import { ArrowUpRightIcon as ArrowUpRight, GitBranchIcon as GitBranch } from "@kumi/icons"

import { AgentSurfaceHeader, AgentTelemetryStrip } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import type { RepoPanelProps } from "./repo-panel.types"
import { repoPanelVariants, type RepoPanelVariantProps } from "./repo-panel.variants"

/* Keyed value: remounting on a new reading replays a short eased rise. */
function LiveValue({ value }: { value: React.ReactNode }) {
  return (
    <span
      key={String(value)}
      className="inline-block [animation:s02-item-in_240ms_var(--ease-snappy)_both]"
    >
      {value}
    </span>
  )
}

function RepoPanel({
  name,
  owner,
  description,
  defaultBranch = "main",
  branches = [],
  filesCount,
  commits,
  language,
  visibility = "private",
  updatedAt,
  branch,
  onBranchChange,
  onOpen,
  className,
  variant,
  size,
  ...props
}: RepoPanelProps & RepoPanelVariantProps) {
  const [internalBranch, setInternalBranch] = React.useState(branch ?? branches.find((entry) => entry.active)?.name ?? defaultBranch)
  const current = branch ?? internalBranch
  const visibleBranches = branches.slice(0, 4)
  const extraBranches = Math.max(0, branches.length - visibleBranches.length)

  return (
    <section
      data-slot="repo-panel"
      aria-label={`${name} repository`}
      className={cn(repoPanelVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<GitBranch size={16} weight="light" className="text-foreground" aria-hidden />}
        title={
          <span>
            {owner ? <span className="font-dotmatrix text-muted-foreground">{owner} / </span> : null}
            <span className="font-dotmatrix">{name}</span>
          </span>
        }
        subtitle={description}
        right={
          <>
            <Badge
              variant="outline"
              className={cn(
                "font-dotmatrix text-[0.65rem] uppercase",
                visibility === "public" ? "text-rx-emerald ring-1 ring-rx-emerald/25" : "text-muted-foreground",
              )}
            >
              {visibility}
            </Badge>
            {onOpen ? (
              <Button type="button" variant="ghost" size="sm" onClick={onOpen} className="text-muted-foreground hover:text-foreground">
                Open
                <ArrowUpRight weight="light" aria-hidden data-icon="inline-end" />
              </Button>
            ) : null}
          </>
        }
      />

      <AgentTelemetryStrip
        cells={[
          { label: "Branch", value: <LiveValue value={current} /> },
          ...(filesCount !== undefined ? [{ label: "Files", value: filesCount }] : []),
          ...(commits !== undefined ? [{ label: "Commits", value: commits }] : []),
          ...(language ? [{ label: "Language", value: language }] : []),
        ]}
      />

      {visibleBranches.length > 0 ? (
        <div className="flex flex-col gap-1.5">
          <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            Branches ({branches.length})
          </span>
          <ul className="s02-list-in flex flex-col gap-1">
            {visibleBranches.map((entry) => {
              const selected = entry.name === current
              return (
                <li key={entry.name}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setInternalBranch(entry.name)
                      onBranchChange?.(entry.name)
                    }}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.995]",
                      selected
                        ? "bg-muted/80 shadow-[var(--shadow-surface)]"
                        : "bg-muted/30 hover:bg-muted/50 hover:translate-x-0.5 active:bg-muted/60",
                    )}
                  >
                    <GitBranch
                      size={14}
                      weight="light"
                      className={cn(
                        "shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)]",
                        selected ? "text-brand" : "text-muted-foreground",
                      )}
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">{entry.name}</span>
                    {entry.name === defaultBranch ? (
                      <Badge variant="secondary" className="font-dotmatrix text-[0.6rem]">
                        default
                      </Badge>
                    ) : null}
                    {entry.commits !== undefined ? (
                      <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                        {entry.commits} commits
                      </span>
                    ) : null}
                  </button>
                </li>
              )
            })}
          </ul>
          {extraBranches > 0 ? (
            <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">+{extraBranches} MORE BRANCHES</p>
          ) : null}
        </div>
      ) : null}

      {updatedAt ? (
        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">UPDATED {updatedAt.toUpperCase()}</p>
      ) : null}
    </section>
  )
}

export { RepoPanel }

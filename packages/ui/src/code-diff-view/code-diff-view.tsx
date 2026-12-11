import * as React from "react"
import { ChevronRightIcon as CaretRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { codeDiffViewVariants, type CodeDiffViewVariantProps } from "./code-diff-view.variants"
import type { CodeDiffViewLine, CodeDiffViewMode, CodeDiffViewProps } from "./code-diff-view.types"

function parseCode(code: string): CodeDiffViewLine[] {
  let oldNo = 0
  let newNo = 0
  return code
    .replace(/\n$/, "")
    .split("\n")
    .filter((line) => !line.startsWith("---") && !line.startsWith("+++") && !line.startsWith("diff --git") && !line.startsWith("index "))
    .map((line) => {
      if (line.startsWith("@@")) {
        const match = line.match(/@@\s+-(\d+)(?:,\d+)?\s+\+(\d+)/)
        if (match) {
          oldNo = Number(match[1])
          newNo = Number(match[2])
        }
        return { kind: "hunk" as const, text: line, oldNo: null, newNo: null }
      }
      if (line.startsWith("+")) return { kind: "add" as const, text: line.slice(1), oldNo: null, newNo: newNo++ }
      if (line.startsWith("-")) return { kind: "del" as const, text: line.slice(1), oldNo: oldNo++, newNo: null }
      return {
        kind: "ctx" as const,
        text: line.startsWith(" ") ? line.slice(1) : line,
        oldNo: oldNo++,
        newNo: newNo++,
      }
    })
}

function CodeDiffView({
  code,
  lines,
  filename,
  defaultMode = "all",
  mode,
  onModeChange,
  wrap = false,
  showGutter = true,
  variant,
  density,
  className,
  ...props
}: CodeDiffViewProps & CodeDiffViewVariantProps) {
  const rows = lines ?? (code ? parseCode(code) : [])
  const added = rows.filter((row) => row.kind === "add").length
  const removed = rows.filter((row) => row.kind === "del").length
  const contextCount = rows.filter((row) => row.kind === "ctx").length
  const compact = density === "compact"

  const [internalMode, setInternalMode] = React.useState<CodeDiffViewMode>(defaultMode)
  const activeMode = mode !== undefined ? mode : internalMode
  const [collapsed, setCollapsed] = React.useState<ReadonlySet<number>>(new Set())

  function setMode(next: CodeDiffViewMode) {
    if (mode === undefined) setInternalMode(next)
    onModeChange?.(next)
  }

  function toggleHunk(hunkIndex: number) {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(hunkIndex)) next.delete(hunkIndex)
      else next.add(hunkIndex)
      return next
    })
  }

  const hunkCount = rows.filter((row) => row.kind === "hunk").length
  let hunkIndex = -1

  return (
    <div data-slot="code-diff-view" className={cn(codeDiffViewVariants({ variant, density }), className)} {...props}>
      <div className="flex min-w-0 flex-wrap items-center gap-2 border-b border-border/35 px-4 py-2.5">
        <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">
          {filename ?? "Changes"}
        </span>
        <span className="flex shrink-0 items-center gap-1">
          <Badge variant="outline" className="bg-rx-emerald/15 font-dotmatrix text-[0.65rem] tabular-nums">
            +{added}
          </Badge>
          <Badge variant="outline" className="bg-rx-rose/15 font-dotmatrix text-[0.65rem] tabular-nums">
            −{removed}
          </Badge>
        </span>
        <span className="flex shrink-0 items-center gap-1" role="group" aria-label="Context">
          <Button
            type="button"
            size="xs"
            variant={activeMode === "all" ? "secondary" : "ghost"}
            aria-pressed={activeMode === "all"}
            onClick={() => setMode("all")}
          >
            All lines
          </Button>
          <Button
            type="button"
            size="xs"
            variant={activeMode === "changes" ? "secondary" : "ghost"}
            aria-pressed={activeMode === "changes"}
            onClick={() => setMode("changes")}
          >
            Changes only
          </Button>
        </span>
      </div>

      <div className="max-h-96 overflow-auto overscroll-contain">
        <div
          aria-label={filename ? `Diff view for ${filename}` : "Diff view"}
          className={cn("py-2 font-dotmatrix text-xs leading-relaxed", wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre")}
        >
          {rows.map((row, index) => {
            if (row.kind === "hunk") {
              hunkIndex += 1
              const thisHunk = hunkIndex
              const isCollapsed = collapsed.has(thisHunk)
              return (
                <button
                  key={index}
                  type="button"
                  data-kind="hunk"
                  aria-expanded={!isCollapsed}
                  onClick={() => toggleHunk(thisHunk)}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-1.5 bg-muted/60 px-3 text-left text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] pointer-coarse:min-h-11 hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99] motion-reduce:transition-none",
                    compact ? "py-px" : "py-0.5",
                  )}
                >
                  <CaretRight
                    size={12}
                    weight="light"
                    aria-hidden
                    className={cn("shrink-0 transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none", !isCollapsed && "rotate-90")}
                  />
                  <span className="truncate">{row.text}</span>
                </button>
              )
            }
            if (hunkIndex >= 0 && collapsed.has(hunkIndex)) return null
            if (activeMode === "changes" && row.kind === "ctx") return null
            return (
              <div
                key={index}
                data-kind={row.kind}
                className={cn(
                  "s02-overlay-in flex items-center gap-2 px-3 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  compact ? "py-px" : "py-0.5",
                  row.kind === "add" && "bg-rx-emerald/10",
                  row.kind === "del" && "bg-rx-rose/10",
                )}
              >
                {showGutter ? (
                  <>
                    <span aria-hidden className="w-8 shrink-0 text-right text-muted-foreground/70 tabular-nums select-none">
                      {row.oldNo ?? ""}
                    </span>
                    <span aria-hidden className="w-8 shrink-0 text-right text-muted-foreground/70 tabular-nums select-none">
                      {row.newNo ?? ""}
                    </span>
                  </>
                ) : null}
                <span
                  aria-hidden
                  className={cn(
                    "w-3 shrink-0 text-center select-none",
                    row.kind === "add" && "rounded bg-rx-emerald/20",
                    row.kind === "del" && "rounded bg-rx-rose/20",
                  )}
                >
                  {row.kind === "add" ? "+" : row.kind === "del" ? "−" : ""}
                </span>
                <code className={row.kind === "ctx" ? "text-muted-foreground" : "text-foreground"}>{row.text || " "}</code>
              </div>
            )
          })}
          {rows.length === 0 ? <div className="px-3 py-2 text-muted-foreground">No changes.</div> : null}
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-border/35 px-4 py-1.5 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground">
        <span>{hunkCount} {hunkCount === 1 ? "hunk" : "hunks"}</span>
        <span aria-hidden>+{added} −{removed}</span>
        <span key={activeMode} className="s02-overlay-in ml-auto">{activeMode === "changes" ? `${contextCount} context hidden` : `${contextCount} context shown`}</span>
      </div>
    </div>
  )
}

export { CodeDiffView }

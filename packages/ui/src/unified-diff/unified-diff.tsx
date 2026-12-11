import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { unifiedDiffVariants, type UnifiedDiffVariantProps } from "./unified-diff.variants"
import type { UnifiedDiffLine, UnifiedDiffProps } from "./unified-diff.types"

function parseUnified(code: string): UnifiedDiffLine[] {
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

function UnifiedDiff({
  code,
  lines,
  filename,
  wrap = false,
  showGutter = true,
  variant,
  density,
  className,
  ...props
}: UnifiedDiffProps & UnifiedDiffVariantProps) {
  const rows = lines ?? (code ? parseUnified(code) : [])
  const added = rows.filter((row) => row.kind === "add").length
  const removed = rows.filter((row) => row.kind === "del").length
  const compact = density === "compact"

  return (
    <div
      data-slot="unified-diff"
      data-added={added}
      data-removed={removed}
      className={cn(unifiedDiffVariants({ variant, density }), className)}
      {...props}
    >
      {filename ? (
        <div className="flex min-w-0 items-center gap-3 border-b border-border/35 px-4 py-2.5">
          <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">{filename}</span>
          <span className="flex shrink-0 items-center gap-1">
            <Badge variant="outline" className="bg-rx-emerald/15 font-dotmatrix text-[0.65rem] tabular-nums">
              <span key={added} className="s02-check-pop inline-block" aria-label={`${added} lines added`}>
                +{added}
              </span>
            </Badge>
            <Badge variant="outline" className="bg-rx-rose/15 font-dotmatrix text-[0.65rem] tabular-nums">
              <span key={removed} className="s02-check-pop inline-block" aria-label={`${removed} lines removed`}>
                −{removed}
              </span>
            </Badge>
          </span>
        </div>
      ) : null}
      <div className="max-h-96 min-w-0 overflow-auto overscroll-contain">
        <div
          key={`${filename ?? "diff"}:${rows.length}:${added}:${removed}`}
          data-slot="unified-diff-body"
          aria-label={filename ? `Unified diff for ${filename}` : "Unified diff"}
          className={cn(
            "s02-list-in py-2 font-dotmatrix text-xs leading-relaxed",
            wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre",
          )}
        >
          {rows.map((row, index) =>
            row.kind === "hunk" ? (
              <div key={index} data-kind="hunk" className={cn("bg-muted/60 px-3 text-muted-foreground", compact ? "py-px" : "py-0.5")}>
                {row.text}
              </div>
            ) : (
              <div
                key={index}
                data-kind={row.kind}
                className={cn(
                  "flex items-center gap-2 px-3 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60 focus-within:bg-accent/60 motion-reduce:transition-none",
                  compact ? "py-px" : "py-0.5",
                  row.kind === "add" && "bg-rx-emerald/10 hover:bg-rx-emerald/20 focus-within:bg-rx-emerald/20",
                  row.kind === "del" && "bg-rx-rose/10 hover:bg-rx-rose/20 focus-within:bg-rx-rose/20",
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
            ),
          )}
          {rows.length === 0 ? <div className="px-3 py-2 text-muted-foreground">No changes.</div> : null}
        </div>
      </div>
    </div>
  )
}

export { UnifiedDiff }

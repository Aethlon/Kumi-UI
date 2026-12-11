import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { splitDiffVariants, type SplitDiffVariantProps } from "./split-diff.variants"
import type { SplitDiffProps } from "./split-diff.types"

type PaneRowKind = "ctx" | "change" | "del" | "add"

interface PaneRow {
  kind: PaneRowKind
  oldText?: string
  newText?: string
  oldNo?: number | null
  newNo?: number | null
}

function splitIntoLines(code: string): string[] {
  if (code === "") return []
  return code.replace(/\n$/, "").split("\n")
}

/** LCS line ops, then pair consecutive delete+add runs into side-by-side "change" rows. */
function buildRows(oldLines: string[], newLines: string[]): PaneRow[] {
  // Guard the DP table: absurd inputs fall back to index-zip pairing.
  if (oldLines.length * newLines.length > 90_000) {
    const length = Math.max(oldLines.length, newLines.length)
    return Array.from({ length }, (_, index) => {
      const oldText = oldLines[index]
      const newText = newLines[index]
      if (oldText !== undefined && oldText === newText) {
        return { kind: "ctx" as const, oldText, newText, oldNo: index + 1, newNo: index + 1 }
      }
      return {
        kind: oldText !== undefined && newText !== undefined ? ("change" as const) : oldText !== undefined ? ("del" as const) : ("add" as const),
        oldText,
        newText,
        oldNo: oldText !== undefined ? index + 1 : null,
        newNo: newText !== undefined ? index + 1 : null,
      }
    })
  }

  const dp: number[][] = Array.from({ length: oldLines.length + 1 }, () => new Array<number>(newLines.length + 1).fill(0))
  for (let i = oldLines.length - 1; i >= 0; i--) {
    for (let j = newLines.length - 1; j >= 0; j--) {
      dp[i]![j] = oldLines[i] === newLines[j] ? dp[i + 1]![j + 1]! + 1 : Math.max(dp[i + 1]![j]!, dp[i]![j + 1]!)
    }
  }

  type Op = { type: "eq" | "del" | "add"; oldIndex?: number; newIndex?: number }
  const ops: Op[] = []
  let i = 0
  let j = 0
  while (i < oldLines.length && j < newLines.length) {
    if (oldLines[i] === newLines[j]) {
      ops.push({ type: "eq", oldIndex: i, newIndex: j })
      i++
      j++
    } else if (dp[i + 1]![j]! >= dp[i]![j + 1]!) {
      ops.push({ type: "del", oldIndex: i })
      i++
    } else {
      ops.push({ type: "add", newIndex: j })
      j++
    }
  }
  while (i < oldLines.length) ops.push({ type: "del", oldIndex: i++ })
  while (j < newLines.length) ops.push({ type: "add", newIndex: j++ })

  const rows: PaneRow[] = []
  for (let k = 0; k < ops.length; ) {
    const op = ops[k]!
    if (op.type === "eq") {
      rows.push({ kind: "ctx", oldText: oldLines[op.oldIndex!], newText: newLines[op.newIndex!], oldNo: op.oldIndex! + 1, newNo: op.newIndex! + 1 })
      k++
      continue
    }
    const dels: Op[] = []
    const adds: Op[] = []
    while (k < ops.length && ops[k]!.type !== "eq") {
      if (ops[k]!.type === "del") dels.push(ops[k]!)
      else adds.push(ops[k]!)
      k++
    }
    const pairs = Math.max(dels.length, adds.length)
    for (let p = 0; p < pairs; p++) {
      const del = dels[p]
      const add = adds[p]
      rows.push({
        kind: del && add ? "change" : del ? "del" : "add",
        oldText: del ? oldLines[del.oldIndex!] : undefined,
        newText: add ? newLines[add.newIndex!] : undefined,
        oldNo: del ? del.oldIndex! + 1 : null,
        newNo: add ? add.newIndex! + 1 : null,
      })
    }
  }
  return rows
}

function SplitDiff({
  oldCode,
  newCode,
  filename,
  wrap = false,
  showGutter = true,
  variant,
  density,
  className,
  ...props
}: SplitDiffProps & SplitDiffVariantProps) {
  const rows = buildRows(splitIntoLines(oldCode), splitIntoLines(newCode))
  const added = rows.filter((row) => row.kind === "add" || row.kind === "change").length
  const removed = rows.filter((row) => row.kind === "del" || row.kind === "change").length
  const compact = density === "compact"
  const cellPad = compact ? "py-px" : "py-0.5"

  return (
    <div
      data-slot="split-diff"
      data-additions={added}
      data-removals={removed}
      className={cn(splitDiffVariants({ variant, density }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3 border-b border-border/35 px-4 py-2.5">
        <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">{filename ?? "Split diff"}</span>
        <span className="flex shrink-0 items-center gap-1">
          <Badge variant="outline" className="bg-rx-emerald/15 font-dotmatrix text-[0.65rem] tabular-nums">
            +{added}
          </Badge>
          <Badge variant="outline" className="bg-rx-rose/15 font-dotmatrix text-[0.65rem] tabular-nums">
            −{removed}
          </Badge>
        </span>
      </div>

      <div
        className="flex max-h-96 flex-col overflow-y-auto overscroll-contain sm:flex-row"
        aria-label={filename ? `Split diff for ${filename}` : "Split diff"}
      >
        <section aria-label="Before" className="min-w-0 flex-1 overflow-x-auto overscroll-contain border-b border-border/35 sm:border-r sm:border-b-0">
          <h4 className="border-b border-border/35 bg-muted/40 px-3 py-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            Before
          </h4>
          <div
            className={cn(
              "s02-list-in py-2 font-dotmatrix text-xs leading-relaxed",
              wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre",
            )}
          >
            {rows.map((row, index) => (
              <div
                key={index}
                data-kind={row.kind}
                className={cn(
                  "flex items-center gap-2 px-3 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  cellPad,
                  (row.kind === "del" || row.kind === "change") && "bg-rx-rose/10",
                )}
              >
                {showGutter ? (
                  <span aria-hidden className="w-8 shrink-0 text-right text-muted-foreground/70 tabular-nums select-none">
                    {row.oldNo ?? ""}
                  </span>
                ) : null}
                <span aria-hidden className="w-3 shrink-0 text-center select-none">
                  {row.kind === "del" || row.kind === "change" ? "−" : ""}
                </span>
                <code className={row.kind === "ctx" ? "text-muted-foreground" : "text-foreground"}>{row.oldText || " "}</code>
              </div>
            ))}
          </div>
        </section>
        <section aria-label="After" className="min-w-0 flex-1 overflow-x-auto overscroll-contain">
          <h4 className="border-b border-border/35 bg-muted/40 px-3 py-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            After
          </h4>
          <div
            className={cn(
              "s02-list-in py-2 font-dotmatrix text-xs leading-relaxed",
              wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre",
            )}
          >
            {rows.map((row, index) => (
              <div
                key={index}
                data-kind={row.kind}
                className={cn(
                  "flex items-center gap-2 px-3 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  cellPad,
                  (row.kind === "add" || row.kind === "change") && "bg-rx-emerald/10",
                )}
              >
                {showGutter ? (
                  <span aria-hidden className="w-8 shrink-0 text-right text-muted-foreground/70 tabular-nums select-none">
                    {row.newNo ?? ""}
                  </span>
                ) : null}
                <span aria-hidden className="w-3 shrink-0 text-center select-none">
                  {row.kind === "add" || row.kind === "change" ? "+" : ""}
                </span>
                <code className={row.kind === "ctx" ? "text-muted-foreground" : "text-foreground"}>{row.newText || " "}</code>
              </div>
            ))}
          </div>
        </section>
      </div>
      {rows.length === 0 ? <div className="border-t border-border/35 px-4 py-2 text-sm text-muted-foreground">No differences.</div> : null}
    </div>
  )
}

export { SplitDiff }

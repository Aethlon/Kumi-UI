import { cn } from "@kumi/utils"

import { diffViewerProVariants, type DiffViewerProVariantProps } from "./diff-viewer-pro.variants"
import type { DiffViewerProLine, DiffViewerProProps } from "./diff-viewer-pro.types"

function parseCode(code: string): DiffViewerProLine[] {
  let oldNo = 0
  let newNo = 0
  return code
    .replace(/\n$/, "")
    .split("\n")
    .filter((line) => !line.startsWith("---") && !line.startsWith("+++") && !line.startsWith("diff --git"))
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

function DiffViewerPro({
  code,
  lines,
  filename,
  wrap = false,
  showGutter = true,
  variant,
  density,
  className,
  ...props
}: DiffViewerProProps & DiffViewerProVariantProps) {
  const rows = lines ?? (code ? parseCode(code) : [])
  const added = rows.filter((r) => r.kind === "add").length
  const removed = rows.filter((r) => r.kind === "del").length
  const compact = density === "compact"

  return (
    <div data-slot="diff-viewer-pro" className={cn(diffViewerProVariants({ variant, density }), className)} {...props}>
      {filename ? (
        <div className="flex min-w-0 items-center gap-3 border-b border-border/35 px-4 py-3">
          <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">{filename}</span>
          <span className="flex shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] tabular-nums">
            <span key={`added-${added}`} className="s02-check-pop rounded bg-rx-emerald/15 px-1.5 py-0.5 text-rx-emerald">
              +{added}
            </span>
            <span key={`removed-${removed}`} className="s02-check-pop rounded bg-rx-rose/15 px-1.5 py-0.5 text-rx-rose">
              −{removed}
            </span>
          </span>
        </div>
      ) : null}

      {/* Diff scrolls internally so a 390px stage never widens the page. */}
      <div
        role="region"
        aria-label={filename ? `Diff for ${filename}` : "Diff"}
        tabIndex={0}
        className="max-h-96 overflow-auto overscroll-contain outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <pre
          className={cn(
            "s02-reveal m-0 py-2 font-dotmatrix text-xs leading-relaxed",
            wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre",
          )}
        >
          {rows.map((row, index) =>
            row.kind === "hunk" ? (
              <div
                key={index}
                className="bg-muted/60 px-3 py-1 text-muted-foreground"
              >
                {row.text}
              </div>
            ) : (
              <div
                key={index}
                data-kind={row.kind}
                className={cn(
                  "flex items-center gap-2 px-3 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/25",
                  compact ? "py-0" : "py-px",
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
                <code className={row.kind === "ctx" ? "text-muted-foreground" : "text-foreground"}>
                  {row.text || " "}
                </code>
              </div>
            ),
          )}
          {rows.length === 0 ? (
            <div className="s02-reveal px-3 py-2 text-muted-foreground">No changes.</div>
          ) : null}
        </pre>
      </div>
    </div>
  )
}

export { DiffViewerPro }

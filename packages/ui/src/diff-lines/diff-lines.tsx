import { cn } from "@kumi/utils"

import { diffLinesVariants, type DiffLinesVariantProps } from "./diff-lines.variants"
import type { DiffLinesProps } from "./diff-lines.types"

function DiffLines({
  lines,
  showGutter = true,
  wrap = false,
  selectedIndex,
  onRowClick,
  variant,
  density,
  className,
  children,
  ...props
}: DiffLinesProps & DiffLinesVariantProps) {
  const compact = density === "compact"

  return (
    <div data-slot="diff-lines" className={cn(diffLinesVariants({ variant, density }), className)} {...props}>
      <div className={cn("py-2", wrap && "whitespace-pre-wrap break-all")} aria-label="Diff lines">
        {lines.map((line, index) => {
          if (line.kind === "hunk") {
            return (
              <div
                key={index}
                data-kind="hunk"
                className={cn("bg-muted/60 px-3 text-muted-foreground", compact ? "py-px" : "py-0.5")}
              >
                {line.text}
              </div>
            )
          }
          const selected = index === selectedIndex
          return (
            <div
              key={index}
              data-kind={line.kind}
              data-selected={selected || undefined}
              aria-current={selected || undefined}
              role={onRowClick ? "button" : undefined}
              tabIndex={onRowClick ? 0 : undefined}
              onClick={onRowClick ? () => onRowClick(line, index) : undefined}
              onKeyDown={
                onRowClick
                  ? (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault()
                        onRowClick(line, index)
                      }
                    }
                  : undefined
              }
              className={cn(
                "flex items-center gap-2 px-3 leading-relaxed transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] outline-none motion-reduce:transition-none",
                compact ? "py-px" : "py-0.5",
                onRowClick &&
                  "min-h-11 cursor-pointer hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent sm:min-h-0",
                selected && "bg-brand/10 hover:bg-brand/15 focus-visible:bg-brand/15",
                line.kind === "add" && !selected && "bg-rx-emerald/10",
                line.kind === "del" && !selected && "bg-rx-rose/10",
              )}
            >
              {selected ? <span className="sr-only">selected: </span> : null}
              {showGutter ? (
                <>
                  <span aria-hidden className="w-8 shrink-0 text-right text-muted-foreground/70 tabular-nums select-none">
                    {line.oldNo ?? ""}
                  </span>
                  <span aria-hidden className="w-8 shrink-0 text-right text-muted-foreground/70 tabular-nums select-none">
                    {line.newNo ?? ""}
                  </span>
                </>
              ) : null}
              <span
                aria-hidden
                className={cn(
                  "w-3 shrink-0 text-center select-none",
                  line.kind === "add" && "rounded bg-rx-emerald/20",
                  line.kind === "del" && "rounded bg-rx-rose/20",
                )}
              >
                {line.kind === "add" ? "+" : line.kind === "del" ? "−" : ""}
              </span>
              <code className={cn("text-foreground", line.kind === "ctx" && "text-muted-foreground")}>
                {line.text || " "}
              </code>
            </div>
          )
        })}
        {lines.length === 0 ? <div className="px-3 py-2 text-muted-foreground">No lines.</div> : null}
        {children}
      </div>
    </div>
  )
}

export { DiffLines }

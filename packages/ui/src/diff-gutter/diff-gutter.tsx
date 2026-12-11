import { cn } from "@kumi/utils"

import { diffGutterVariants, type DiffGutterVariantProps } from "./diff-gutter.variants"
import type { DiffGutterEntry, DiffGutterProps } from "./diff-gutter.types"

function DiffGutter({
  entries,
  startLine = 1,
  count = 0,
  mode,
  currentLine,
  variant,
  density,
  className,
  children,
  ...props
}: DiffGutterProps & DiffGutterVariantProps) {
  const rows: DiffGutterEntry[] =
    entries ?? Array.from({ length: count }, (_, index) => ({ value: startLine + index, kind: "ctx" as const }))
  const dual = mode === "dual" || rows.some((row) => row.secondary !== undefined)
  const compact = density === "compact"

  return (
    <div
      data-slot="diff-gutter"
      aria-hidden="true"
      className={cn(diffGutterVariants({ variant, density }), className)}
      {...props}
    >
      {rows.map((row, index) => {
        const isCurrent = currentLine !== undefined && (row.value === currentLine || row.secondary === currentLine)
        return (
          <div
            key={index}
            data-kind={row.kind ?? "ctx"}
            data-current={isCurrent || undefined}
            className={cn(
              "flex items-center gap-2 leading-relaxed transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              compact ? "px-2 py-px" : "px-3 py-0.5",
              isCurrent && "bg-brand/10 text-foreground",
              row.kind === "add" && "text-rx-emerald",
              row.kind === "del" && "text-rx-rose",
            )}
          >
            {dual ? (
              <>
                <span className="w-8 shrink-0 text-right tabular-nums">{row.value ?? ""}</span>
                <span className="w-8 shrink-0 text-right tabular-nums">{row.secondary ?? ""}</span>
              </>
            ) : (
              <span className="w-8 shrink-0 text-right tabular-nums">{row.value ?? ""}</span>
            )}
          </div>
        )
      })}
      {rows.length === 0 && !children ? <div className={cn(compact ? "px-2 py-px" : "px-3 py-0.5")}>—</div> : null}
      {children}
    </div>
  )
}

export { DiffGutter }

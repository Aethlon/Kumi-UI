import { cn } from "@kumi/utils"

import { diffStatBarVariants, type DiffStatBarVariantProps } from "./diff-stat-bar.variants"
import type { DiffStatBarProps } from "./diff-stat-bar.types"

function DiffStatBar({
  additions,
  deletions,
  filesChanged,
  showCounts = true,
  label,
  variant,
  size,
  className,
  ...props
}: DiffStatBarProps & DiffStatBarVariantProps) {
  const safeAdd = Math.max(0, additions)
  const safeDel = Math.max(0, deletions)
  const total = safeAdd + safeDel
  const addPct = total > 0 ? (safeAdd / total) * 100 : 0
  const delPct = total > 0 ? (safeDel / total) * 100 : 0
  const summary = label ?? `+${safeAdd} additions, −${safeDel} deletions${filesChanged !== undefined ? `, ${filesChanged} files changed` : ""}`

  return (
    <div
      data-slot="diff-stat-bar"
      className={cn(diffStatBarVariants({ variant, size }), className)}
      {...props}
    >
      <div
        role="img"
        aria-label={summary}
        className="flex h-2 min-w-0 flex-1 items-center gap-0.5 overflow-hidden rounded-full bg-muted"
      >
        {safeAdd > 0 ? (
          <span
            data-part="additions"
            className="h-full shrink-0 rounded-full bg-rx-emerald/80 transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ width: `${addPct}%` }}
          />
        ) : null}
        {safeDel > 0 ? (
          <span
            data-part="deletions"
            className="h-full shrink-0 rounded-full bg-rx-rose/80 transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ width: `${delPct}%` }}
          />
        ) : null}
        {total === 0 ? <span className="h-full w-full" /> : null}
      </div>

      {showCounts ? (
        <span className="flex shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] tabular-nums">
          <span className="rounded bg-rx-emerald/15 px-1.5 py-0.5 text-foreground">+{safeAdd}</span>
          <span className="rounded bg-rx-rose/15 px-1.5 py-0.5 text-foreground">−{safeDel}</span>
          {filesChanged !== undefined ? (
            <span className="text-muted-foreground">
              {filesChanged} {filesChanged === 1 ? "file" : "files"}
            </span>
          ) : null}
        </span>
      ) : null}
    </div>
  )
}

export { DiffStatBar }

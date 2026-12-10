import * as React from "react"

import { cn } from "@kumi/utils"

import { diffStatBarVariants, type DiffStatBarVariantProps } from "./diff-stat-bar.variants"
import type { DiffStatBarProps } from "./diff-stat-bar.types"

function useGrowOnMount(refs: React.RefObject<HTMLElement | null>[]) {
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    refs.forEach((ref, index) => {
      const node = ref.current
      if (!node || typeof node.animate !== "function") return
      node.animate(
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        {
          duration: 420,
          delay: index * 60,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        },
      )
    })
    // One-shot entrance: never replays on data updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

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
  const addRef = React.useRef<HTMLSpanElement>(null)
  const delRef = React.useRef<HTMLSpanElement>(null)
  useGrowOnMount([addRef, delRef])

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
            ref={addRef}
            data-part="additions"
            className="h-full shrink-0 origin-left rounded-full bg-rx-emerald/80 transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ width: `${addPct}%` }}
          />
        ) : null}
        {safeDel > 0 ? (
          <span
            ref={delRef}
            data-part="deletions"
            className="h-full shrink-0 origin-left rounded-full bg-rx-rose/80 transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ width: `${delPct}%` }}
          />
        ) : null}
        {total === 0 ? <span className="h-full w-full" /> : null}
      </div>

      {showCounts ? (
        <span className="flex shrink-0 flex-wrap items-center gap-1.5 font-dotmatrix text-[0.65rem] tabular-nums">
          <span className="rounded bg-rx-emerald/15 px-1.5 py-0.5 text-foreground">
            <span
              key={safeAdd}
              className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
            >
              +{safeAdd}
            </span>
          </span>
          <span className="rounded bg-rx-rose/15 px-1.5 py-0.5 text-foreground">
            <span
              key={safeDel}
              className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
            >
              −{safeDel}
            </span>
          </span>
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

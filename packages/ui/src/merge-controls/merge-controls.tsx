import * as React from "react"
import {
  ChevronDownIcon as CaretDown,
  CheckIcon as Check,
  GitMergeIcon as GitMerge,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { mergeControlsVariants, type MergeControlsVariantProps } from "./merge-controls.variants"

export type MergeStrategy = "merge-commit" | "squash" | "rebase"

export interface MergeControlsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Card title. */
  title?: string
  /** Whether the pull request can be merged right now. */
  canMerge: boolean
  /** Reason shown when merging is blocked, e.g. "Checks are still running". */
  blockedReason?: string
  /** Checks summary shown beside the actions, e.g. "6/6 checks passing". */
  checksLabel?: string
  /** Called with the selected strategy when the merge button is pressed. */
  onMerge?: (strategy: MergeStrategy) => void
}

const STRATEGIES: { value: MergeStrategy; label: string; description: string }[] = [
  { value: "merge-commit", label: "Create a merge commit", description: "Preserve branch history" },
  { value: "squash", label: "Squash and merge", description: "One commit for the whole PR" },
  { value: "rebase", label: "Rebase and merge", description: "Linear history, fast-forward" },
]

function MergeControls({
  title = "Merge pull request",
  canMerge,
  blockedReason,
  checksLabel,
  onMerge,
  variant,
  size,
  className,
  ...props
}: MergeControlsProps & MergeControlsVariantProps) {
  const [open, setOpen] = React.useState(false)
  const [strategy, setStrategy] = React.useState<MergeStrategy>("merge-commit")
  const selected = STRATEGIES.find((entry) => entry.value === strategy) ?? STRATEGIES[0]
  const panelId = React.useId()
  const rootRef = React.useRef<HTMLDivElement>(null)

  /* Outside press closes the floating strategy menu (§5 of the overlay
     contract); toggling and Escape remain as equivalent paths. */
  React.useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [open])

  const choose = (value: MergeStrategy) => {
    setStrategy(value)
    setOpen(false)
  }

  return (
    <div
      ref={rootRef}
      data-slot="merge-controls"
      data-can-merge={canMerge ? "true" : "false"}
      className={cn(mergeControlsVariants({ variant, size }), className)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false)
      }}
      {...props}
    >
      <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
        <GitMerge size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        <span className="truncate">{title}</span>
      </p>

      <div className="relative flex items-stretch gap-2">
        <Button
          type="button"
          className="flex-1"
          disabled={!canMerge}
          onClick={() => onMerge?.(strategy)}
        >
          <GitMerge data-icon="inline-start" size={14} weight="light" aria-hidden />
          {selected.label === "Create a merge commit" ? "Merge pull request" : selected.label}
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="icon"
          disabled={!canMerge}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label="Merge options"
          onClick={() => setOpen((value) => !value)}
        >
          <CaretDown
            size={14}
            weight="light"
            aria-hidden
            className={cn("transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none", open && "rotate-180")}
          />
        </Button>

        {/* Floating surface: stays mounted so the exit tween finishes before
            it leaves interaction; data-open/data-closed drive the motion and
            `inert` removes the closed panel from tab order / AT. */}
        <div
            id={panelId}
            role="menu"
            aria-label="Merge strategy"
            data-open={open || undefined}
            data-closed={!open || undefined}
            inert={!open}
            className={cn(
              "absolute top-full right-0 z-20 mt-2 flex w-64 max-w-[calc(100vw-2rem)] flex-col gap-1 rounded-xl border border-border/35 bg-popover p-1.5 text-popover-foreground shadow-[var(--shadow-modal)] transition-[opacity,transform,visibility] duration-200 ease-[var(--ease-spring)] motion-reduce:transition-none",
              open
                ? "visible translate-y-0 scale-100 opacity-100"
                : "invisible pointer-events-none translate-y-1 scale-[0.97] opacity-0 duration-[130ms] ease-[var(--ease-exit)]",
            )}
          >
            {STRATEGIES.map((entry) => {
              const active = entry.value === strategy
              return (
                <button
                  key={entry.value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => choose(entry.value)}
                  className="flex min-h-11 w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none data-highlighted:bg-accent data-highlighted:text-accent-foreground sm:min-h-9"
                  data-highlighted={active || undefined}
                >
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center" aria-hidden>
                    {active ? <Check size={14} weight="light" /> : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-normal">{entry.label}</span>
                    <span className="block truncate text-xs font-normal text-muted-foreground">{entry.description}</span>
                  </span>
                </button>
              )
            })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-normal text-muted-foreground">
        <span>
          Strategy:{" "}
          <span key={selected.value} className="s02-pop-in inline-block text-foreground motion-reduce:animate-none">
            {selected.label}
          </span>
        </span>
        {checksLabel ? <span className="font-dotmatrix tabular-nums">{checksLabel}</span> : null}
      </div>

      {!canMerge ? (
        <p className="flex items-start gap-1.5 text-xs font-normal text-muted-foreground" role="status">
          <span aria-hidden className="mt-1 size-1.5 shrink-0 rounded-full bg-rx-amber" />
          <span>{blockedReason ?? "This pull request cannot be merged right now."}</span>
        </p>
      ) : (
        <p className="flex items-start gap-1.5 text-xs font-normal text-muted-foreground" role="status">
          <span aria-hidden className="mt-1 size-1.5 shrink-0 rounded-full bg-rx-emerald" />
          <span>Ready to merge.</span>
        </p>
      )}
    </div>
  )
}

export { MergeControls }

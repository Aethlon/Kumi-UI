import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"
import { Progress } from "../progress/progress"

import { progressNavVariants, type ProgressNavVariantProps } from "./progress-nav.variants"
import type { ProgressNavProps } from "./progress-nav.types"

/*
 * ProgressNav - a nav list with a determinate progress bar on top. The
 * percentage is explicit via `value`, or derived from the current index
 * (0% on the first item, 100% on the last). The current item carries
 * aria-current="step".
 */

const itemBase =
  "inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left font-normal outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"

function ProgressNav({
  items,
  current = 0,
  value,
  label = "Progress",
  onSelect,
  orientation = "vertical",
  size = "md",
  className,
  ...props
}: ProgressNavProps & ProgressNavVariantProps) {
  const clamped = Math.min(Math.max(current, 0), Math.max(items.length - 1, 0))
  const percent =
    value !== undefined
      ? Math.min(100, Math.max(0, Math.round(value)))
      : items.length <= 1
        ? 0
        : Math.round((clamped / (items.length - 1)) * 100)
  const currentItem = items[clamped]

  return (
    <div
      data-slot="progress-nav"
      className={cn(progressNavVariants({ orientation, size }), className)}
      {...props}
    >
      <Progress
        value={percent}
        className="w-full gap-2 [&_[data-slot=progress-indicator]]:bg-brand [&_[data-slot=progress-indicator]]:duration-500 [&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)] [&_[data-slot=progress-indicator]]:motion-reduce:transition-none"
      >
        <div className="flex w-full items-baseline justify-between gap-3">
          <span className="min-w-0 truncate text-sm font-normal text-foreground">
            {label}
            {currentItem ? (
              <span className="text-muted-foreground"> / {currentItem.label}</span>
            ) : null}
          </span>
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {String(clamped + 1).padStart(2, "0")} /{" "}
            {String(Math.max(items.length, 1)).padStart(2, "0")} - {percent}%
          </span>
        </div>
      </Progress>

      <nav aria-label="Progress" data-slot="progress-nav-nav">
        <ol
          data-slot="progress-nav-list"
          className={cn(
            "flex",
            orientation === "vertical" ? "flex-col gap-0.5" : "flex-row flex-wrap gap-1",
          )}
        >
          {items.map((item, index) => {
            const isCurrent = index === clamped
            const complete = item.complete ?? index < clamped
            const disabled = item.disabled === true
            const clickable = !disabled && (item.href !== undefined || onSelect !== undefined)
            const classes = cn(
              itemBase,
              orientation === "vertical" ? "w-full" : "shrink-0",
              isCurrent
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
              disabled && "pointer-events-none opacity-50",
            )
            const content = (
              <>
                <span
                  aria-hidden
                  className={cn(
                    "inline-flex size-5 shrink-0 items-center justify-center rounded-full border font-dotmatrix text-[0.65rem] transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none tabular-nums",
                    complete
                      ? "border-rx-emerald/60 bg-rx-emerald/10 text-rx-emerald"
                      : isCurrent
                        ? "scale-110 border-brand/70 bg-card text-foreground"
                        : "border-border/35 text-muted-foreground/60",
                  )}
                >
                  {complete ? (
                    <CheckIcon className="size-3" />
                  ) : (
                    String(index + 1).padStart(2, "0")
                  )}
                </span>
                {complete ? <span className="sr-only">complete,</span> : null}
                {isCurrent ? <span className="sr-only">current step,</span> : null}
                <span className="flex min-w-0 flex-col">
                  <span className="truncate leading-tight">{item.label}</span>
                  {item.description && orientation === "vertical" ? (
                    <span className="truncate text-xs leading-tight text-muted-foreground">
                      {item.description}
                    </span>
                  ) : null}
                </span>
              </>
            )

            return (
              <li key={item.id} className={orientation === "horizontal" ? "shrink-0" : undefined}>
                {clickable && item.href !== undefined ? (
                  <a
                    href={item.href}
                    data-slot="progress-nav-item"
                    data-state={isCurrent ? "current" : complete ? "complete" : "upcoming"}
                    aria-current={isCurrent ? "step" : undefined}
                    className={classes}
                    onClick={() => onSelect?.(index, item)}
                  >
                    {content}
                  </a>
                ) : clickable ? (
                  <button
                    type="button"
                    data-slot="progress-nav-item"
                    data-state={isCurrent ? "current" : complete ? "complete" : "upcoming"}
                    aria-current={isCurrent ? "step" : undefined}
                    className={classes}
                    onClick={() => onSelect?.(index, item)}
                  >
                    {content}
                  </button>
                ) : (
                  <span
                    data-slot="progress-nav-item"
                    data-state={isCurrent ? "current" : complete ? "complete" : "upcoming"}
                    aria-current={isCurrent ? "step" : undefined}
                    aria-disabled={disabled || undefined}
                    role={disabled ? "img" : undefined}
                    aria-label={disabled ? item.label + ", unavailable" : undefined}
                    className={classes}
                  >
                    {content}
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </div>
  )
}

export { ProgressNav }

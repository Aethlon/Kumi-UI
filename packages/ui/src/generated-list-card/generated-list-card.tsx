import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  CheckIcon as Check,
  CopySimpleIcon as CopySimple,
  SparkleIcon as Sparkle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import {
  generatedListCardRowVariants,
  generatedListCardToneVariants,
  generatedListCardVariants,
  type GeneratedListCardVariantProps,
} from "./generated-list-card.variants"
import type { GeneratedListCardProps, GeneratedListItem } from "./generated-list-card.types"

function GeneratedListCard({
  className,
  variant,
  size,
  title = "Generated list",
  badgeLabel = "Generated",
  tone = "sky",
  items,
  checkedIds,
  defaultCheckedIds,
  onCheckedChange,
  onCopyAll,
  onRegenerate,
  copied,
  showCopyAll = true,
  showRegenerate,
  model,
  tokens,
  latencyMs,
  generation,
  footerMeta,
  emptyLabel = "No items generated yet.",
  cycleKey,
  disabled = false,
  ...props
}: GeneratedListCardProps & GeneratedListCardVariantProps) {
  const [uncontrolledChecked, setUncontrolledChecked] = React.useState<string[]>(() => [
    ...(defaultCheckedIds ?? []),
  ])
  const [uncontrolledCopied, setUncontrolledCopied] = React.useState(false)
  const copyTimer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => {
    return () => {
      if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
    }
  }, [])

  const activeCheckedIds = checkedIds ?? uncontrolledChecked
  const checkedSet = React.useMemo(() => new Set(activeCheckedIds), [activeCheckedIds])
  const checkedItems = items.filter((item) => checkedSet.has(item.id))
  const isCopied = copied ?? uncontrolledCopied

  function handleCheckedChange(item: GeneratedListItem, checked: boolean) {
    const next = checked
      ? Array.from(new Set([...activeCheckedIds, item.id]))
      : activeCheckedIds.filter((id) => id !== item.id)
    /* Controlled callers own the state; uncontrolled cards track it. */
    if (checkedIds === undefined) setUncontrolledChecked(next)
    onCheckedChange?.(item, checked, next)
  }

  function handleCopyAll() {
    const source = checkedItems.length > 0 ? checkedItems : items
    const labels = source.map((item) => item.label)
    if (onCopyAll) {
      onCopyAll(labels)
    } else if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      /* Clipboard is best-effort in non-secure contexts; never throw. */
      void navigator.clipboard.writeText(labels.join("\n")).catch(() => undefined)
    }
    if (copied === undefined) {
      setUncontrolledCopied(true)
      if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setUncontrolledCopied(false), 1800)
    }
  }

  const metaSegments: string[] = []
  if (generation !== undefined) metaSegments.push(`RUN ${generation}`)
  if (model) metaSegments.push(model.toUpperCase())
  if (tokens !== undefined) metaSegments.push(`${tokens} TOKENS`)
  if (latencyMs !== undefined) {
    metaSegments.push(typeof latencyMs === "number" ? `${latencyMs}MS` : latencyMs.toUpperCase())
  }
  const meta =
    footerMeta ?? (metaSegments.length > 0 ? metaSegments.join(" · ") : `${checkedItems.length} SELECTED`)

  const listKey = cycleKey ?? generation ?? items.map((item) => item.id).join(",")

  return (
    <article
      data-slot="generated-list-card"
      aria-label={title}
      className={cn(generatedListCardVariants({ variant, size }), className)}
      {...props}
    >
      <header className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                "border-border/35 font-dotmatrix text-[0.65rem] uppercase",
                generatedListCardToneVariants({ tone }),
              )}
            >
              <Sparkle size={16} weight="light" aria-hidden />
              {badgeLabel}
            </Badge>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {items.length} ITEMS
            </span>
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm font-normal break-words text-foreground">{title}</p>
        </div>
        <span className="shrink-0 text-right font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {checkedItems.length}/{items.length}
          <span className="block uppercase">Selected</span>
        </span>
      </header>

      {items.length > 0 ? (
        /* s02-list-in staggers children with CSS animation delays; remounting
           via `key` (cycleKey) replays the entrance on regenerate. The token
           choreography collapses the stagger under prefers-reduced-motion. */
        <ul
          key={String(listKey)}
          aria-label="Generated items"
          className="s02-list-in grid gap-2 motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100"
        >
          {items.map((item) => {
            const checked = checkedSet.has(item.id)
            return (
              <li
                key={item.id}
                data-generated-item={item.id}
                data-checked={checked || undefined}
                className={generatedListCardRowVariants({ checked })}
              >
                <Checkbox
                  checked={checked}
                  disabled={disabled}
                  aria-label={`Select ${item.label}`}
                  onCheckedChange={(next) => handleCheckedChange(item, next === true)}
                  className="shrink-0"
                />
                <span
                  className={cn(
                    "min-w-0 flex-1 truncate text-sm font-normal transition-colors duration-150 ease-[var(--ease-snappy)]",
                    checked ? "text-muted-foreground" : "text-foreground",
                  )}
                >
                  {item.label}
                </span>
                {item.detail ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums uppercase">
                    {item.detail}
                  </span>
                ) : null}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="rounded-lg border border-dashed border-border/35 px-3 py-4 text-center text-sm font-normal text-muted-foreground">
          {emptyLabel}
        </p>
      )}

      <footer className="flex flex-wrap items-center gap-2 border-t border-border/35 pt-3">
        <p className="min-w-0 flex-1 font-dotmatrix text-[0.65rem] break-words text-muted-foreground uppercase tabular-nums">
          {meta}
        </p>
        <span aria-live="polite" className="sr-only">
          {checkedItems.length} of {items.length} items selected
        </span>
        {showRegenerate || onRegenerate ? (
          <Button type="button" size="sm" variant="ghost" className="min-h-11" disabled={disabled} onClick={onRegenerate}>
            <ArrowClockwise size={16} weight="light" aria-hidden />
            Regenerate
          </Button>
        ) : null}
        {showCopyAll ? (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={disabled || items.length === 0}
            onClick={handleCopyAll}
            className="min-h-11"
          >
            {isCopied ? (
              <Check size={16} weight="light" aria-hidden />
            ) : (
              <CopySimple size={16} weight="light" aria-hidden />
            )}
            {isCopied ? "Copied" : "Copy all"}
          </Button>
        ) : null}
      </footer>
    </article>
  )
}

export { GeneratedListCard }

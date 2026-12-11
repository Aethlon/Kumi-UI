import * as React from "react"
import { ArrowClockwiseIcon as ArrowClockwise, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { promptHistoryListVariants, type PromptHistoryListVariantProps } from "./prompt-history-list.variants"
import type { PromptHistoryListProps } from "./prompt-history-list.types"

function PromptHistoryList({
  items = [],
  label,
  emptyLabel = "No prompts yet. Anything you send will appear here.",
  onReuse,
  onRemove,
  variant,
  size,
  className,
  children,
  ...props
}: PromptHistoryListProps & PromptHistoryListVariantProps) {
  return (
    <div
      data-slot="prompt-history-list"
      data-count={items.length}
      className={cn("flex w-full min-w-0 flex-col gap-2", className)}
      {...props}
    >
      {label ? (
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-normal text-muted-foreground">{label}</p>
          <span
            key={items.length}
            className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {items.length} {items.length === 1 ? "PROMPT" : "PROMPTS"}
          </span>
        </div>
      ) : null}

      {items.length === 0 ? (
        <p
          data-slot="prompt-history-empty"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground"
        >
          {emptyLabel}
        </p>
      ) : (
        <ul className="s02-list-in flex flex-col gap-1.5">
          {items.map((item) => (
            <li key={item.id} data-slot="prompt-history-row" className="flex min-w-0 items-stretch gap-1.5">
              <button
                type="button"
                data-slot="prompt-history-reuse"
                aria-label={`Reuse prompt: ${item.text}`}
                onClick={() => onReuse?.(item)}
                className={cn(promptHistoryListVariants({ variant, size }), "min-w-0 flex-1")}
              >
                <ArrowClockwise size={14} weight="light" aria-hidden className="shrink-0 text-brand" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span data-slot="prompt-history-text" className="truncate text-sm font-normal text-foreground">
                    {item.text}
                  </span>
                  {item.source ? (
                    <span className="truncate text-xs font-normal text-muted-foreground">{item.source}</span>
                  ) : null}
                </span>
                {item.meta ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {item.meta}
                  </span>
                ) : null}
              </button>

              {onRemove ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  data-slot="prompt-history-remove"
                  aria-label={`Remove from history: ${item.text}`}
                  onClick={() => onRemove(item)}
                  className="min-h-11 shrink-0 self-center text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] hover:text-foreground sm:min-h-7"
                >
                  <X size={14} weight="light" aria-hidden />
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      )}

      {children}
    </div>
  )
}

export { PromptHistoryList }

import { BookmarkSimpleIcon as BookmarkSimple, TrashIcon as Trash } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { savedPromptsVariants, type SavedPromptsVariantProps } from "./saved-prompts.variants"
import type { SavedPromptsProps } from "./saved-prompts.types"

function SavedPrompts({
  items = [],
  label = "Saved prompts",
  emptyLabel = "No saved prompts yet. Save a prompt you reuse often.",
  onUse,
  onRemove,
  variant,
  size,
  className,
  children,
  ...props
}: SavedPromptsProps & SavedPromptsVariantProps) {
  return (
    <div data-slot="saved-prompts" className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
          <BookmarkSimple size={14} weight="light" aria-hidden className="text-brand" />
          {label}
        </p>
        <Badge variant="outline" className="font-dotmatrix text-[0.65rem] tabular-nums">
          <span key={items.length} className="s02-check-pop inline-block">
            {items.length} SAVED
          </span>
        </Badge>
      </div>

      {items.length === 0 ? (
        <p
          data-slot="saved-prompts-empty"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground"
        >
          {emptyLabel}
        </p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {items.map((item) => (
            <li key={item.id} data-slot="saved-prompt-row" className="s02-reveal flex min-w-0 items-stretch gap-1.5">
              <button
                type="button"
                data-slot="saved-prompt-use"
                aria-label={`Use saved prompt: ${item.text}`}
                onClick={() => onUse?.(item)}
                className={cn(savedPromptsVariants({ variant, size }), "min-w-0 flex-1")}
              >
                <span className="flex min-w-0 flex-1 flex-col">
                  <span data-slot="saved-prompt-text" className="truncate text-sm font-normal text-foreground">
                    {item.text}
                  </span>
                  {item.note ? (
                    <span className="truncate text-xs font-normal text-muted-foreground">{item.note}</span>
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
                  data-slot="saved-prompt-remove"
                  aria-label={`Remove saved prompt: ${item.text}`}
                  onClick={() => onRemove(item)}
                  className="min-h-11 min-w-11 shrink-0 self-center text-muted-foreground transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] hover:text-foreground active:scale-[0.98] motion-reduce:transition-none sm:min-h-7 sm:min-w-7"
                >
                  <Trash size={14} weight="light" aria-hidden />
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

export { SavedPrompts }

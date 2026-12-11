import * as React from "react"
import { InboxIcon as Tray } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { promptLibraryRowVariants, type PromptLibraryRowVariantProps } from "./prompt-library-row.variants"
import type { PromptLibraryRowProps } from "./prompt-library-row.types"

function PromptLibraryRow({
  items = [],
  label,
  onSelect,
  variant,
  size,
  className,
  children,
  ...props
}: PromptLibraryRowProps & PromptLibraryRowVariantProps) {
  const [activeId, setActiveId] = React.useState<string | null>(null)

  function select(item: (typeof items)[number]) {
    setActiveId(item.id)
    onSelect?.(item)
  }

  return (
    <div data-slot="prompt-library-row" className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props}>
      {label ? (
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-normal text-muted-foreground">{label}</p>
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {items.length} {items.length === 1 ? "PROMPT" : "PROMPTS"}
          </span>
        </div>
      ) : null}

      {items.length === 0 ? (
        <p
          data-slot="prompt-library-empty"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground"
        >
          The prompt library is empty.
        </p>
      ) : (
        <div
          data-slot="prompt-library-strip"
          className="-mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-1 pt-0.5 pb-1"
        >
          {items.map((item) => {
            const active = activeId === item.id
            return (
              <button
                key={item.id}
                type="button"
                data-slot="prompt-library-item"
                data-active={active || undefined}
                aria-pressed={active}
                onClick={() => select(item)}
                className={cn(
                  promptLibraryRowVariants({ variant, size }),
                  active && "border-brand/50 bg-accent",
                )}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <Tray size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
                  <span className="flex shrink-0 items-center gap-1.5">
                    {active ? (
                      <>
                        <span
                          aria-hidden
                          className="size-1.5 rounded-full bg-brand animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                        />
                        <span className="sr-only">selected</span>
                      </>
                    ) : null}
                    {item.category ? (
                      <span className="shrink-0 font-dotmatrix text-[0.6rem] tracking-wider text-muted-foreground uppercase">
                        {item.category}
                      </span>
                    ) : null}
                  </span>
                </span>
                <span data-slot="prompt-library-label" className="text-sm font-normal text-foreground">
                  {item.label}
                </span>
                {item.description ? (
                  <span className="line-clamp-2 text-xs leading-relaxed font-normal text-muted-foreground">
                    {item.description}
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
      )}

      {children}
    </div>
  )
}

export { PromptLibraryRow }

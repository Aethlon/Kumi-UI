import * as React from "react"
import { ArrowRightIcon as ArrowRight, SparkleIcon as Sparkle } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { starterPromptsRowVariants, type StarterPromptsRowVariantProps } from "./starter-prompts-row.variants"
import type { StarterPromptsRowProps } from "./starter-prompts-row.types"

function StarterPromptsRow({
  prompts = [],
  label,
  emptyLabel = "No starter prompts yet.",
  onSelect,
  activeId: activeIdProp,
  defaultActiveId = null,
  variant,
  size,
  className,
  children,
  ...props
}: StarterPromptsRowProps & StarterPromptsRowVariantProps) {
  const [internalActiveId, setInternalActiveId] = React.useState<string | null>(
    defaultActiveId,
  )
  const activeId = activeIdProp ?? internalActiveId

  function select(prompt: (typeof prompts)[number]) {
    if (activeIdProp === undefined) setInternalActiveId(prompt.id)
    onSelect?.(prompt)
  }

  return (
    <div
      data-slot="starter-prompts-row"
      data-active-id={activeId ?? undefined}
      className={cn("flex w-full min-w-0 flex-col gap-2.5", className)}
      {...props}
    >
      {label ? (
        <p className="text-xs font-normal text-muted-foreground">{label}</p>
      ) : null}

      {prompts.length === 0 ? (
        <p
          data-slot="starter-prompts-empty"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground"
        >
          {emptyLabel}
        </p>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2">
          {prompts.map((prompt) => {
            const active = activeId === prompt.id
            return (
              <button
                key={prompt.id}
                type="button"
                data-slot="starter-prompt"
                aria-pressed={active}
                onClick={() => select(prompt)}
                className={cn(starterPromptsRowVariants({ variant, size }), active && "bg-accent")}
              >
                <span className="flex w-full items-start justify-between gap-2">
                  <Sparkle size={16} weight="light" aria-hidden className="mt-0.5 shrink-0 text-brand" />
                  <ArrowRight
                    size={14}
                    weight="light"
                    aria-hidden
                    className={cn(
                      "shrink-0 text-muted-foreground opacity-0 transition-opacity duration-200 ease-[var(--ease-snappy)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none",
                      active && "text-brand opacity-100",
                    )}
                  />
                </span>
                <span
                  data-slot="starter-prompt-title"
                  className="text-sm font-normal text-foreground"
                >
                  {prompt.title}
                </span>
                {prompt.description ? (
                  <span className="text-xs leading-relaxed font-normal text-muted-foreground">
                    {prompt.description}
                  </span>
                ) : null}
                {prompt.meta ? (
                  <span className="mt-auto pt-1 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {prompt.meta}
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

export { StarterPromptsRow }

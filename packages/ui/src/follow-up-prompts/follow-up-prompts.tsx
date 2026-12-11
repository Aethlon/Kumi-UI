import * as React from "react"
import { SparkleIcon as Sparkle } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { followUpPromptsVariants, type FollowUpPromptsVariantProps } from "./follow-up-prompts.variants"
import type { FollowUpPromptsProps } from "./follow-up-prompts.types"

function FollowUpPrompts({
  prompts = [],
  label,
  labelVisuallyHidden = false,
  maxVisible = 4,
  onSelect,
  variant,
  size,
  className,
  children,
  ...props
}: FollowUpPromptsProps & FollowUpPromptsVariantProps) {
  const [activeId, setActiveId] = React.useState<string | null>(null)
  const [expanded, setExpanded] = React.useState(false)

  const overflow = maxVisible > 0 ? Math.max(0, prompts.length - maxVisible) : 0
  const primary = overflow === 0 ? prompts : prompts.slice(0, maxVisible)
  const overflowPrompts = overflow === 0 ? [] : prompts.slice(maxVisible)

  function renderChip(prompt: (typeof prompts)[number]) {
    const active = activeId === prompt.id
    return (
      <button
        key={prompt.id}
        type="button"
        data-slot="follow-up-prompt"
        aria-pressed={active}
        onClick={() => select(prompt)}
        className={cn(followUpPromptsVariants({ variant, size }), active && "bg-accent text-foreground")}
      >
        <Sparkle size={14} weight="light" aria-hidden className="shrink-0 text-brand" />
        <span className="min-w-0 truncate">{prompt.label}</span>
        {prompt.hint ? (
          <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums sm:inline">
            {prompt.hint}
          </span>
        ) : null}
      </button>
    )
  }

  if (prompts.length === 0 && !children) return null

  function select(prompt: (typeof prompts)[number]) {
    setActiveId(prompt.id)
    onSelect?.(prompt)
  }

  return (
    <div data-slot="follow-up-prompts" className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props}>
      {label ? (
        <p
          className={cn(
            "text-xs font-normal text-muted-foreground",
            labelVisuallyHidden && "sr-only",
          )}
        >
          {label}
        </p>
      ) : null}

      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-1.5">
          {primary.map(renderChip)}

          {overflow > 0 ? (
            <button
              type="button"
              data-slot="follow-up-prompts-toggle"
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
              className={cn(followUpPromptsVariants({ variant, size }), "text-muted-foreground")}
            >
              <span className="font-dotmatrix text-[0.7rem] tabular-nums">
                {expanded ? "LESS" : `+${overflow} MORE`}
              </span>
            </button>
          ) : null}
        </div>

        {overflowPrompts.length > 0 ? (
          <div
            data-slot="follow-up-prompts-overflow"
            data-state={expanded ? "open" : "closed"}
            data-open={expanded || undefined}
            aria-hidden={!expanded || undefined}
            inert={!expanded}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              expanded ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                {overflowPrompts.map(renderChip)}
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {children}
    </div>
  )
}

export { FollowUpPrompts }

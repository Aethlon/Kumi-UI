import type * as React from "react"
import { GitCommitIcon as GitCommit, SealCheckIcon as SealCheck } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { commitCardVariants, type CommitCardVariantProps } from "./commit-card.variants"
import type { CommitCardProps } from "./commit-card.types"

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function CommitCard({
  sha,
  message,
  author,
  date,
  additions,
  deletions,
  verified = false,
  onSelect,
  onClick,
  variant,
  density,
  className,
  ...props
}: CommitCardProps & CommitCardVariantProps) {
  const interactive = Boolean(onSelect || onClick)

  const body = (
    <>
      <span className="flex min-w-0 flex-1 items-start gap-2.5">
        <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-muted/70 text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)]">
          <GitCommit size={16} weight="light" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-normal text-foreground">{message}</span>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
            <span>{sha}</span>
            {author ? <span>{author}</span> : null}
            {date ? <span>{date}</span> : null}
            {additions !== undefined || deletions !== undefined ? (
              <span className="tabular-nums">
                +{additions ?? 0} −{deletions ?? 0}
              </span>
            ) : null}
          </span>
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-1.5">
        {verified ? (
          <span className="inline-flex items-center gap-1 rounded bg-rx-emerald/15 px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-foreground">
            <SealCheck size={12} weight="light" aria-hidden className="s02-check-pop text-rx-emerald" />
            verified
          </span>
        ) : null}
        {author ? (
          <span
            aria-hidden
            className="grid size-7 place-items-center rounded-full bg-muted font-dotmatrix text-[0.65rem] text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)]"
          >
            {initials(author)}
          </span>
        ) : null}
      </span>
    </>
  )

  const classes = cn(commitCardVariants({ variant, density }), className)

  if (interactive) {
    return (
      <button
        type="button"
        data-slot="commit-card"
        data-interactive="true"
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        onClick={(event) => {
          onClick?.(event as unknown as React.MouseEvent<HTMLDivElement>)
          onSelect?.(sha)
        }}
        className={cn(
          classes,
          "flex min-h-11 min-w-0 items-start gap-3 text-left transition-[background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/70 active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-px motion-reduce:transition-none",
        )}
      >
        {body}
      </button>
    )
  }

  return (
    <div data-slot="commit-card" data-interactive="false" className={cn(classes, "flex min-w-0 items-start gap-3")} onClick={onClick} {...props}>
      {body}
    </div>
  )
}

export { CommitCard }

import { ArrowUpRightIcon as ArrowUpRight, PackageIcon as Package } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import { releaseCardVariants, type ReleaseCardVariantProps } from "./release-card.variants"
import type { ReleaseCardProps, ReleaseChannel, ReleaseStatus } from "./release-card.types"

const CHANNEL_WORD: Record<ReleaseChannel, string> = {
  stable: "Stable",
  beta: "Beta",
  nightly: "Nightly",
}

const STATUS_WORD: Record<ReleaseStatus, string> = {
  latest: "Latest",
  outdated: "Outdated",
  draft: "Draft",
}

const STATUS_BADGE_CLASS: Record<ReleaseStatus, string> = {
  latest: "bg-rx-emerald/10 text-rx-emerald",
  outdated: "",
  draft: "bg-rx-amber/10 text-rx-amber",
}

function ReleaseCard({
  className,
  variant = "default",
  size = "md",
  title = "Release",
  version,
  channel = "stable",
  status = "latest",
  releasedAt,
  highlights = [],
  notesHref,
  notesLabel = "Release notes",
  children,
  ...props
}: ReleaseCardProps & ReleaseCardVariantProps) {
  return (
    <div
      data-slot="release-card"
      data-channel={channel}
      data-status={status}
      className={cn(releaseCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground"
          >
            <Package size={16} weight="light" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-sm text-foreground">{title}</span>
            <span className="flex min-w-0 flex-wrap items-center gap-x-1.5">
              <span
                key={version}
                className="inline-block font-dotmatrix text-sm text-foreground tabular-nums [animation:s02-item-in_240ms_var(--ease-snappy)_both]"
              >
                {version}
              </span>
              {releasedAt ? (
                <span className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  · {releasedAt}
                </span>
              ) : null}
            </span>
          </span>
        </div>
        <span className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
          <Badge
            variant="outline"
            className="font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)]"
          >
            {CHANNEL_WORD[channel]}
          </Badge>
          <Badge
            variant="outline"
            className={cn(
              "inline-flex items-center gap-1 font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)]",
              STATUS_BADGE_CLASS[status],
            )}
          >
            <span
              aria-hidden
              className={cn(
                "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                status === "latest"
                  ? "bg-rx-emerald"
                  : status === "draft"
                    ? "bg-rx-amber"
                    : "bg-muted-foreground/60",
              )}
            />
            {STATUS_WORD[status]}
          </Badge>
        </span>
      </div>

      {highlights.length > 0 ? (
        <ul className="s02-list-in flex flex-col gap-1.5">
          {highlights.map((highlight, index) => (
            <li key={`${highlight}-${index}`} className="flex min-w-0 items-start gap-2 text-sm text-muted-foreground">
              <span aria-hidden className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-muted-foreground/60" />
              <span className="min-w-0 flex-1">{highlight}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {notesHref ? (
        <div className="flex">
          <a
            href={notesHref}
            className="group inline-flex shrink-0 items-center gap-1 text-sm font-normal text-foreground underline-offset-4 transition-[color,transform] duration-150 ease-[var(--ease-snappy)] hover:text-muted-foreground hover:underline focus-visible:rounded-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:translate-y-px max-sm:min-h-11"
          >
            {notesLabel}
            <ArrowUpRight
              size={14}
              weight="light"
              aria-hidden="true"
              className="transition-transform duration-150 ease-[var(--ease-snappy)] group-hover:translate-x-0.5"
            />
          </a>
        </div>
      ) : null}

      {children}
    </div>
  )
}

export { ReleaseCard }

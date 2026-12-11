import * as React from "react"

import { cn } from "@kumi/utils"

/* Timeline — data-active/running use brand; data-complete is graphite.
   The rail (::after) runs through the TimelineMarker centers: pl-6 (24px) + half of size-3.5 (7px) = 31px, so after:left is 30.5px for the 1px line. */

function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn(
        "relative pl-6 s02-list-in",
        "after:absolute after:top-2 after:bottom-2 after:left-[30.5px] after:w-px",
        "after:bg-[linear-gradient(to_bottom,transparent,var(--border)_14%,var(--border)_86%,transparent)]",
        className
      )}
      {...props}
    />
  )
}

function TimelineItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="timeline-item"
      className={cn(
        "group/item relative flex gap-4 pb-7 last:pb-0",
        className
      )}
      {...props}
    />
  )
}

function TimelineMarker({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="timeline-marker"
      className={cn(
        "relative z-10 mt-1.5 flex size-3.5 shrink-0 items-center justify-center rounded-full border border-foreground/30 bg-background transition-[transform,background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover/item:scale-110 group-focus-within/item:scale-110 motion-reduce:transition-none motion-reduce:transform-none",
        "data-active:border-brand data-active:bg-brand data-active:shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand)_14%,transparent)]",
        "data-running:border-brand data-running:bg-brand data-running:s02-breathe",
        "data-complete:border-transparent data-complete:bg-foreground/20",
        className
      )}
      {...props}
    />
  )
}

function TimelineIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="timeline-icon"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full bg-card text-muted-foreground shadow-[var(--shadow-surface)] transition-[transform,color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover/item:scale-105 group-hover/item:text-foreground group-focus-within/item:scale-105 group-focus-within/item:text-foreground motion-reduce:transition-none motion-reduce:transform-none",
        className
      )}
      {...props}
    />
  )
}

function TimelineContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-content"
      className={cn("flex min-w-0 flex-col gap-1", className)}
      {...props}
    />
  )
}

function TimelineTime({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="timeline-time"
      className={cn(
        "font-dotmatrix text-xs text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover/item:text-foreground group-focus-within/item:text-foreground motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function TimelineTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="timeline-title"
      className={cn(
        "text-sm font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover/item:text-foreground group-focus-within/item:text-foreground motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function TimelineDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="timeline-description"
      className={cn("text-sm font-normal text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineIcon,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
}

import * as React from "react"

import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import type { LayoutCardProps, LayoutPattern } from "./layout-card.types"
import {
  layoutCardVariants,
  layoutCardWireframeVariants,
  type LayoutCardVariantProps,
  type LayoutCardWireframeVariantProps,
} from "./layout-card.variants"

const PATTERN_BREAKPOINTS: Record<LayoutPattern, string> = {
  "hero-left": "DESKTOP · ≥1024",
  "hero-center": "DESKTOP · ≥1024",
  split: "TABLET · ≥768",
  grid: "RESPONSIVE · 320–1440",
}

function WireframeBlock({
  tone,
  block,
  className,
}: {
  tone?: LayoutCardWireframeVariantProps["tone"]
  block: string
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      data-block={block}
      className={cn(layoutCardWireframeVariants({ tone }), className)}
    />
  )
}

function Wireframe({
  pattern,
  name,
  size,
}: {
  pattern: LayoutPattern
  name: string
  size?: LayoutCardVariantProps["size"]
}) {
  const frameClassName = cn(
    "flex flex-col gap-1.5 rounded-lg border border-border/35 bg-muted/30 p-2",
    size === "sm" ? "h-24 sm:h-28" : "h-32 sm:h-40",
  )

  let body: React.ReactNode = null

  if (pattern === "hero-center") {
    body = (
      <>
        <WireframeBlock tone="accent" block="nav" className="h-2 w-full shrink-0" />
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-1.5 px-3">
          <WireframeBlock tone="accent" block="eyebrow" className="h-2 w-1/4 rounded-full" />
          <WireframeBlock tone="accent" block="title" className="h-2.5 w-3/5" />
          <WireframeBlock block="text" className="h-1.5 w-4/5" />
          <WireframeBlock tone="accent" block="action" className="mt-1 h-2.5 w-1/5 rounded-full" />
        </div>
        <WireframeBlock tone="accent" block="media" className="h-9 w-full shrink-0 sm:h-11" />
      </>
    )
  } else if (pattern === "split") {
    body = (
      <>
        <WireframeBlock tone="accent" block="nav" className="h-2 w-full shrink-0" />
        <div className="flex min-h-0 flex-1 gap-1.5">
          <WireframeBlock tone="accent" block="panel" className="min-h-0 flex-1" />
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
            <WireframeBlock tone="accent" block="title" className="h-2.5 w-3/4" />
            <WireframeBlock block="text" className="h-1.5 w-full" />
            <WireframeBlock block="text" className="h-1.5 w-2/3" />
            <WireframeBlock block="panel" className="mt-1 h-4 w-full sm:h-5" />
          </div>
        </div>
      </>
    )
  } else if (pattern === "grid") {
    body = (
      <>
        <WireframeBlock tone="accent" block="nav" className="h-2 w-full shrink-0" />
        <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-1.5">
          <WireframeBlock tone="accent" block="cell" className="min-h-0" />
          <WireframeBlock block="cell" className="min-h-0" />
          <WireframeBlock block="cell" className="min-h-0" />
          <WireframeBlock block="cell" className="min-h-0" />
          <WireframeBlock block="cell" className="min-h-0" />
          <WireframeBlock block="cell" className="min-h-0" />
        </div>
      </>
    )
  } else {
    body = (
      <>
        <WireframeBlock tone="accent" block="nav" className="h-2 w-full shrink-0" />
        <div className="flex min-h-0 flex-1 gap-1.5">
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
            <WireframeBlock tone="accent" block="title" className="h-2.5 w-4/5" />
            <WireframeBlock block="text" className="h-1.5 w-full" />
            <WireframeBlock block="text" className="h-1.5 w-3/5" />
            <WireframeBlock block="action" className="mt-1 h-2.5 w-1/3 rounded-full" />
          </div>
          <WireframeBlock tone="accent" block="media" className="min-h-0 flex-1" />
        </div>
      </>
    )
  }

  return (
    <div
      data-slot="layout-card-wireframe"
      data-pattern={pattern}
      role="img"
      aria-label={`${name} layout preview`}
      className={frameClassName}
    >
      {body}
    </div>
  )
}

function LayoutCard({
  name,
  description,
  pattern = "hero-left",
  breakpoint,
  selected,
  defaultSelected = false,
  onSelect,
  disabled = false,
  variant,
  size,
  className,
}: LayoutCardProps & LayoutCardVariantProps) {
  const [internalSelected, setInternalSelected] = React.useState(defaultSelected)
  const isSelected = selected ?? internalSelected
  const breakpointLabel = breakpoint ?? PATTERN_BREAKPOINTS[pattern]

  function handleSelect() {
    if (disabled) return
    if (selected === undefined) setInternalSelected(!isSelected)
    onSelect?.(pattern)
  }

  return (
    <article
      data-slot="layout-card"
      data-pattern={pattern}
      data-selected={isSelected}
      data-disabled={disabled}
      className={cn(layoutCardVariants({ variant, size }), className)}
    >
      <Wireframe pattern={pattern} name={name} size={size} />
      <div className="flex min-w-0 flex-col gap-0.5">
        <h3 className="truncate text-sm font-normal text-foreground">{name}</h3>
        {description ? (
          <p className="line-clamp-2 text-xs font-normal text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        {breakpointLabel ? (
          <Badge
            variant="outline"
            className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase"
          >
            {breakpointLabel}
          </Badge>
        ) : (
          <span />
        )}
        <Button
          type="button"
          size="sm"
          variant={isSelected ? "default" : "secondary"}
          aria-pressed={isSelected}
          aria-label={isSelected ? `${name} layout selected` : `Select ${name} layout`}
          disabled={disabled}
          onClick={handleSelect}
          className="min-h-11 flex-1 sm:min-h-7 sm:flex-none"
        >
          <span
            key={String(isSelected)}
            className="s02-pop-in inline-flex items-center gap-1.5 motion-reduce:animate-none"
          >
            {isSelected ? <CheckIcon className="size-3.5" /> : null}
            {isSelected ? "Selected" : "Select"}
          </span>
        </Button>
      </div>
    </article>
  )
}

export { LayoutCard }

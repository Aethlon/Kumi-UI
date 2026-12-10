import * as React from "react"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"

import { contentFrameVariants, type ContentFrameVariantProps } from "./content-frame.variants"
import type { ContentFrameProps, ContentFrameWidth } from "./content-frame.types"

const WIDTH_CLASSES: Record<ContentFrameWidth, string> = {
  narrow: "max-w-xl",
  prose: "max-w-2xl",
  wide: "max-w-4xl",
  full: "max-w-none",
}

function ContentFrame({
  eyebrow,
  title,
  description,
  meta,
  actions,
  footer,
  width = "prose",
  collapsible = false,
  expanded: expandedProp,
  defaultExpanded = true,
  onExpandedChange,
  variant,
  size,
  className,
  children,
  ...props
}: ContentFrameProps & ContentFrameVariantProps) {
  const titleId = React.useId()
  const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded)
  const expanded = expandedProp !== undefined ? expandedProp : internalExpanded
  const showBody = !collapsible || expanded

  function toggle() {
    const next = !expanded
    if (expandedProp === undefined) setInternalExpanded(next)
    onExpandedChange?.(next)
  }

  const showHeader = Boolean(eyebrow || meta || title || description || actions)

  return (
    <section
      data-slot="content-frame"
      data-width={width}
      data-state={expanded ? "expanded" : "collapsed"}
      aria-labelledby={title ? titleId : undefined}
      className={cn(contentFrameVariants({ variant, size }), WIDTH_CLASSES[width], className)}
      {...props}
    >
      {showHeader ? (
        <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-2">
            {eyebrow ? (
              <span className="flex items-center gap-2">
                <Badge variant="outline" className="font-dotmatrix uppercase">
                  {eyebrow}
                </Badge>
                {meta ? (
                  <span className="font-dotmatrix text-xs text-muted-foreground">{meta}</span>
                ) : null}
              </span>
            ) : meta ? (
              <span className="font-dotmatrix text-xs text-muted-foreground">{meta}</span>
            ) : null}
            {title ? (
              <h2
                id={titleId}
                className="text-xl font-semibold tracking-tight text-foreground text-balance"
              >
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="text-sm font-normal text-muted-foreground text-pretty">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}
      {showBody && children ? (
        <div data-slot="content-frame-body" className={cn(showHeader && "mt-4")}>
          {children}
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {collapsible ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            aria-expanded={expanded}
            onClick={toggle}
            className="focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {expanded ? "Read less" : "Read more"}
          </Button>
        ) : null}
        {footer}
      </div>
    </section>
  )
}

export { ContentFrame }

import * as React from "react"

import { cn } from "@kumi/utils"

import { inlineGroupVariants, type InlineGroupVariantProps } from "./inline-group.variants"
import type { InlineGroupProps, InlineGroupSeparator } from "./inline-group.types"

function SeparatorGlyph({ separator }: { separator: InlineGroupSeparator }) {
  const shared =
    "shrink-0 transition-[background-color,color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"

  if (separator === "pipe") {
    return (
      <span
        aria-hidden
        data-slot="inline-group-separator"
        className={`${shared} h-3.5 w-px bg-border/60`}
      />
    )
  }
  if (separator === "dot") {
    return (
      <span
        aria-hidden
        data-slot="inline-group-separator"
        className={`${shared} size-1 rounded-full bg-muted-foreground/60`}
      />
    )
  }
  if (separator === "slash") {
    return (
      <span
        aria-hidden
        data-slot="inline-group-separator"
        className={`${shared} font-dotmatrix text-xs text-muted-foreground/70`}
      >
        /
      </span>
    )
  }
  if (separator === "dash") {
    return (
      <span
        aria-hidden
        data-slot="inline-group-separator"
        className={`${shared} text-muted-foreground/70`}
      >
        -
      </span>
    )
  }
  return null
}

function InlineGroup({
  separator = "dot",
  label,
  align,
  gap,
  wrap,
  className,
  children,
  ...props
}: InlineGroupProps & InlineGroupVariantProps) {
  const items = React.Children.toArray(children)
  if (items.length === 0) return null

  return (
    <div
      data-slot="inline-group"
      role="group"
      aria-label={label}
      className={cn(inlineGroupVariants({ align, gap, wrap }), className)}
      {...props}
    >
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 ? <SeparatorGlyph separator={separator} /> : null}
          <span data-slot="inline-group-item" className="inline-flex min-w-0 items-center">
            {item}
          </span>
        </React.Fragment>
      ))}
    </div>
  )
}

export { InlineGroup }

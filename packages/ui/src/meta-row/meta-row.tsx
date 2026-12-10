import * as React from "react"

import { cn } from "@kumi/utils"

import {
  metaRowValueVariants,
  metaRowVariants,
  type MetaRowVariantProps,
} from "./meta-row.variants"
import type { MetaRowProps } from "./meta-row.types"

function MetaRow({
  items,
  separator = "dot",
  gap,
  className,
  children,
  ...props
}: MetaRowProps & MetaRowVariantProps) {
  if (!items && !children) return null
  if (items && items.length === 0 && !children) return null

  return (
    <dl
      data-slot="meta-row"
      className={cn(metaRowVariants({ gap }), "s02-list-in", className)}
      {...props}
    >
      {items
        ? items.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && separator !== "none" ? (
                <span
                  key={separator}
                  aria-hidden
                  data-slot="meta-row-separator"
                  className="s02-pop-in shrink-0 text-muted-foreground/70"
                >
                  {separator === "slash" ? (
                    <span className="font-dotmatrix text-xs">/</span>
                  ) : (
                    <span className="block size-1 rounded-full bg-muted-foreground/60" />
                  )}
                </span>
              ) : null}
              <div
                data-slot="meta-row-item"
                className="flex min-w-0 items-baseline gap-1.5"
              >
                <dt className="shrink-0 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                  {item.label}
                </dt>
                <dd
                  data-slot="meta-row-value"
                  className={cn(metaRowValueVariants({ tone: item.tone }))}
                >
                  {item.value}
                </dd>
              </div>
            </React.Fragment>
          ))
        : children}
    </dl>
  )
}

export { MetaRow }

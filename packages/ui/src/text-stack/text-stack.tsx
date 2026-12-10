import * as React from "react"

import { cn } from "@kumi/utils"

import {
  textStackTitleVariants,
  textStackVariants,
  type TextStackVariantProps,
} from "./text-stack.variants"
import type { TextStackProps } from "./text-stack.types"

function TextStack({
  title,
  subtitle,
  meta,
  trailing,
  align,
  size,
  className,
  children,
  ...props
}: TextStackProps & TextStackVariantProps) {
  const textColumn = (
    <div
      data-slot="text-stack-text"
      className={cn(
        "flex min-w-0 flex-col gap-0.5",
        align === "center" && "items-center",
        align === "end" && "items-end",
      )}
    >
      {title ? (
        <span
          data-slot="text-stack-title"
          title={typeof title === "string" ? title : undefined}
          className={cn(textStackTitleVariants({ size }))}
        >
          {title}
        </span>
      ) : null}
      {subtitle ? (
        <span
          data-slot="text-stack-subtitle"
          className="min-w-0 max-w-full truncate text-sm font-normal text-muted-foreground"
        >
          {subtitle}
        </span>
      ) : null}
      {meta ? (
        <span
          data-slot="text-stack-meta"
          className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase"
        >
          {meta}
        </span>
      ) : null}
      {children}
    </div>
  )

  if (!trailing) {
    return (
      <div
        data-slot="text-stack"
        className={cn(textStackVariants({ align, size }), className)}
        {...props}
      >
        {textColumn}
      </div>
    )
  }

  return (
    <div
      data-slot="text-stack"
      className={cn(textStackVariants({ align, size }), className)}
      {...props}
    >
      <div
        data-slot="text-stack-row"
        className={cn(
          "flex w-full min-w-0 items-start gap-3",
          align === "center" && "justify-center",
          align === "end" && "flex-row-reverse",
        )}
      >
        {textColumn}
        <span data-slot="text-stack-trailing" className="shrink-0">
          {trailing}
        </span>
      </div>
    </div>
  )
}

export { TextStack }

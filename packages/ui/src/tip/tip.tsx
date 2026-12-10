import * as React from "react"

import { Lightbulb } from "@phosphor-icons/react"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { tipVariants, type TipVariantProps } from "./tip.variants"
import type { TipProps } from "./tip.types"

function Tip({
  title,
  icon,
  action,
  dismissible = false,
  onDismiss,
  variant,
  size,
  className,
  children,
  ...props
}: TipProps & TipVariantProps) {
  const [dismissed, setDismissed] = React.useState(false)

  if (dismissed) return null

  const glyph =
    icon === undefined ? (
      <Lightbulb size={16} weight="light" aria-hidden className="text-brand" />
    ) : (
      icon
    )

  return (
    <div
      data-slot="tip"
      role="note"
      className={cn(tipVariants({ variant, size }), className)}
      {...props}
    >
      {glyph ? (
        <span
          data-slot="tip-icon"
          className="mt-px shrink-0 text-brand [&>svg]:size-4"
        >
          {glyph}
        </span>
      ) : null}
      <div data-slot="tip-body" className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? (
          <span data-slot="tip-title" className="font-normal text-foreground">
            {title}
          </span>
        ) : null}
        {children ? (
          <span data-slot="tip-content" className="min-w-0 font-normal">
            {children}
          </span>
        ) : null}
      </div>
      {action ? (
        <div data-slot="tip-action" className="flex shrink-0 items-center gap-1.5">
          {action}
        </div>
      ) : null}
      {dismissible ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="Dismiss tip"
          data-slot="tip-dismiss"
          className="-mt-0.5 shrink-0"
          onClick={() => {
            setDismissed(true)
            onDismiss?.()
          }}
        >
          <XIcon aria-hidden />
        </Button>
      ) : null}
    </div>
  )
}

export { Tip }

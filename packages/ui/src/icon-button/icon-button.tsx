import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/tooltip"

function IconButton({
  label,
  icon,
  variant = "ghost",
  size = "icon",
  pressed,
  className,
  type = "button",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> & {
  label: string
  icon: React.ReactNode
  size?: "icon" | "icon-sm" | "icon-lg"
  pressed?: boolean
}) {
  const button = (
    <Button
      type={type}
      variant={variant}
      size={size}
      aria-label={label}
      aria-pressed={pressed}
      data-slot="icon-button"
      /* The glyph stays compact on desktop, but a touch target is never
         smaller than 44px (§5 of the interaction contract). */
      className={cn("max-sm:size-11", className)}
      {...props}
    >
      {icon}
    </Button>
  )

  if (!label) return button

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={button} />
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export { IconButton }

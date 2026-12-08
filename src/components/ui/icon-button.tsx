import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

function IconButton({
  label,
  icon,
  variant = "ghost",
  size = "icon",
  pressed,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> & {
  label: string
  icon: React.ReactNode
  size?: "icon" | "icon-sm" | "icon-lg"
  pressed?: boolean
}) {
  const button = (
    <Button
      variant={variant}
      size={size}
      aria-label={label}
      aria-pressed={pressed}
      data-slot="icon-button"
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

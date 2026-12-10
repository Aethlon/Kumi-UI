import * as React from "react"

import { Separator } from "../separator/separator"
import { cn } from "@kumi/utils"

function ButtonGroup({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(
        "inline-flex w-fit items-stretch [&>*]:relative [&>*:hover]:z-10 [&>*:hover]:shadow-[var(--shadow-surface)] [&>*:focus-visible]:z-10 [&>*:active]:z-10 pointer-coarse:[&>*]:min-h-11",
        orientation === "horizontal" &&
          "[&>*:not(:first-child)]:-ml-px [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none",
        orientation === "vertical" &&
          "flex-col [&>*:not(:first-child)]:-mt-px [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none",
        className,
      )}
      {...props}
    />
  )
}

function ButtonGroupSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation="vertical"
      className={cn("relative mx-[-1px] h-auto w-px self-stretch bg-border", className)}
      {...props}
    />
  )
}

export { ButtonGroup, ButtonGroupSeparator }

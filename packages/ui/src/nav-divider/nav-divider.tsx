import { cn } from "@kumi/utils"

import { Separator } from "../separator/separator"
import type { NavDividerProps } from "./nav-divider.types"
import { navDividerVariants } from "./nav-divider.variants"

function NavDivider({
  label,
  labelAlign = "center",
  orientation = "horizontal",
  className,
  children,
  size,
  ...props
}: NavDividerProps) {
  const labelContent = label ?? children

  if (orientation === "vertical" || !labelContent) {
    return (
      <Separator
        data-slot="nav-divider"
        orientation={orientation}
        aria-hidden={orientation === "vertical" ? true : undefined}
        className={cn(
          "bg-border/35",
          orientation === "vertical" && "self-stretch",
          className,
        )}
        {...props}
      />
    )
  }

  function rule(keySuffix: string) {
    return (
      <Separator
        key={keySuffix}
        orientation="horizontal"
        className="min-w-6 flex-1 bg-border/35"
        aria-hidden="true"
      />
    )
  }

  return (
    <div
      data-slot="nav-divider"
      data-label-align={labelAlign}
      data-orientation="horizontal"
      className={cn(navDividerVariants({ size }), className)}
      {...props}
    >
      {labelAlign !== "start" ? rule("start") : null}
      <span
        key={labelAlign}
        className="s02-pop-in shrink-0 font-dotmatrix text-xs font-normal whitespace-nowrap text-muted-foreground motion-reduce:animate-none"
      >
        {labelContent}
      </span>
      {labelAlign !== "end" ? rule("end") : null}
    </div>
  )
}

export { NavDivider }

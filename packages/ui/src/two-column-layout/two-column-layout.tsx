import { cn } from "@kumi/utils"

import { twoColumnLayoutVariants, type TwoColumnLayoutVariantProps } from "./two-column-layout.variants"
import type { TwoColumnLayoutProps } from "./two-column-layout.types"

function TwoColumnLayout({
  lead,
  trail,
  reverse = false,
  surface = "plain",
  variant,
  size,
  className,
  children,
  ...props
}: TwoColumnLayoutProps & TwoColumnLayoutVariantProps) {
  const trailChrome =
    surface === "panel"
      ? "rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]"
      : surface === "well"
        ? "rounded-lg border border-border/35 bg-muted/50 p-4"
        : undefined

  return (
    <div
      data-slot="two-column-layout"
      data-variant={variant ?? "lead"}
      data-size={size ?? "default"}
      data-reverse={reverse || undefined}
      className={cn(
        twoColumnLayoutVariants({ variant, size }),
        "s02-list-in",
        className,
      )}
      {...props}
    >
      <div data-slot="two-column-layout-lead" className={cn("min-w-0", reverse && "md:order-2")}>
        {lead ?? children}
      </div>
      {trail ? (
        <div
          data-slot="two-column-layout-trail"
          className={cn(
            "min-w-0 transition-[background-color,border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            reverse && "md:order-1",
            trailChrome,
          )}
        >
          {trail}
        </div>
      ) : null}
    </div>
  )
}

export { TwoColumnLayout }

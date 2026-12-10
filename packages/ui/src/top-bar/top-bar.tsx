import { cn } from "@kumi/utils"

import type { TopBarProps } from "./top-bar.types"
import { topBarInnerVariants, topBarVariants } from "./top-bar.variants"

function TopBar({
  start,
  end,
  children,
  className,
  variant = "default",
  position = "sticky",
  size = "md",
  ...props
}: TopBarProps) {
  return (
    <header
      data-slot="top-bar"
      data-position={position}
      className={cn(topBarVariants({ variant, position, size }), className)}
      {...props}
    >
      {/* Safe-area inset keeps content clear of notches/status bars when fixed. */}
      <div className="pt-[env(safe-area-inset-top)]">
        <div className={cn(topBarInnerVariants({ size }))}>
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {start ?? children}
          </div>
          {end ? (
            <div className="flex shrink-0 items-center gap-1.5">{end}</div>
          ) : null}
        </div>
      </div>
    </header>
  )
}

export { TopBar }

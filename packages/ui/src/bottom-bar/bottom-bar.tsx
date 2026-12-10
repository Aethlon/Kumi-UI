import { cn } from "@kumi/utils"

import type { BottomBarItemProps, BottomBarProps } from "./bottom-bar.types"
import {
  bottomBarInnerVariants,
  bottomBarItemVariants,
  bottomBarVariants,
} from "./bottom-bar.variants"

/* Bottom bar — a fixed (or sticky) action/navigation bar pinned to the
   bottom edge. Content clears the device safe area on fixed installs. */

function BottomBar({
  start,
  end,
  children,
  className,
  variant = "default",
  position = "fixed",
  size = "md",
  "aria-label": ariaLabel,
  ...props
}: BottomBarProps) {
  return (
    <nav
      data-slot="bottom-bar"
      data-position={position}
      aria-label={ariaLabel ?? "Bottom"}
      className={cn(bottomBarVariants({ variant, position, size }), className)}
      {...props}
    >
      {/* Safe-area inset keeps content clear of home indicators when fixed. */}
      <div className="pb-[env(safe-area-inset-bottom)]">
        <div className={cn(bottomBarInnerVariants({ size }))}>
          <div className="flex min-w-0 flex-1 items-center justify-around gap-1 sm:justify-start sm:gap-2">
            {start ?? children}
          </div>
          {end ? (
            <div className="flex shrink-0 items-center gap-1.5">{end}</div>
          ) : null}
        </div>
      </div>
    </nav>
  )
}

function BottomBarItem({
  active = false,
  className,
  ...props
}: BottomBarItemProps) {
  return (
    <a
      data-slot="bottom-bar-item"
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      className={cn(bottomBarItemVariants({ active }), className)}
      {...props}
    />
  )
}

export { BottomBar, BottomBarItem }

import { cva, type VariantProps } from "class-variance-authority"

/* Stays pinned to the top of its scroll container while content scrolls
   beneath it. Opaque matte surface (no glass), hairline bottom rule.
   Motion is driven by the owner's `data-open` / `data-closed` state so the
   exit tween runs before unmount; reduced motion collapses to a static bar. */
export const stickyBannerVariants = cva(
  "sticky top-0 z-40 flex w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-border/35 bg-card px-3 py-2.5 font-normal text-foreground shadow-[var(--shadow-surface)] transition-[background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none data-open:s02-pop-in data-closed:s02-pop-out data-open:[animation-timing-function:var(--ease-smooth)] data-closed:[animation-timing-function:var(--ease-exit)] motion-reduce:animate-none sm:px-4",
  {
    variants: {
      variant: {
        default: "bg-card",
        brand: "bg-brand/10",
        success: "bg-card",
        warning: "bg-card",
        error: "bg-card",
      },
      size: {
        sm: "py-2 text-xs",
        default: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type StickyBannerVariantProps = VariantProps<typeof stickyBannerVariants>

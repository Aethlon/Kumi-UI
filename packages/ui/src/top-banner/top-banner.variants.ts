import { cva, type VariantProps } from "class-variance-authority"

/* Full-width top strip: opaque matte card surface, hairline bottom rule.
   Tone is carried by the glyph, badge and (for `brand`) a flat tonal
   wash — flat fills only, no glass or stacked shadow.
   Motion is driven by the owner's `data-open` / `data-closed` state so the
   exit tween runs before unmount; reduced motion collapses to a static bar. */
export const topBannerVariants = cva(
  "relative flex w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-border/35 bg-card px-3 py-2.5 font-normal text-foreground shadow-[var(--shadow-surface)] transition-[background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none data-open:s02-pop-in data-closed:s02-pop-out data-open:[animation-timing-function:var(--ease-smooth)] data-closed:[animation-timing-function:var(--ease-exit)] motion-reduce:animate-none sm:px-4",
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

export type TopBannerVariantProps = VariantProps<typeof topBannerVariants>

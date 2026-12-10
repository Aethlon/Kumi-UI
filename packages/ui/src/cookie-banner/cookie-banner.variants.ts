import { cva, type VariantProps } from "class-variance-authority"

/* Floating consent card: opaque matte surface, hairline border, crisp
   radius. `brand` adds a flat tonal wash only — flat fills only, no glass.
   Motion is driven by `data-open` / `data-closed` so the exit tween runs
   before unmount; reduced motion collapses to a static card. */
export const cookieBannerVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card font-normal shadow-[var(--shadow-surface)] transition-[background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none data-open:s02-pop-in data-closed:s02-pop-out data-open:[animation-timing-function:var(--ease-smooth)] data-closed:[animation-timing-function:var(--ease-exit)] motion-reduce:animate-none",
  {
    variants: {
      variant: {
        default: "bg-card",
        brand: "bg-brand/10",
      },
      size: {
        sm: "p-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] text-xs",
        default:
          "p-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-sm sm:p-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type CookieBannerVariantProps = VariantProps<typeof cookieBannerVariants>

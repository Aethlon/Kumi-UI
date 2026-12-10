import { cva, type VariantProps } from "class-variance-authority"

/* Floating consent card: opaque matte surface, hairline border, crisp
   radius. `brand` adds a flat tonal wash only — flat fills only or glass. */
export const cookieBannerVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card font-normal shadow-[var(--shadow-surface)] transition-[background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "bg-card",
        brand: "bg-brand/10",
      },
      size: {
        sm: "p-3.5 text-xs",
        default: "p-4 text-sm sm:p-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type CookieBannerVariantProps = VariantProps<typeof cookieBannerVariants>

import { cva, type VariantProps } from "class-variance-authority"

/**
 * Matte call-to-action band. `tonal` is the default expressive surface
 * (`bg-muted/40`); `flat` keeps the page canvas and only the hairline top
 * separates the band from the content above it. No gradient fills.
 */
export const ctaBlockVariants = cva(
  "flex w-full flex-col items-center gap-4 rounded-2xl border-t border-border/35 px-5 py-10 text-center transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none sm:px-10 sm:py-12",
  {
    variants: {
      surface: {
        flat: "bg-transparent",
        tonal: "bg-muted/40",
      },
    },
    defaultVariants: { surface: "tonal" },
  },
)

export type CtaBlockVariantProps = VariantProps<typeof ctaBlockVariants>

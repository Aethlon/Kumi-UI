import { cva, type VariantProps } from "class-variance-authority"

/* Full-width bottom strip: opaque matte card surface, hairline top rule.
   Tone is carried by the glyph, badge and (for `brand`) a flat tonal
   wash — flat fills only, no glass or stacked shadow. */
export const bottomBannerVariants = cva(
  "relative flex w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/35 bg-card px-3 pt-2.5 pb-2.5 font-normal text-foreground shadow-[var(--shadow-surface)] transition-[background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none sm:px-4",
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
        sm: "pt-2 pb-2 text-xs",
        default: "text-sm",
      },
      fixed: {
        true: "fixed inset-x-0 bottom-0 z-40 pb-[max(0.625rem,env(safe-area-inset-bottom))]",
        false: "",
      },
    },
    defaultVariants: { variant: "default", size: "default", fixed: false },
  },
)

export type BottomBannerVariantProps = VariantProps<typeof bottomBannerVariants>

import { cva, type VariantProps } from "class-variance-authority"

/* Root shell: size sets the ring box width (the SVG scales into it). */
export const progressRingVariants = cva("relative flex flex-col items-center gap-2", {
  variants: {
    size: {
      sm: "w-20",
      md: "w-24",
      lg: "w-32",
    },
  },
  defaultVariants: { size: "md" },
})

export type ProgressRingVariantProps = VariantProps<typeof progressRingVariants>

/* Indicator stroke tone (currentColor on the SVG circle). */
export const progressRingIndicatorVariants = cva(
  "transition-[stroke-dashoffset] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        brand: "text-brand",
        foreground: "text-foreground",
        emerald: "text-rx-emerald",
        sky: "text-rx-sky",
        amber: "text-rx-amber",
        rose: "text-rx-rose",
        violet: "text-rx-violet",
      },
    },
    defaultVariants: { tone: "brand" },
  },
)

export type ProgressRingIndicatorVariantProps = VariantProps<typeof progressRingIndicatorVariants>

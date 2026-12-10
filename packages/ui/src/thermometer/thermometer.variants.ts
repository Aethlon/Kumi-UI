import { cva, type VariantProps } from "class-variance-authority"

/* Root shell (bare instrument by default, boxed card when requested). */
export const thermometerVariants = cva(
  "inline-flex items-stretch gap-4 rounded-2xl transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        boxed: "border border-border/35 bg-card p-4 shadow-[var(--shadow-card)]",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type ThermometerVariantProps = VariantProps<typeof thermometerVariants>

/* Column height. */
export const thermometerScaleVariants = cva("", {
  variants: {
    size: {
      sm: "h-28",
      md: "h-40",
      lg: "h-52",
    },
  },
  defaultVariants: { size: "md" },
})

export type ThermometerScaleVariantProps = VariantProps<typeof thermometerScaleVariants>

/* Fill + bulb tone. `auto` derives the tone from the fill percentage. */
export const thermometerFillVariants = cva("", {
  variants: {
    tone: {
      sky: "bg-rx-sky",
      emerald: "bg-rx-emerald",
      brand: "bg-brand",
      amber: "bg-rx-amber",
      rose: "bg-rx-rose",
      auto: "bg-rx-emerald",
    },
  },
  defaultVariants: { tone: "auto" },
})

export type ThermometerFillVariantProps = VariantProps<typeof thermometerFillVariants>

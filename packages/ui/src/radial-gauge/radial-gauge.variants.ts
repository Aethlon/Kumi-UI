import { cva, type VariantProps } from "class-variance-authority"

/* Root shell: size sets the SVG box width; tone colours the arc + needle. */
export const radialGaugeVariants = cva("flex w-full flex-col items-center gap-1", {
  variants: {
    size: {
      sm: "max-w-36",
      md: "max-w-44",
      lg: "max-w-56",
    },
  },
  defaultVariants: { size: "md" },
})

export type RadialGaugeVariantProps = VariantProps<typeof radialGaugeVariants>

export const radialGaugeArcVariants = cva(
  "transition-[stroke-dashoffset] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        brand: "text-brand",
        emerald: "text-rx-emerald",
        sky: "text-rx-sky",
        amber: "text-rx-amber",
        rose: "text-rx-rose",
        violet: "text-rx-violet",
        auto: "text-brand",
      },
    },
    defaultVariants: { tone: "auto" },
  },
)

export type RadialGaugeArcVariantProps = VariantProps<typeof radialGaugeArcVariants>

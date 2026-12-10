import { cva, type VariantProps } from "class-variance-authority"

/* Matte wrapper only: hairline border, ash card surface, no glass, no bold. */
export const propertiesTableVariants = cva(
  "w-full max-w-full overflow-hidden rounded-lg border border-border/35 bg-card font-normal text-foreground shadow-[var(--shadow-surface)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type PropertiesTableVariantProps = VariantProps<typeof propertiesTableVariants>

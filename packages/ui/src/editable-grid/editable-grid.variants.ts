import { cva, type VariantProps } from "class-variance-authority"

/* Matte wrapper only: hairline border, ash card surface, no glass, no bold. */
export const editableGridVariants = cva(
  "w-full min-w-0 max-w-full overflow-hidden rounded-lg border border-border/35 bg-card font-normal text-foreground shadow-[var(--shadow-surface)]",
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

export type EditableGridVariantProps = VariantProps<typeof editableGridVariants>

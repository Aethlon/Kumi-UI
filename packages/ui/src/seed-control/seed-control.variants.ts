import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const seedControlVariants = cva("flex w-full min-w-0 flex-col gap-2", {
  variants: {
    variant: {
      default: "",
      quiet: "[&_[data-slot=input]]:bg-muted/30",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type SeedControlVariantProps = VariantProps<typeof seedControlVariants>

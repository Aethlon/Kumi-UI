import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline ring, no palette utilities.
   The surrounding Base UI dialog popup owns the staged motion
   (menu-in/out); this card is the static panel inside it. */
export const spotlightTourVariants = cva(
  "relative w-full rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-modal)]",
  {
    variants: {
      variant: {
        default: "",
        brand: "border-brand/45",
      },
      size: {
        sm: "max-w-sm p-3.5",
        md: "max-w-md p-4",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SpotlightTourVariantProps = VariantProps<
  typeof spotlightTourVariants
>

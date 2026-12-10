import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline ring, no palette utilities. */
export const coachMarkVariants = cva(
  "s02-pop-in relative rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-surface)]",
  {
    variants: {
      variant: {
        default: "",
        brand: "border-brand/45",
      },
      size: {
        sm: "w-64 max-w-[calc(100vw-2rem)] p-3",
        md: "w-72 max-w-[calc(100vw-2rem)] p-3.5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type CoachMarkVariantProps = VariantProps<typeof coachMarkVariants>

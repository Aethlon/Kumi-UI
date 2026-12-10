import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline ring, no palette utilities. */
export const onboardingOverlayVariants = cva(
  "s02-pop-in relative w-full rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-modal)]",
  {
    variants: {
      variant: {
        default: "",
        brand: "border-brand/45",
      },
      size: {
        sm: "max-w-sm p-4",
        md: "max-w-md p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type OnboardingOverlayVariantProps = VariantProps<
  typeof onboardingOverlayVariants
>

import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline ring, no palette utilities. */
export const blockingOverlayVariants = cva(
  "s02-pop-in relative w-full rounded-2xl border border-border/35 bg-card text-center shadow-[var(--shadow-modal)]",
  {
    variants: {
      variant: {
        default: "",
        warning: "border-rx-amber/40",
        destructive: "border-destructive/40",
      },
      size: {
        sm: "max-w-xs p-4",
        md: "max-w-sm p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type BlockingOverlayVariantProps = VariantProps<
  typeof blockingOverlayVariants
>

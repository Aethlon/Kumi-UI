import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte backdrop, no palette utilities. */
export const loadingOverlayVariants = cva(
  "s02-overlay-in absolute inset-0 z-40 flex flex-col items-center justify-center p-4 text-center",
  {
    variants: {
      variant: {
        default: "bg-background/80",
        quiet: "bg-transparent",
      },
      size: {
        sm: "gap-2",
        md: "gap-3",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type LoadingOverlayVariantProps = VariantProps<
  typeof loadingOverlayVariants
>

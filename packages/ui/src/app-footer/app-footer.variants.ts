import { cva, type VariantProps } from "class-variance-authority"

/* App-level footer band: matte surface, hairline top edge. */
export const appFooterVariants = cva(
  "w-full border-t border-border/35 text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      surface: {
        default: "bg-background",
        muted: "bg-muted/50",
        borderless: "border-transparent bg-transparent",
      },
      size: {
        sm: "px-4 py-4 sm:px-6",
        md: "px-4 py-6 sm:px-8 sm:py-8",
      },
    },
    defaultVariants: { surface: "default", size: "md" },
  },
)

export type AppFooterVariantProps = VariantProps<typeof appFooterVariants>

import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte obsidian surface, hairline border, no palette utilities. */
export const tapRevealVariants = cva(
  "relative isolate block w-full min-w-0 cursor-pointer touch-manipulation overflow-hidden border border-border/35 bg-card text-left text-foreground select-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
  {
    variants: {
      variant: {
        default: "shadow-[var(--shadow-card)]",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "min-h-11 rounded-md p-3 text-sm",
        md: "min-h-16 rounded-lg p-4 text-sm",
        lg: "min-h-24 rounded-2xl p-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
)

export type TapRevealVariantProps = VariantProps<typeof tapRevealVariants>

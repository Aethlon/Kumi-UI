import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const chainOfThoughtViewVariants = cva(
  "w-full min-w-0 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default:
          "rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
        quiet: "bg-transparent",
      },
      size: {
        sm: "p-3",
        md: "p-4",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ChainOfThoughtViewVariantProps = VariantProps<
  typeof chainOfThoughtViewVariants
>

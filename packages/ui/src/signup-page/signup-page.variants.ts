import { cva, type VariantProps } from "class-variance-authority"

export const signupPageVariants = cva(
  "grid w-full min-w-0 overflow-hidden rounded-2xl border border-border/35 bg-background text-foreground shadow-[var(--shadow-surface)] transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] lg:grid-cols-2",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-background",
        quiet: "border-transparent bg-transparent shadow-none",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type SignupPageVariantProps = VariantProps<typeof signupPageVariants>

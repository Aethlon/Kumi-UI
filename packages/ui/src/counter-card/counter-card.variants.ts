import { cva, type VariantProps } from "class-variance-authority"

/* Matte card shell: hairline ring, no stacked shadows. Size drives padding/width. */
export const counterCardVariants = cva(
  "flex w-full max-w-xs flex-col gap-2 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)] transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet: "bg-transparent shadow-none",
      },
      size: {
        sm: "max-w-64 p-3",
        md: "",
        lg: "max-w-sm p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type CounterCardVariantProps = VariantProps<typeof counterCardVariants>

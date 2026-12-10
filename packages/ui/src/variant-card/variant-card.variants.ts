import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card, hairline border, no palette utilities, no bold. */
export const variantCardVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0",
        selected: "border-brand/60",
      },
      size: {
        sm: "gap-2 p-3 text-xs",
        md: "",
        lg: "gap-4 p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type VariantCardVariantProps = VariantProps<typeof variantCardVariants>

import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders beyond hairlines, no bold. */
export const sizeMeterVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type SizeMeterVariantProps = VariantProps<typeof sizeMeterVariants>

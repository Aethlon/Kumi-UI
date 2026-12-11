import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte row, hairline border, no palette utilities, no bold. */
export const flagToggleVariants = cva(
  "flex w-full min-w-0 items-center justify-between gap-3 rounded-lg border border-border/35 bg-muted/30 px-3 py-2.5 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-within:bg-muted/60 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent px-0 hover:bg-transparent focus-within:bg-transparent",
      },
      size: {
        sm: "px-2.5 py-2 text-xs",
        md: "",
        lg: "px-4 py-3",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type FlagToggleVariantProps = VariantProps<typeof flagToggleVariants>

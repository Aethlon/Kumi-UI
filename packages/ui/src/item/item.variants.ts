import { cva, type VariantProps } from "class-variance-authority"

export const itemVariants = cva(
  "group/item flex w-full min-w-0 items-center gap-3 rounded-lg border px-3 py-2.5 text-sm font-normal text-foreground transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] hover:border-border/60 hover:bg-accent/25 focus-within:border-border/60 focus-within:bg-accent/25 active:scale-[0.995] data-[active=true]:border-brand/60 data-[active=true]:bg-accent motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        outline: "border-border/35 bg-transparent",
        muted: "border-transparent bg-muted/40",
      },
      size: {
        default: "px-3 py-2.5",
        sm: "px-2.5 py-2",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ItemVariantProps = VariantProps<typeof itemVariants>

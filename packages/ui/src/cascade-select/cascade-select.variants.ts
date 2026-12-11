import { cva, type VariantProps } from "class-variance-authority"

export const cascadeSelectControlVariants = cva(
  "min-h-11 w-full touch-manipulation appearance-none rounded-lg bg-muted/45 py-1.5 pr-9 pl-3 text-sm font-normal text-foreground transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/65 focus-visible:bg-card focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none sm:min-h-0",
  {
    variants: {
      variant: { default: "", quiet: "text-muted-foreground" },
      size: { sm: "h-8 text-xs", md: "h-9" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type CascadeSelectVariantProps = VariantProps<typeof cascadeSelectControlVariants>

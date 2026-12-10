import { cva, type VariantProps } from "class-variance-authority"

export const scheduleSendVariants = cva(
  "inline-flex min-w-0 items-center gap-1.5 rounded-lg font-normal transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none max-sm:min-h-11",
  {
    variants: {
      variant: {
        default: "bg-muted/45 text-foreground hover:bg-muted",
        quiet: "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
      },
      size: {
        sm: "h-7 px-2 text-xs",
        md: "h-8 px-2.5 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ScheduleSendVariantProps = VariantProps<typeof scheduleSendVariants>

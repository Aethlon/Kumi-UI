import { cva, type VariantProps } from "class-variance-authority"

export const kbdRowVariants = cva(
  "inline-flex max-w-full min-w-0 flex-wrap items-center gap-2 rounded-lg border font-normal transition-[background-color,border-color,color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-muted/50 text-foreground",
        quiet: "border-transparent bg-transparent text-muted-foreground",
      },
      size: {
        sm: "px-2 py-1 text-xs",
        default: "px-2.5 py-1.5 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type KbdRowVariantProps = VariantProps<typeof kbdRowVariants>

import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte well, one hairline, no palette utilities. */
export const heartbeatLineVariants = cva(
  "w-full overflow-hidden rounded-lg border border-border/35 font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        quiet: "bg-transparent text-foreground",
      },
      size: {
        sm: "h-12 px-2 py-1.5",
        md: "h-16 px-3 py-2",
        lg: "h-20 px-3 py-2",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type HeartbeatLineVariantProps = VariantProps<typeof heartbeatLineVariants>

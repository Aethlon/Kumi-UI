import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: stdout/stderr output area with an owned clear action. */
export const outputPaneVariants = cva(
  "flex w-full min-w-0 flex-col overflow-hidden font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card",
        flush: "bg-transparent",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type OutputPaneVariantProps = VariantProps<typeof outputPaneVariants>

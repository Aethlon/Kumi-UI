import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: embeddable terminal chrome. Default is a standalone rounded
   bar; flush drops the box for use inside an existing terminal window. */
export const terminalHeaderVariants = cva(
  "flex w-full min-w-0 items-center gap-2.5 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card px-3.5 py-2.5",
        flush: "border-b border-border/35 bg-transparent px-1 pb-2.5",
      },
      size: {
        sm: "min-h-9 text-xs",
        md: "min-h-11 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type TerminalHeaderVariantProps = VariantProps<typeof terminalHeaderVariants>

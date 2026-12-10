import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: horizontal session tab strip that scrolls internally. */
export const terminalTabsVariants = cva(
  "flex w-full min-w-0 items-center gap-1 overflow-x-auto font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [scrollbar-width:thin]",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card p-1.5",
        flush: "border-b border-border/35 bg-transparent px-1 pt-1.5 pb-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type TerminalTabsVariantProps = VariantProps<typeof terminalTabsVariants>

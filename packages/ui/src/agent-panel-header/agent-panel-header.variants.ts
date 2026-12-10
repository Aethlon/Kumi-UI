import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte panel header, hairline divider /25, no bold. */
export const agentPanelHeaderVariants = cva(
  "flex min-w-0 flex-wrap items-start justify-between gap-x-3 gap-y-2 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-b border-border/25",
        plain: "border-b border-transparent",
      },
      size: {
        sm: "px-3 py-2",
        md: "px-3.5 py-3 sm:px-4",
      },
      sticky: {
        true: "sticky top-0 z-10 bg-card pt-[max(0.75rem,env(safe-area-inset-top))] shadow-[var(--shadow-surface)]",
        false: "",
      },
    },
    defaultVariants: { variant: "default", size: "md", sticky: false },
  },
)

export type AgentPanelHeaderVariantProps = VariantProps<typeof agentPanelHeaderVariants>

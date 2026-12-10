import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const inspectorPanelDevVariants = cva(
  "flex w-full max-w-full flex-col gap-3 overflow-hidden rounded-2xl border border-border/35 bg-card font-normal text-foreground shadow-[var(--shadow-surface)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
        panel: "bg-popover",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type InspectorPanelDevVariantProps = VariantProps<typeof inspectorPanelDevVariants>

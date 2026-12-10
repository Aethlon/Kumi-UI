import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const notificationPanelVariants = cva(
  "inline-flex max-w-full items-center font-normal text-foreground",
  {
    variants: {
      variant: {
        default: "",
        quiet: "text-muted-foreground",
        panel: "rounded-2xl border border-border/35 bg-card p-1 shadow-[var(--shadow-surface)]",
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

export type NotificationPanelVariantProps = VariantProps<typeof notificationPanelVariants>

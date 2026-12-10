import { cva, type VariantProps } from "class-variance-authority"

/* Matte surface: hairline ring, no stacked shadows, no glass. */
export const panelVariants = cva(
  "rounded-2xl border border-border/35 text-sm font-normal shadow-[var(--shadow-surface)]",
  {
    variants: {
      tone: {
        default: "bg-card text-card-foreground",
        muted: "bg-muted/60 text-foreground",
        outline: "bg-background text-foreground",
      },
      padding: {
        sm: "p-3",
        default: "p-4",
        lg: "p-5",
      },
    },
    defaultVariants: { tone: "default", padding: "default" },
  }
)

export type PanelVariantProps = VariantProps<typeof panelVariants>

import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. Surface changes tween
   (200ms, --ease-snappy) and collapse under prefers-reduced-motion. */
export const workspacePanelVariants = cva(
  "flex w-full min-w-0 max-w-2xl flex-col gap-3.5 font-normal text-foreground transition-[background-color,border-color,box-shadow,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
        quiet: "bg-transparent",
      },
      size: {
        sm: "p-3 text-xs",
        md: "p-4 text-sm",
        lg: "p-5 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type WorkspacePanelVariantProps = VariantProps<typeof workspacePanelVariants>

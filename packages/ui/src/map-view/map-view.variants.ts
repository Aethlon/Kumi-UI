import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: dotted matte surface, hairline border, no external tiles. */
export const mapViewVariants = cva(
  "relative w-full min-w-0 overflow-hidden font-normal text-foreground [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px]",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-muted/40 shadow-[var(--shadow-surface)]",
        quiet: "rounded-lg border border-border/35 bg-transparent",
      },
      size: {
        sm: "h-52 text-xs",
        md: "h-72 text-sm",
        lg: "h-80 text-sm sm:h-96",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type MapViewVariantProps = VariantProps<typeof mapViewVariants>

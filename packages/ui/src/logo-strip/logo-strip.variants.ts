import { cva, type VariantProps } from "class-variance-authority"

export const logoStripVariants = cva(
  "w-full min-w-0 text-foreground transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-y border-border/35 bg-background",
        quiet: "border-transparent bg-transparent",
        framed: "rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
      },
      size: {
        sm: "px-3 py-4 sm:px-4",
        default: "px-4 py-5 sm:px-6 sm:py-6",
        lg: "px-4 py-7 sm:px-8 sm:py-8",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export const logoStripItemVariants = cva(
  "inline-flex min-h-11 min-w-0 max-w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-normal text-muted-foreground transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none sm:min-h-0",
  {
    variants: {
      variant: {
        default:
          "border border-border/35 bg-card shadow-[var(--shadow-surface)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-0.5",
        quiet:
          "border border-transparent hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
        framed:
          "border border-border/35 bg-muted/50 hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-0.5",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type LogoStripVariantProps = VariantProps<typeof logoStripVariants>
export type LogoStripItemVariantProps = VariantProps<typeof logoStripItemVariants>

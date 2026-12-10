import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: hidden until focused, then a matte card above the page. */
export const skipLinkVariants = cva(
  "absolute top-3 left-3 z-50 inline-flex h-px w-px items-center gap-2 overflow-hidden rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal whitespace-nowrap text-foreground shadow-[var(--shadow-card)] transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] outline-none [clip:rect(0,0,0,0)] [clip-path:inset(50%)] motion-reduce:transition-none focus:h-auto focus:w-auto focus:overflow-visible focus:whitespace-normal focus:[clip:auto] focus:[clip-path:none] focus:motion-safe:s02-overlay-in focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:focus:min-h-11",
  {
    variants: {
      variant: {
        default: "hover:bg-accent active:bg-accent/80",
        quiet:
          "bg-muted text-muted-foreground hover:text-foreground hover:bg-accent active:bg-accent/80",
      },
      size: {
        sm: "text-xs",
        md: "",
        lg: "px-4 py-2.5 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SkipLinkVariantProps = VariantProps<typeof skipLinkVariants>

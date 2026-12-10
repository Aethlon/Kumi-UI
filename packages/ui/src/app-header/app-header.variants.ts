import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte surface, hairline border, eased color transition. */
export const appHeaderVariants = cva(
  "w-full min-w-0 bg-background text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        bordered: "border-b border-border/35",
        muted: "border-b border-border/35 bg-muted/40",
      },
      sticky: {
        true: "sticky top-0 z-40",
        false: "",
      },
    },
    defaultVariants: { variant: "bordered", sticky: true },
  },
)

export const appHeaderNavLinkVariants = cva(
  "inline-flex h-8 shrink-0 touch-manipulation items-center rounded-lg px-2.5 text-sm font-normal whitespace-nowrap text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:bg-muted/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] active:bg-accent active:text-foreground motion-reduce:transition-none [&[aria-current='page']]:bg-muted [&[aria-current='page']]:text-foreground",
  {
    variants: {
      active: {
        true: "bg-muted text-foreground hover:bg-muted hover:text-foreground",
        false: "",
      },
    },
    defaultVariants: { active: false },
  },
)

export type AppHeaderVariantProps = VariantProps<typeof appHeaderVariants>
export type AppHeaderNavLinkVariantProps = VariantProps<typeof appHeaderNavLinkVariants>

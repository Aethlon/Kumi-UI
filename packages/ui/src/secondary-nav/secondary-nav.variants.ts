import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: section-level underline link row on a hairline rule. */
export const secondaryNavVariants = cva(
  "w-full border-b border-border/35 bg-background text-foreground",
  {
    variants: {
      variant: {
        default: "",
        muted: "bg-muted/40",
        quiet: "border-b-transparent bg-transparent",
      },
      size: {
        md: "px-4 sm:px-6",
        lg: "px-4 sm:px-8",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const secondaryNavInnerVariants = cva(
  "mx-auto flex w-full max-w-7xl items-stretch gap-3",
  {
    variants: {
      size: {
        md: "h-12",
        lg: "h-14",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const secondaryNavItemVariants = cva(
  "-mb-px inline-flex min-h-11 shrink-0 items-center gap-1.5 border-b-2 border-transparent px-3 font-normal whitespace-nowrap text-muted-foreground transition-[color,border-color,background-color] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/50 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      active: {
        true: "border-foreground text-foreground",
        false: "",
      },
      size: {
        md: "text-sm",
        lg: "text-sm",
      },
    },
    defaultVariants: { active: false, size: "md" },
  },
)

export type SecondaryNavVariantProps = VariantProps<typeof secondaryNavVariants>
export type SecondaryNavInnerVariantProps = VariantProps<typeof secondaryNavInnerVariants>
export type SecondaryNavItemVariantProps = VariantProps<typeof secondaryNavItemVariants>

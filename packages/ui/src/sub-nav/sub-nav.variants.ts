import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: compact underline link row on a hairline rule. */
export const subNavVariants = cva(
  "w-full border-b border-border/35 bg-background text-foreground",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-b-transparent bg-transparent",
      },
      size: {
        sm: "px-3 sm:px-4",
        md: "px-4 sm:px-6",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const subNavListVariants = cva(
  "mx-auto flex w-full max-w-7xl min-w-0 items-stretch gap-1 overflow-x-auto",
  {
    variants: {
      size: {
        sm: "h-9 gap-1 pointer-coarse:h-11",
        md: "h-11 gap-2",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const subNavItemVariants = cva(
  "-mb-px inline-flex shrink-0 items-center gap-1.5 border-b-2 border-transparent px-2.5 font-normal whitespace-nowrap text-muted-foreground transition-[color,border-color,opacity] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-70 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      active: {
        true: "border-foreground text-foreground",
        false: "",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { active: false, size: "md" },
  },
)

export type SubNavVariantProps = VariantProps<typeof subNavVariants>
export type SubNavListVariantProps = VariantProps<typeof subNavListVariants>
export type SubNavItemVariantProps = VariantProps<typeof subNavItemVariants>

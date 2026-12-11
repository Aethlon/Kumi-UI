import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card link, hairline ring, eased hover shift. */
export const nextLinkVariants = cva(
  "group flex w-full max-w-full touch-manipulation items-center justify-between gap-3 rounded-lg border border-border/35 bg-card text-left font-normal outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 hover:bg-accent/50 active:bg-accent motion-reduce:transition-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent hover:bg-accent/60",
      },
      size: {
        sm: "min-h-11 px-3 py-2 text-xs",
        md: "px-3.5 py-3 text-sm",
        lg: "px-4 py-3.5 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type NextLinkVariantProps = VariantProps<typeof nextLinkVariants>

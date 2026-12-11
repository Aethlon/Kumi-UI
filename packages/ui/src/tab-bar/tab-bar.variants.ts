import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline ring, no palette utilities. */
export const tabBarVariants = cva(
  "flex w-full max-w-full items-stretch gap-1 rounded-2xl border border-border/35 bg-card p-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] font-normal text-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        floating: "mx-auto w-fit",
        quiet: "border-transparent bg-transparent",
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

export type TabBarVariantProps = VariantProps<typeof tabBarVariants>

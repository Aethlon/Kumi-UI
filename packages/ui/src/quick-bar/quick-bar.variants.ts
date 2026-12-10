import { cva, type VariantProps } from "class-variance-authority"

export const quickBarVariants = cva(
  "flex w-full min-w-0 items-center gap-1.5 rounded-lg border border-border/35 bg-card p-1.5 text-foreground transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        flush: "border-transparent bg-transparent p-0",
        docked: "rounded-none border-x-0 border-b-0 bg-background pb-[max(0.375rem,env(safe-area-inset-bottom))]",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type QuickBarVariantProps = VariantProps<typeof quickBarVariants>

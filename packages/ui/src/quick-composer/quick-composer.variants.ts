import { cva, type VariantProps } from "class-variance-authority"

export const quickComposerVariants = cva(
  "w-full min-w-0 rounded-2xl border text-sm font-normal text-foreground transition-[background-color,border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [padding-bottom:max(0.5rem,env(safe-area-inset-bottom))]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card shadow-[var(--shadow-card)] focus-within:border-foreground/25",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: { sm: "p-1.5 text-xs", md: "p-2 text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type QuickComposerVariantProps = VariantProps<typeof quickComposerVariants>

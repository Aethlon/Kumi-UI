import { cva, type VariantProps } from "class-variance-authority"

export const compactComposerVariants = cva(
  "w-full min-w-0 rounded-2xl border text-sm font-normal text-foreground transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-within:shadow-[var(--shadow-card),0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card shadow-[var(--shadow-card)]",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: { sm: "p-1.5 text-xs", md: "p-2 text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type CompactComposerVariantProps = VariantProps<typeof compactComposerVariants>

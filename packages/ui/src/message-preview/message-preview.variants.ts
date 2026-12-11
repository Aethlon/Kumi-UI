import { cva, type VariantProps } from "class-variance-authority"

export const messagePreviewVariants = cva(
  "flex min-h-11 w-full min-w-0 items-center gap-2.5 rounded-lg border border-border/35 bg-card px-2.5 py-2 text-left text-sm font-normal outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50",
  {
    variants: {
      variant: { default: "hover:bg-accent/70", quiet: "border-transparent bg-transparent hover:bg-accent/50" },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type MessagePreviewVariantProps = VariantProps<typeof messagePreviewVariants>

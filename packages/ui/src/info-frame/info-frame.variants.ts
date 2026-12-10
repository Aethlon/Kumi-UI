import { cva, type VariantProps } from "class-variance-authority"

export const infoFrameVariants = cva(
  "s02-pop-in w-full min-w-0 rounded-2xl border text-center shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-within:border-border/60 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        quiet: "border-border/35 bg-transparent shadow-none",
      },
      size: {
        sm: "p-4",
        default: "p-5 sm:p-6",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type InfoFrameVariantProps = VariantProps<typeof infoFrameVariants>

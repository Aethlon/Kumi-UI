import { cva, type VariantProps } from "class-variance-authority"

export const kbdGroupVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 rounded-2xl border font-normal transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card shadow-[var(--shadow-surface)]",
        quiet: "border-border/35 bg-transparent shadow-none",
      },
      size: {
        sm: "p-3",
        default: "p-4 sm:p-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type KbdGroupVariantProps = VariantProps<typeof kbdGroupVariants>

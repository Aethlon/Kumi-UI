import { cva, type VariantProps } from "class-variance-authority"

export const stageFrameVariants = cva(
  "flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border/35 bg-background/85 text-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-background/85",
        quiet: "border-transparent bg-transparent shadow-none",
        framed: "border-border/35 bg-card",
      },
      size: {
        sm: "min-h-56 p-3",
        default: "min-h-72 p-4 sm:min-h-80",
        lg: "min-h-96 p-4 sm:p-6",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type StageFrameVariantProps = VariantProps<typeof stageFrameVariants>

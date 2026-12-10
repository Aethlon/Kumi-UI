import { cva, type VariantProps } from "class-variance-authority"

export const regionLandmarkVariants = cva(
  "w-full min-w-0 text-foreground transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-y border-border/35 bg-background",
        quiet: "border-transparent bg-transparent",
        panel: "rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)] sm:p-5",
        band: "border-y border-border/35 bg-muted/40",
      },
      size: {
        sm: "py-4",
        default: "py-6 sm:py-8",
        lg: "py-8 sm:py-12",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type RegionLandmarkVariantProps = VariantProps<typeof regionLandmarkVariants>

import { cva, type VariantProps } from "class-variance-authority"

export const measureVariants = cva(
  "min-w-0 transition-[max-width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
  {
    variants: {
      size: {
        sm: "max-w-[34rem]",
        default: "max-w-[42rem]",
        wide: "max-w-[52rem]",
        full: "max-w-none",
      },
      align: {
        start: "mr-auto",
        center: "mx-auto",
      },
    },
    defaultVariants: { size: "default", align: "start" },
  },
)

export type MeasureVariantProps = VariantProps<typeof measureVariants>

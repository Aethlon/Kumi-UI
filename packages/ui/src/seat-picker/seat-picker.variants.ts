import { cva, type VariantProps } from "class-variance-authority"

export const seatPickerVariants = cva(
  "grid w-full max-w-sm gap-3 rounded-2xl border border-border/35 bg-card p-4 font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: { default: "", quiet: "border-transparent bg-transparent" },
      size: { sm: "p-3 text-xs", md: "p-4 text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SeatPickerVariantProps = VariantProps<typeof seatPickerVariants>

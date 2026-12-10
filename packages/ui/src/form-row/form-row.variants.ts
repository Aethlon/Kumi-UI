import { cva, type VariantProps } from "class-variance-authority"

export const formRowVariants = cva(
  "grid min-w-0 transition-[gap] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      columns: {
        single: "grid-cols-1",
        two: "grid-cols-1 sm:grid-cols-2",
        three: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      },
      gap: {
        sm: "gap-2",
        default: "gap-3 sm:gap-4",
        lg: "gap-4 sm:gap-5",
      },
    },
    defaultVariants: { columns: "two", gap: "default" },
  },
)

export type FormRowVariantProps = VariantProps<typeof formRowVariants>

import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: dotmatrix key-value strip. Labels are muted OpenMono,
   values are foreground OpenMono with an optional reactive tone. */
export const metaRowVariants = cva(
  "flex min-w-0 flex-wrap items-center font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      gap: {
        sm: "gap-x-2 gap-y-1",
        default: "gap-x-3 gap-y-1.5",
        lg: "gap-x-4 gap-y-2",
      },
    },
    defaultVariants: { gap: "default" },
  },
)

export const metaRowValueVariants = cva(
  "font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
  variants: {
    tone: {
      neutral: "text-foreground",
      brand: "text-brand",
      emerald: "text-rx-emerald",
      amber: "text-rx-amber",
      rose: "text-rx-rose",
      sky: "text-rx-sky",
    },
  },
  defaultVariants: { tone: "neutral" },
})

export type MetaRowVariantProps = VariantProps<typeof metaRowVariants>
export type MetaRowValueVariantProps = VariantProps<typeof metaRowValueVariants>

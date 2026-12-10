import { cva, type VariantProps } from "class-variance-authority"

/* Bento grid: fixed track count with items spanning columns/rows. */
export const bentoGridVariants = cva("grid w-full min-w-0", {
  variants: {
    columns: {
      "2": "grid-cols-1 sm:grid-cols-2",
      "3": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      "4": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
      "6": "grid-cols-2 lg:grid-cols-6",
    },
    gap: {
      sm: "gap-2",
      md: "gap-3 sm:gap-4",
      lg: "gap-4 sm:gap-6",
    },
  },
  defaultVariants: { columns: "4", gap: "md" },
})

export const bentoGridItemVariants = cva(
  "min-w-0 rounded-2xl border border-border/35 p-4 text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      colSpan: {
        "1": "",
        "2": "sm:col-span-2",
        "3": "sm:col-span-2 lg:col-span-3",
        full: "col-span-full",
      },
      rowSpan: {
        "1": "",
        "2": "sm:row-span-2",
        "3": "sm:row-span-2 lg:row-span-3",
        auto: "",
      },
      surface: {
        default: "bg-card text-card-foreground",
        muted: "bg-muted/50 text-foreground",
        accent: "bg-accent/60 text-accent-foreground",
        outline: "bg-transparent text-foreground",
      },
    },
    defaultVariants: { colSpan: "1", rowSpan: "1", surface: "default" },
  },
)

export type BentoGridVariantProps = VariantProps<typeof bentoGridVariants>
export type BentoGridItemVariantProps = VariantProps<typeof bentoGridItemVariants>

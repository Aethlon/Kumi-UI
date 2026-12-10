import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const yearPickerVariants = cva("relative grid w-full max-w-sm gap-2", {
  variants: {
    size: {
      default: "",
      sm: "max-w-xs text-xs",
    },
  },
  defaultVariants: { size: "default" },
})

export const yearOptionVariants = cva(
  "min-h-9 rounded-md px-2 text-sm font-normal text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      selected: {
        true: "bg-primary text-primary-foreground hover:bg-primary/90",
        false: "bg-transparent hover:bg-accent hover:text-accent-foreground",
      },
    },
    defaultVariants: { selected: false },
  },
)

export type YearPickerVariantProps = VariantProps<typeof yearPickerVariants>
export type YearOptionVariantProps = VariantProps<typeof yearOptionVariants>

import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const monthPickerVariants = cva("relative grid w-full max-w-sm gap-2", {
  variants: {
    size: {
      default: "",
      sm: "max-w-xs text-xs",
    },
  },
  defaultVariants: { size: "default" },
})

export const monthOptionVariants = cva(
  "min-h-11 rounded-md px-2 text-sm font-normal text-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 sm:min-h-9",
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

export type MonthPickerVariantProps = VariantProps<typeof monthPickerVariants>
export type MonthOptionVariantProps = VariantProps<typeof monthOptionVariants>

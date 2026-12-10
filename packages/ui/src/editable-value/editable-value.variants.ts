import { cva, type VariantProps } from "class-variance-authority"

export const editableValueVariants = cva("inline-flex max-w-full min-w-0 flex-col gap-1.5", {
  variants: {
    size: {
      sm: "text-xs [&_input]:text-xs",
      default: "text-sm",
      lg: "text-base [&_input]:text-base",
    },
  },
  defaultVariants: { size: "default" },
})

export type EditableValueVariantProps = VariantProps<typeof editableValueVariants>

export const editableValueTriggerVariants = cva(
  "inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-md px-1 py-0.5 -mx-1 font-dotmatrix font-normal tabular-nums text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "text-xs",
        default: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: { size: "default" },
  },
)

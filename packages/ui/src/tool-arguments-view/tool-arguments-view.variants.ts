import { cva, type VariantProps } from "class-variance-authority"

export const toolArgumentsViewVariants = cva(
  "flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border/35 bg-card font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "text-xs", default: "", lg: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ToolArgumentsViewVariantProps = VariantProps<typeof toolArgumentsViewVariants>

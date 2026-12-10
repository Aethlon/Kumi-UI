import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: layout wrapper for the composed Tabs primitive. */
export const tabListVariants = cva(
  "flex w-full min-w-0 font-normal text-foreground",
  {
    variants: {
      orientation: {
        horizontal: "flex-col",
        vertical: "flex-row items-start gap-4",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { orientation: "horizontal", size: "md" },
  },
)

export type TabListVariantProps = VariantProps<typeof tabListVariants>

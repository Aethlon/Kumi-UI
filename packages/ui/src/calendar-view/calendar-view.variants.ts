import { cva, type VariantProps } from "class-variance-authority"

export const calendarViewVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet: "border-border/25 bg-transparent",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type CalendarViewVariantProps = VariantProps<typeof calendarViewVariants>

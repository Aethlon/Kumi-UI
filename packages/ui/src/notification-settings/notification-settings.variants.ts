import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte panel, hairline rows and a segmented level control. */
export const notificationSettingsVariants = cva(
  "flex w-full min-w-0 flex-col rounded-2xl border border-border/35 bg-card p-2 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const notificationSettingsRowVariants = cva(
  "flex min-w-0 items-center justify-between gap-3 px-2 py-2.5 transition-[background-color,color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [&:not(:first-child)]:border-t [&:not(:first-child)]:border-border/35",
  {
    variants: {
      size: { sm: "py-2", md: "" },
    },
    defaultVariants: { size: "md" },
  },
)

export type NotificationSettingsVariantProps = VariantProps<typeof notificationSettingsVariants>
export type NotificationSettingsRowVariantProps = VariantProps<typeof notificationSettingsRowVariants>

import { cva, type VariantProps } from "class-variance-authority"

/* Matte page header band: hairline edge, token surfaces only. */
export const pageHeaderVariants = cva(
  "w-full border-b border-border/35 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      surface: {
        default: "bg-background text-foreground",
        muted: "bg-muted/50 text-foreground",
        borderless: "border-transparent bg-transparent text-foreground",
      },
      size: {
        sm: "px-4 py-4 sm:px-6",
        md: "px-4 py-6 sm:px-6 sm:py-8",
        lg: "px-4 py-8 sm:px-8 sm:py-12",
      },
    },
    defaultVariants: { surface: "default", size: "md" },
  },
)

export const pageHeaderContentVariants = cva("flex w-full flex-col gap-3", {
  variants: {
    align: {
      start: "items-start text-left",
      center: "items-center text-center",
    },
  },
  defaultVariants: { align: "start" },
})

export type PageHeaderVariantProps = VariantProps<typeof pageHeaderVariants>
export type PageHeaderContentVariantProps = VariantProps<typeof pageHeaderContentVariants>

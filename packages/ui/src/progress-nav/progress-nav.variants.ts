import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte shell, hairline item rules, compact orientation chips. */
export const progressNavVariants = cva(
  "flex w-full max-w-full flex-col gap-3 font-normal text-foreground",
  {
    variants: {
      orientation: {
        vertical: "",
        horizontal: "[&_[data-slot=progress-nav-list]]:flex-row [&_[data-slot=progress-nav-list]]:flex-wrap",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { orientation: "vertical", size: "md" },
  },
)

export type ProgressNavVariantProps = VariantProps<typeof progressNavVariants>

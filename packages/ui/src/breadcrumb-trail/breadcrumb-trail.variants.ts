import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: compact reduces descendant text size; surface stays matte. */
export const breadcrumbTrailVariants = cva("w-full max-w-full font-normal", {
  variants: {
    variant: {
      default: "",
      compact: "[&_[data-slot=breadcrumb-list]]:text-xs [&_a]:text-xs",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type BreadcrumbTrailVariantProps = VariantProps<typeof breadcrumbTrailVariants>

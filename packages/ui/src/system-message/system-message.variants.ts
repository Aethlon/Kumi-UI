import { cva, type VariantProps } from "class-variance-authority"

export const systemMessageVariants = cva("flex w-full min-w-0 justify-center", {
  variants: {
    variant: {
      default: "",
      quiet:
        "[&_[data-slot=system-message-pill]]:border-transparent [&_[data-slot=system-message-pill]]:bg-transparent",
    },
    size: {
      sm: "[&_[data-slot=system-message-pill]]:px-2.5 [&_[data-slot=system-message-pill]]:py-1 [&_[data-slot=system-message-pill]]:text-xs",
      md: "[&_[data-slot=system-message-pill]]:px-3 [&_[data-slot=system-message-pill]]:py-1.5 [&_[data-slot=system-message-pill]]:text-sm",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
})

export type SystemMessageVariantProps = VariantProps<typeof systemMessageVariants>

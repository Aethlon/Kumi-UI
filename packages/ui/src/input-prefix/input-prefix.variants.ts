import { cva, type VariantProps } from "class-variance-authority"

export const inputPrefixVariants = cva(
  "group/input-prefix relative flex w-full min-w-0 items-center transition-[background-color,border-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [&>input]:flex-1 [&>input]:pl-9",
  {
    variants: {
      size: {
        sm: "[&>input]:pl-8",
        default: "[&>input]:pl-9",
        lg: "[&>input]:pl-11",
      },
      tone: {
        default: "text-muted-foreground",
        foreground: "text-foreground",
      },
    },
    defaultVariants: { size: "default", tone: "default" },
  },
)

export type InputPrefixVariantProps = VariantProps<typeof inputPrefixVariants>

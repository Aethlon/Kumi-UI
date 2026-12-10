import { cva, type VariantProps } from "class-variance-authority"

/* Wrapper for reaction chips plus the inline emoji picker panel. */
export const emojiReactionsVariants = cva("flex w-full max-w-full min-w-0 flex-col gap-1.5", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type EmojiReactionsVariantProps = VariantProps<typeof emojiReactionsVariants>

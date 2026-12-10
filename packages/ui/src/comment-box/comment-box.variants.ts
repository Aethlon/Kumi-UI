import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte comment shell; flush docks to a thread edge, inline drops chrome. */
export const commentBoxVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-card)] transition-[box-shadow,background-color] duration-200 ease-[var(--ease-smooth)] focus-within:shadow-[var(--shadow-card),0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)]",
  {
    variants: {
      variant: {
        default: "p-2",
        flush: "py-2 rounded-none border-x-0 border-t border-b-0 shadow-none focus-within:shadow-none",
        inline: "rounded-lg border-transparent bg-transparent shadow-none focus-within:shadow-none",
      },
      size: {
        sm: "p-1.5",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

export type CommentBoxVariantProps = VariantProps<typeof commentBoxVariants>

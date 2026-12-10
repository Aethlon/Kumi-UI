import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte menu surface, hairline ring, no palette utilities. */
export const jumpToMessageVariants = cva(
  "absolute top-full left-0 z-10 mt-1.5 flex max-h-72 w-64 max-w-[calc(100vw-2rem)] flex-col gap-0.5 overflow-y-auto rounded-2xl border border-border/35 bg-card p-1.5 shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-popover",
      },
      size: {
        sm: "w-56 [&_[data-slot=jump-to-message-item]]:px-2 [&_[data-slot=jump-to-message-item]]:py-1.5",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type JumpToMessageVariantProps = VariantProps<typeof jumpToMessageVariants>

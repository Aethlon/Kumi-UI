import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: DM bar shell; `minimal` drops the shell and keeps the
   shipped Input surface. */
export const messageInputVariants = cva(
  "flex w-full min-w-0 items-center gap-1.5 rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-card)] transition-[box-shadow,background-color] duration-200 ease-[var(--ease-smooth)] focus-within:shadow-[var(--shadow-card),0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)]",
  {
    variants: {
      variant: {
        default: "",
        minimal: "rounded-none border-transparent bg-transparent shadow-none focus-within:shadow-none",
      },
      size: {
        sm: "px-1.5 py-1",
        md: "px-2 py-1.5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

export type MessageInputVariantProps = VariantProps<typeof messageInputVariants>

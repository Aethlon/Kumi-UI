import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: a hairline matte bar shell around the shipped Input surface. */
export const inputBarVariants = cva(
  "flex w-full min-w-0 items-center gap-1.5 rounded-lg border border-border/35 bg-card text-foreground shadow-[var(--shadow-card)] transition-[box-shadow,background-color] duration-200 ease-[var(--ease-smooth)] focus-within:shadow-[var(--shadow-card),0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)]",
  {
    variants: {
      variant: {
        default: "",
        search: "",
        inline: "border-transparent bg-transparent shadow-none focus-within:shadow-none",
      },
      size: {
        sm: "px-1.5 py-1",
        md: "px-2 py-1.5",
        lg: "px-3 py-2",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

export type InputBarVariantProps = VariantProps<typeof inputBarVariants>

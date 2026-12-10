import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: semantic surfaces, hairline border, no palette utilities. */
export const composerBarVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-card)] transition-[box-shadow,background-color] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none focus-within:shadow-[var(--shadow-card),0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)]",
  {
    variants: {
      variant: {
        default: "",
        inline: "rounded-lg border-transparent bg-transparent shadow-none focus-within:shadow-none",
        flush:
          "rounded-none border-x-0 border-t border-b-0 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-none focus-within:shadow-none",
      },
      density: {
        default: "p-2",
        compact: "p-1.5",
      },
    },
    defaultVariants: { variant: "default", density: "default" },
  }
)

export type ComposerBarVariantProps = VariantProps<typeof composerBarVariants>

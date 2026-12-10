import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: quiet inline indicator; dots reuse the lattice pulse. */
export const typingUsersVariants = cva(
  "inline-flex min-w-0 items-center gap-2 text-sm font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "text-xs",
      },
      size: {
        sm: "text-xs",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const typingUsersDotVariants = cva("block size-1.5 shrink-0 rounded-full bg-muted-foreground/70", {
  variants: {
    tone: {
      muted: "",
      brand: "bg-brand",
    },
  },
  defaultVariants: { tone: "muted" },
})

export type TypingUsersVariantProps = VariantProps<typeof typingUsersVariants>
export type TypingUsersDotVariantProps = VariantProps<typeof typingUsersDotVariants>

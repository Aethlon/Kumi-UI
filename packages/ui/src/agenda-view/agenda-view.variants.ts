import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card, hairline border, no bold. */
export const agendaViewVariants = cva("w-full min-w-0 font-normal text-foreground", {
  variants: {
    variant: {
      default: "rounded-2xl border border-border/35 bg-card p-3 shadow-[var(--shadow-surface)] sm:p-4",
      quiet: "p-1",
    },
    size: {
      sm: "text-xs [&_[data-slot=agenda-view-item]]:py-1.5",
      md: "text-sm",
      lg: "text-sm [&_[data-slot=agenda-view-item]]:py-3",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type AgendaViewVariantProps = VariantProps<typeof agendaViewVariants>

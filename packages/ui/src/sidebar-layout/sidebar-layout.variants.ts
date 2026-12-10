import { cva, type VariantProps } from "class-variance-authority"

export const sidebarLayoutVariants = cva(
  "flex w-full min-w-0 flex-col rounded-2xl border border-border/35 bg-background text-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] sm:flex-row",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-background",
        quiet: "border-transparent bg-transparent shadow-none",
        framed: "border-border/35 bg-card",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type SidebarLayoutVariantProps = VariantProps<typeof sidebarLayoutVariants>

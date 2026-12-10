import { cva, type VariantProps } from "class-variance-authority"

export const sidebarShellVariants = cva(
  "flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border/35 bg-background text-foreground shadow-[var(--shadow-surface)] transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] sm:flex-row",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-background",
        quiet: "border-transparent bg-transparent shadow-none",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const sidebarShellAsideVariants = cva(
  "flex w-full min-w-0 shrink-0 flex-col gap-4 p-3 transition-[background-color,border-color,width] duration-200 ease-[var(--ease-snappy)] sm:w-64",
  {
    variants: {
      variant: {
        default: "border-b border-border/35 bg-background sm:border-b-0 sm:border-e",
        inset: "m-2 rounded-xl border border-border/35 bg-muted/40",
        floating: "m-2 rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]",
        quiet: "border-b border-transparent bg-transparent sm:border-b-0 sm:border-e",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type SidebarShellVariantProps = VariantProps<typeof sidebarShellVariants>
export type SidebarShellAsideVariantProps = VariantProps<typeof sidebarShellAsideVariants>

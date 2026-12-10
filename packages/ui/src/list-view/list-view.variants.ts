import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte panel, hairline dividers, no bold. Density lives here. */
export const listViewVariants = cva("w-full min-w-0 font-normal text-foreground", {
  variants: {
    variant: {
      default: "overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
      quiet: "",
    },
    density: {
      compact: "text-xs [&_[data-slot=list-view-row]]:py-1.5",
      default: "text-sm [&_[data-slot=list-view-row]]:py-2.5",
      spacious: "text-sm [&_[data-slot=list-view-row]]:py-4",
    },
  },
  defaultVariants: { variant: "default", density: "default" },
})

export type ListViewVariantProps = VariantProps<typeof listViewVariants>

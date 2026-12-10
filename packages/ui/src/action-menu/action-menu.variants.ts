import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. `default` maps to an
   outline trigger, `quiet` to a ghost trigger, `panel` wraps the menu in a
   bordered matte card (useful when the menu floats over a stage). */
export const actionMenuVariants = cva("inline-flex max-w-full items-center font-normal text-foreground", {
  variants: {
    variant: {
      default: "",
      quiet: "text-muted-foreground",
      panel: "rounded-2xl border border-border/35 bg-card p-1 shadow-[var(--shadow-surface)]",
    },
    size: { sm: "text-xs", md: "text-sm", lg: "text-sm" },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type ActionMenuVariantProps = VariantProps<typeof actionMenuVariants>

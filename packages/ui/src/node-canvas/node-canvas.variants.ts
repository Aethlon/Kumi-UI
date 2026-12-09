import { cva, type VariantProps } from "class-variance-authority"

export const nodeCanvasVariants = cva(
  "relative flex w-full flex-col overflow-hidden rounded-2xl bg-card text-foreground shadow-[var(--shadow-card)] select-none",
  {
    variants: {
      surface: {
        default: "bg-card",
        embedded: "bg-background shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--border)_45%,transparent)]",
      },
    },
    defaultVariants: {
      surface: "default",
    },
  },
)

export const nodeCanvasCardVariants = cva(
  "group absolute w-[228px] rounded-xl bg-card text-left transition-[box-shadow,background-color] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
  {
    variants: {
      status: {
        idle: "shadow-[var(--shadow-surface),0_0_0_1px_color-mix(in_srgb,var(--border)_50%,transparent)]",
        running:
          "bg-card shadow-[var(--shadow-card),0_0_0_1.5px_var(--foreground)]",
        done: "shadow-[var(--shadow-surface),0_0_0_1px_color-mix(in_srgb,var(--foreground)_38%,transparent)]",
        waiting:
          "shadow-[var(--shadow-surface),0_0_0_1px_color-mix(in_srgb,var(--foreground)_45%,transparent)]",
        error:
          "shadow-[var(--shadow-surface),inset_2px_0_0_var(--foreground),0_0_0_1px_color-mix(in_srgb,var(--foreground)_55%,transparent)]",
      },
      selected: {
        true: "ring-2 ring-foreground shadow-[var(--shadow-modal)]",
        false: "",
      },
    },
    defaultVariants: {
      status: "idle",
      selected: false,
    },
  },
)

export type NodeCanvasVariants = VariantProps<typeof nodeCanvasVariants>
export type NodeCanvasCardVariants = VariantProps<typeof nodeCanvasCardVariants>

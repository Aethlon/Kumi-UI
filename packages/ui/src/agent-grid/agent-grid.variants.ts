import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: uniform matte tiles in a responsive grid (2 cols at 390px). */
export const agentGridVariants = cva("grid w-full min-w-0 gap-2 font-normal", {
  variants: {
    columns: {
      "2": "grid-cols-2",
      "3": "grid-cols-2 sm:grid-cols-3",
      "4": "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
    },
  },
  defaultVariants: { columns: "3" },
})

export const agentGridTileVariants = cva(
  "flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-border/35 bg-card px-2 py-3 text-center transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      state: {
        default: "hover:bg-accent/50",
        selected: "bg-accent/70 ring-1 ring-border/35",
      },
      interactive: {
        true: "cursor-pointer focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-safe:hover:-translate-y-px",
        false: "",
      },
    },
    defaultVariants: { state: "default", interactive: false },
  },
)

export type AgentGridVariantProps = VariantProps<typeof agentGridVariants>
export type AgentGridTileVariantProps = VariantProps<typeof agentGridTileVariants>

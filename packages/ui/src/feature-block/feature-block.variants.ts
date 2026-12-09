import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: semantic surfaces, hairline /35 borders, no palette utilities. */
export const featureBlockVariants = cva("flex w-full flex-col gap-8")

export const featureBlockGridVariants = cva("grid grid-cols-1 gap-4", {
  variants: {
    columns: {
      "2": "sm:grid-cols-2 lg:grid-cols-2",
      "3": "sm:grid-cols-2 lg:grid-cols-3",
      "4": "sm:grid-cols-2 lg:grid-cols-4",
    },
  },
  defaultVariants: { columns: "3" },
})

/* Hover is a subtle lift + brightness only — no stacked shadow. */
export const featureBlockCellVariants = cva(
  "group flex flex-col gap-4 rounded-2xl border border-border/35 bg-card p-5 transition-[background-color,filter,transform] duration-200 ease-[var(--ease-snappy)] hover:-translate-y-0.5 hover:bg-accent/60 hover:brightness-105 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:brightness-100",
)

export const featureBlockIconVariants = cva(
  "inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-brand/10 text-brand [&>svg]:size-5",
)

export type FeatureBlockVariantProps = VariantProps<typeof featureBlockGridVariants>

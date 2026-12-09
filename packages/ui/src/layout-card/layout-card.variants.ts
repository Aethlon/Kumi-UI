import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: hairline border, matte card surface, no bold. The selected
   ring is driven by the root `data-selected` attribute, set in the component. */
export const layoutCardVariants = cva(
  "flex w-full min-w-0 flex-col rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none data-[selected=true]:border-brand/60 data-[disabled=true]:opacity-60",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-muted/40 shadow-none",
      },
      size: {
        default: "gap-3 p-3.5",
        sm: "gap-2.5 p-2.5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

/* Wireframe blocks: token blocks only. Accent blocks carry the primary
   region (media, title); muted blocks carry copy lines and secondary cells. */
export const layoutCardWireframeVariants = cva(
  "block rounded-md transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        muted: "bg-muted/60",
        accent: "bg-accent",
      },
    },
    defaultVariants: { tone: "muted" },
  },
)

export type LayoutCardVariantProps = VariantProps<typeof layoutCardVariants>
export type LayoutCardWireframeVariantProps = VariantProps<typeof layoutCardWireframeVariants>

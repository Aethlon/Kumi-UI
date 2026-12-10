import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte fills, no borders of its own — the parent frame owns the
   outline. Density controls padding/gap so header/footer strips stay fixed. */
export const frameBodyVariants = cva(
  "flex min-w-0 flex-1 flex-col text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none data-[scroll=true]:overflow-y-auto",
  {
    variants: {
      variant: {
        default: "",
        muted: "bg-muted/30",
        card: "bg-card",
      },
      density: {
        flush: "gap-0 p-0",
        compact: "gap-3 p-3",
        comfortable: "gap-4 p-4",
      },
    },
    defaultVariants: { variant: "default", density: "comfortable" },
  },
)

export type FrameBodyVariantProps = VariantProps<typeof frameBodyVariants>

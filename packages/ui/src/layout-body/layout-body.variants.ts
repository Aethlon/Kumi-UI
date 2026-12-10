import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: the page <main> region between LayoutHeader and
   LayoutFooter. No border of its own - the shell owns the structure.
   Density adds page padding when no LayoutWrapper gutters are present;
   scrolling is opt-in so app shells can pin header/footer. */
export const layoutBodyVariants = cva(
  "s02-list-in flex min-h-0 min-w-0 flex-1 flex-col text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] data-[scroll=true]:overflow-y-auto data-[scroll=true]:overscroll-contain data-[scroll=true]:focus-visible:ring-3 data-[scroll=true]:focus-visible:ring-ring/50 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        muted: "bg-muted/30",
        card: "bg-card",
      },
      density: {
        flush: "gap-0 p-0",
        compact: "gap-3 p-3 sm:p-4",
        comfortable: "gap-4 p-4 sm:p-6",
      },
    },
    defaultVariants: { variant: "default", density: "comfortable" },
  },
)

export type LayoutBodyVariantProps = VariantProps<typeof layoutBodyVariants>

import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline ring, no palette utilities.
   Staged motion lives here, driven by the Base UI dialog's `data-open` /
   `data-closed`: dialog-in on enter, a faster dialog-out on exit. The
   backdrop fades separately with s02-overlay-in/out. */
export const onboardingOverlayVariants = cva(
  "relative w-full rounded-2xl border border-border/35 bg-card p-0 text-foreground shadow-[var(--shadow-modal)] data-open:s02-dialog-in data-closed:s02-dialog-out motion-reduce:animate-none",
  {
    variants: {
      variant: {
        default: "",
        brand: "border-brand/45",
      },
      size: {
        sm: "max-w-sm p-4",
        md: "max-w-md p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type OnboardingOverlayVariantProps = VariantProps<
  typeof onboardingOverlayVariants
>

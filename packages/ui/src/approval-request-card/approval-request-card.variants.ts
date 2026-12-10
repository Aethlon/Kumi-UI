import { cva, type VariantProps } from "class-variance-authority"

export const approvalRequestCardVariants = cva(
  "w-full max-w-lg rounded-2xl border border-border/35 bg-card text-card-foreground transition-colors duration-150 ease-[var(--ease-snappy)]",
  {
    variants: {
      density: {
        comfortable: "gap-3.5 p-4",
        compact: "gap-2.5 p-3",
      },
    },
    defaultVariants: { density: "comfortable" },
  },
)

export type ApprovalRequestCardVariantProps = VariantProps<typeof approvalRequestCardVariants>

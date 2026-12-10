import { cva, type VariantProps } from "class-variance-authority"

export const uploadQueueVariants = cva(
  "grid min-w-0 gap-2 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [&_[data-slot=progress-track]]:h-1.5",
  {
    variants: {
      variant: {
        default: "",
        quiet: "",
      },
      size: {
        sm: "[&_[data-slot=upload-queue-item]]:px-2.5 [&_[data-slot=upload-queue-item]]:py-2 [&_[data-slot=upload-queue-item]]:text-xs",
        default: "[&_[data-slot=upload-queue-item]]:px-3 [&_[data-slot=upload-queue-item]]:py-2.5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type UploadQueueVariantProps = VariantProps<typeof uploadQueueVariants>

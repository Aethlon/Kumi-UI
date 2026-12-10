import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Size drives the stage height. */
export const imageCropperVariants = cva(
  "grid w-full max-w-xl gap-3 rounded-2xl p-4 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card",
        quiet: "border border-transparent bg-transparent px-0",
      },
      size: {
        sm: "[&_[data-slot=image-cropper-stage]]:h-52",
        md: "[&_[data-slot=image-cropper-stage]]:h-72",
        lg: "[&_[data-slot=image-cropper-stage]]:h-96",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ImageCropperVariantProps = VariantProps<typeof imageCropperVariants>

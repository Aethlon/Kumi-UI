import { cva, type VariantProps } from "class-variance-authority"

/* Portal host wrapper: `contents` by default so it never affects layout. */
export const portalVariants = cva("", {
  variants: {
    variant: {
      default: "[display:contents]",
      block: "block",
    },
  },
  defaultVariants: { variant: "default" },
})

export type PortalVariantProps = VariantProps<typeof portalVariants>

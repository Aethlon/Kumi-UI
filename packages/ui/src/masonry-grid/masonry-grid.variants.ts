import { cva, type VariantProps } from "class-variance-authority"

/* CSS-columns masonry: column count scales up, items avoid breaking inside. */
export const masonryGridVariants = cva("w-full min-w-0", {
  variants: {
    columns: {
      "2": "columns-2",
      "3": "columns-2 sm:columns-3",
      "4": "columns-2 md:columns-3 lg:columns-4",
    },
    gap: {
      sm: "gap-3 [&>*]:mb-3",
      md: "gap-4 [&>*]:mb-4",
      lg: "gap-6 [&>*]:mb-6",
    },
  },
  defaultVariants: { columns: "3", gap: "md" },
})

export type MasonryGridVariantProps = VariantProps<typeof masonryGridVariants>

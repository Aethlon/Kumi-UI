import type { VariantProps } from "class-variance-authority"

import { buttonVariants } from "../button/button"

/*
 * Load More styling is Button styling: the variant map is the Button
 * variant map, re-exported here so consumers import one namespaced type
 * from this folder. No second button skin is defined.
 */
export const loadMoreVariants = buttonVariants

export type LoadMoreVariantProps = VariantProps<typeof buttonVariants>

import { cn } from "@kumi/utils"

import { proseVariants, type ProseVariantProps } from "./prose.variants"
import type { ProseProps } from "./prose.types"

function Prose({ size, className, children, ...props }: ProseProps & ProseVariantProps) {
  return (
    <div data-slot="prose" className={cn(proseVariants({ size }), className)} {...props}>
      {children}
    </div>
  )
}

export { Prose }

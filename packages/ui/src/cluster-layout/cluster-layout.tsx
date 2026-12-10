import { cn } from "@kumi/utils"

import { clusterLayoutVariants, type ClusterLayoutVariantProps } from "./cluster-layout.variants"
import type { ClusterLayoutProps } from "./cluster-layout.types"

function ClusterLayout({
  size,
  align,
  justify,
  className,
  children,
  ...props
}: ClusterLayoutProps & ClusterLayoutVariantProps) {
  return (
    <div
      data-slot="cluster-layout"
      data-align={align ?? "center"}
      data-justify={justify ?? "start"}
      className={cn(clusterLayoutVariants({ size, align, justify }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { ClusterLayout }

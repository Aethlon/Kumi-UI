import { useEffect, useState } from "react"
import { createPortal } from "react-dom"

import { cn } from "@kumi/utils"

import { portalVariants, type PortalVariantProps } from "./portal.variants"
import type { PortalProps } from "./portal.types"

function Portal({
  children,
  container,
  target,
  disabled = false,
  variant,
  className,
}: PortalProps & PortalVariantProps) {
  const [host, setHost] = useState<Element | DocumentFragment | null>(null)

  useEffect(() => {
    if (disabled) {
      setHost(null)
      return
    }
    let resolved: Element | DocumentFragment | null = container ?? null
    if (!resolved && target) {
      try {
        resolved = document.querySelector(target)
      } catch {
        resolved = null
      }
    }
    setHost(resolved ?? document.body)
  }, [container, target, disabled])

  const wrapper = (
    <div
      data-slot="portal"
      data-disabled={disabled || undefined}
      data-target={host && host !== document.body ? "custom" : "body"}
      className={cn(portalVariants({ variant }), className)}
    >
      {children}
    </div>
  )

  if (disabled) return wrapper
  if (!host) return null
  return createPortal(wrapper, host)
}

export { Portal }

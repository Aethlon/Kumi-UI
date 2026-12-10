import { useEffect, useRef } from "react"

import { cn } from "@kumi/utils"

import { focusScopeVariants, type FocusScopeVariantProps } from "./focus-scope.variants"
import type { FocusScopeProps } from "./focus-scope.types"

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function getFocusable(root: HTMLElement | null): HTMLElement[] {
  if (!root) return []
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) => !element.hasAttribute("disabled") && element.getAttribute("aria-hidden") !== "true",
  )
}

function FocusScope({
  children,
  enabled = true,
  loop = true,
  autoFocus = true,
  restoreFocus = true,
  onEscape,
  variant,
  className,
  onKeyDown,
  ...props
}: FocusScopeProps & FocusScopeVariantProps) {
  const ref = useRef<HTMLDivElement>(null)
  const restoreTarget = useRef<Element | null>(null)
  const onEscapeRef = useRef(onEscape)
  onEscapeRef.current = onEscape

  useEffect(() => {
    if (!enabled) return undefined
    restoreTarget.current = restoreFocus ? document.activeElement : null
    if (autoFocus) {
      const items = getFocusable(ref.current)
      const target = items[0] ?? ref.current
      target?.focus()
    }
    return () => {
      if (!restoreFocus) return
      const target = restoreTarget.current
      if (target instanceof HTMLElement && document.contains(target)) {
        target.focus()
      }
    }
  }, [enabled, autoFocus, restoreFocus])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    if (event.key === "Escape") {
      onEscapeRef.current?.()
      return
    }
    if (event.key !== "Tab" || !enabled) return
    const items = getFocusable(ref.current)
    if (items.length === 0) {
      event.preventDefault()
      ref.current?.focus()
      return
    }
    const active = document.activeElement
    const first = items[0]!
    const last = items[items.length - 1]!
    if (!loop) return
    if (event.shiftKey && (active === first || active === ref.current)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (active === last || active === ref.current)) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div
      ref={ref}
      data-slot="focus-scope"
      data-enabled={enabled ? "true" : "false"}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className={cn(focusScopeVariants({ variant }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { FocusScope }

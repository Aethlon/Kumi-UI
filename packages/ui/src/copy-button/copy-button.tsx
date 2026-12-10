import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Copy } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

/*
 * CopyButton — clipboard write with a copy → check morph.
 * Icon crossfades/scales via AnimatePresence, label flips to the
 * copied label, then resets after 1600ms (same cadence as
 * MessageActions). Icons follow the current tree: Phosphor Copy
 * (weight="light") + the lib CheckIcon wrapper.
 */
function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  variant = "outline",
  size = "default",
  onCopy,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "onClick"> & {
  text: string
  label?: string
  copiedLabel?: string
  onCopy?: () => void
}) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* clipboard unavailable */
    }
    onCopy?.()
    setCopied(true)
  }

  const showLabel = label !== ""

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleCopy}
      data-copied={copied || undefined}
      aria-label={copied ? copiedLabel : label || "Copy"}
      className={cn(showLabel && "min-w-28", "max-sm:min-h-11 max-sm:min-w-11", className)}
      {...props}
    >
      <span
        className="relative inline-flex size-4 shrink-0 items-center justify-center"
        aria-hidden
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "check" : "copy"}
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15, ease: [0.25, 1, 0.5, 1] }}
          >
            {copied ? (
              <CheckIcon className="text-brand" />
            ) : (
              <Copy size={16} weight="light" />
            )}
          </motion.span>
        </AnimatePresence>
      </span>
      {showLabel ? (
        <span aria-live="polite">{copied ? copiedLabel : label}</span>
      ) : null}
    </Button>
  )
}

export { CopyButton }

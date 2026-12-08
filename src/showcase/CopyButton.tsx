import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import { Copy } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { CheckIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

const COPY_FEEDBACK_MS = 1600

/*
 * CopyButton — copy with a Linear-style completion morph.
 * The icon crossfades to a check and the label flips to
 * "Copied", then the button resets on an eased tween.
 * No springs.
 */
function CopyButton({
  value,
  className,
  ...props
}: React.ComponentProps<typeof Button> & { value: string }) {
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current)
    }
  }, [])

  async function handleCopy() {
    if (copied) return
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const el = document.createElement("textarea")
      el.value = value
      el.style.position = "fixed"
      el.style.opacity = "0"
      document.body.appendChild(el)
      el.select()
      document.execCommand("copy")
      document.body.removeChild(el)
    }
    setCopied(true)
    if (resetTimer.current) window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(
      () => setCopied(false),
      COPY_FEEDBACK_MS
    )
  }

  return (
    <Button
      variant="outline"
      onClick={handleCopy}
      aria-label={copied ? "Copied" : `Copy ${value}`}
      className={cn("min-w-28", className)}
      {...props}
    >
      <span
        className="relative inline-flex size-4 shrink-0 items-center justify-center"
        aria-hidden
      >
        <motion.span
          className="absolute inset-0 flex items-center justify-center"
          animate={copied ? { scale: 0.5, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        >
          <Copy size={16} weight="light" />
        </motion.span>
        <motion.span
          className="absolute inset-0 flex items-center justify-center"
          animate={copied ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        >
          <CheckIcon />
        </motion.span>
      </span>
      <span className="relative inline-flex min-w-11 justify-center" aria-live="polite">
        <span
          className={cn(
            "inline-flex transition-opacity duration-150 ease-[var(--ease-snappy)]",
            copied ? "opacity-0" : "opacity-100"
          )}
        >
          Copy
        </span>
        <span
          className={cn(
            "absolute inset-0 inline-flex items-center justify-center transition-all duration-150 ease-[var(--ease-snappy)]",
            copied
              ? "translate-y-0 opacity-100"
              : "translate-y-1.5 opacity-0"
          )}
        >
          Copied
        </span>
      </span>
    </Button>
  )
}

export { CopyButton }

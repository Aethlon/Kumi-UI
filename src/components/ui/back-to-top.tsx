import * as React from "react"
import { ArrowUp } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function BackToTop({
  threshold = 400,
  className,
}: {
  threshold?: number
  className?: string
}) {
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > threshold)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [threshold])

  function scrollTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
  }

  return (
    <Button
      data-slot="back-to-top"
      size="icon"
      variant="secondary"
      aria-label="Back to top"
      onClick={scrollTop}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed right-6 bottom-6 z-50 shadow-[var(--shadow-modal)] transition-all duration-300 ease-[var(--ease-smooth)]",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        className,
      )}
    >
      <ArrowUp size={16} weight="light" />
    </Button>
  )
}

export { BackToTop }

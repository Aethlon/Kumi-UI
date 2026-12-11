import * as React from "react"

import { RequestCard } from "@kumi/ui/request-card"

export default function RequestCardDemo() {
  const [copied, setCopied] = React.useState("")
  const [open, setOpen] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => {
      setOpen((current) => !current)
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="flex w-full max-w-xl flex-col gap-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <RequestCard
        method="POST"
        url="https://api.kumi.dev/v1/checkout?coupon=WELCOME10"
        queryParams={{ coupon: "WELCOME10", currency: "USD" }}
        headers={[
          { name: "content-type", value: "application/json" },
          { name: "authorization", value: "Bearer ••••••••" },
          { name: "idempotency-key", value: "pay_8f2ka91" },
        ]}
        body={'{\n  "amountCents": 12900,\n  "currency": "USD"\n}'}
        open={open}
        onOpenChange={setOpen}
        onCopy={setCopied}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {copied ? `COPIED: ${copied}` : open ? "HEADERS OPEN" : "HEADERS COLLAPSED"}
      </p>
    </div>
  )
}

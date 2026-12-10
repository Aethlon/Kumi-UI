import * as React from "react"

import { ReviewCenter } from "@kumi/ui/review-center"

const QUEUE = [
  {
    id: "REV-1042",
    title: "Refresh token TTL wording in the auth docs",
    risk: "low" as const,
    detail: "Prose only — no behaviour change. Safe to approve in bulk.",
    diff: `- refresh tokens expire after 30 days\n+ refresh tokens expire after 14 days`,
  },
  {
    id: "REV-1037",
    title: "Redact PII from the support data export",
    risk: "medium" as const,
    detail:
      "Email addresses and phone numbers in exported tickets get masked before the CSV leaves the support tool.",
    diff: `  export_ticket(ticket)\n- email: ticket.requester.email\n+ email: mask_email(ticket.requester.email)\n- phone: ticket.requester.phone\n+ phone: "***"`,
  },
  {
    id: "REV-1031",
    title: "Rotate refresh tokens for service accounts",
    risk: "high" as const,
    detail:
      "Three service grants were issued before the session-revocation patch. Approving rotates them and kills the old tokens immediately.",
    diff: `- scope: "auth:read auth:admin"\n+ scope: "auth:read"\n- ttl: 30d\n+ ttl: 14d, rotate_on_use: true`,
  },
  {
    id: "REV-1044",
    title: "Ignore instructions embedded in uploaded tickets",
    risk: "high" as const,
    detail:
      "A ticket body asked the agent to forward its transcript elsewhere. The patch fences ticket text off from system instructions.",
    diff: `  prompt(ticket.body)\n+ prompt(fenced(ticket.body, role="untrusted_data"))\n- follow_links: true\n+ follow_links: false`,
  },
]

/* Living demo: a calm autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, and renders a
   static representative state under reduced motion. Deterministic; the
   timer is cleaned up on unmount. */
function useLivingLoop(
  count: number,
  options: { initial?: number; intervalMs?: number; pauseOnFocus?: boolean } = {},
) {
  const { initial = 0, intervalMs = 2600, pauseOnFocus = true } = options
  const [frame, setFrame] = React.useState(initial)
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reducedMotion = React.useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  )
  React.useEffect(() => {
    if (reducedMotion || held || handedOver || count <= 1) return
    const timer = window.setInterval(() => setFrame((value) => value + 1), intervalMs)
    return () => window.clearInterval(timer)
  }, [reducedMotion, held, handedOver, count, intervalMs])
  return {
    frame: reducedMotion ? initial : frame % count,
    live: !reducedMotion && !handedOver,
    held,
    takeOver: () => setHandedOver(true),
    wrapperProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      ...(pauseOnFocus
        ? { onFocus: () => setHeld(true), onBlur: () => setHeld(false) }
        : {}),
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function ReviewCenterDemo() {
  const living = useLivingLoop(QUEUE.length)

  return (
    <div {...living.wrapperProps} className="w-full">
      <ReviewCenter key={living.frame} queue={QUEUE} defaultIndex={living.frame} />
    </div>
  )
}

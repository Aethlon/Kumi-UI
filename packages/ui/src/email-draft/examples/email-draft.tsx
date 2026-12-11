import * as React from "react"

import { EmailDraft } from "@kumi/ui/email-draft"

const DRAFTS = [
  {
    subject: "Post-incident summary: RELAY-0420 backoff fix",
    recipients: ["ops@aethlon.xyz", "incident-team@aethlon.xyz"],
    initialBody:
      "Hi team,\n\nWe deployed the bounded retry cap across eu-west ingress. P95 latency has returned to 210 ms with zero dropped spans.\n\nBest,\nAtlas",
    initialAttachments: ["trace-A013F.json"],
  },
  {
    subject: "Weekly digest: relay health and queue depth",
    recipients: ["digest@aethlon.xyz", "ops@aethlon.xyz"],
    initialBody:
      "Hi all,\n\nQueue depth held under 40 across every region this week. One blip in eu-west cleared itself inside the retry window.\n\nThanks,\nAtlas",
    initialAttachments: ["health-W42.csv", "queue-chart.png"],
  },
] as const

export default function EmailDraftDemo() {
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(0)
  const [note, setNote] = React.useState("")

  // Calm autoplay: the draft under review advances every 2.6s. Pauses on
  // hover/focus, hands over permanently on the first interaction (typing,
  // tone, recipient or attachment changes stay put), and never runs under
  // prefers-reduced-motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => setStep((value) => (value + 1) % DRAFTS.length), 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  const draft = DRAFTS[step]

  return (
    <div
      className="flex w-full max-w-lg flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <EmailDraft
        key={draft.subject}
        recipients={[...draft.recipients]}
        subject={draft.subject}
        initialBody={draft.initialBody}
        initialAttachments={[...draft.initialAttachments]}
        onSend={({ to }) => {
          setStopped(true)
          setNote(`Sent to ${to}`)
        }}
      />
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        {note || `reviewing: ${draft.subject}`}
      </span>
    </div>
  )
}

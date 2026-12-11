import * as React from "react"

import { UserFeedbackCard } from "@kumi/ui/user-feedback-card"

const LOOP_MS = 2600

/* Living demo loop: cycles an unrated card, a glowing pre-filled card and a
   critical pre-filled card every 2.6s. Hover/focus pauses it, any user
   interaction hands over for good, and reduced motion never starts it
   (the unrated card is representative). Each phase remounts with its own
   defaults so the submitted morph always starts from the form. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setEngaged(true),
    },
  }
}

const PHASES = [
  {
    prompt: "How was the incident summary?",
    description: "Your rating tunes the next draft — a line on what missed helps most.",
    defaultRating: 0,
    defaultComment: "",
  },
  {
    prompt: "How was the incident summary?",
    description: "Your rating tunes the next draft — a line on what missed helps most.",
    defaultRating: 5,
    defaultComment: "Exactly what I needed.",
  },
  {
    prompt: "How was the deploy note?",
    description: "Your rating tunes the next draft — a line on what missed helps most.",
    defaultRating: 2,
    defaultComment: "Wanted the rollback step up front.",
  },
]

export default function UserFeedbackCardDemo() {
  const [phase, setPhase] = React.useState(0)
  const { pauseProps } = useLivingLoop(() => {
    setPhase((value) => (value + 1) % PHASES.length)
  })
  const current = PHASES[phase]

  return (
    <div {...pauseProps}>
      <UserFeedbackCard
        key={`${phase}-${current.defaultRating}`}
        prompt={current.prompt}
        description={current.description}
        defaultRating={current.defaultRating}
        defaultComment={current.defaultComment}
      />
    </div>
  )
}

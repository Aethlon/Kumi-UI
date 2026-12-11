import * as React from "react"

import { GroupChat, type GroupChatMember } from "@kumi/ui/group-chat"

const MEMBERS: GroupChatMember[] = [
  { name: "Miko Tanaka", tone: "sky" },
  { name: "Keropunk", tone: "emerald" },
  { name: "Yuki Oni", tone: "rose" },
  { name: "Ada Lovelace", tone: "amber" },
  { name: "Grace Hopper", tone: "violet" },
  { name: "Alan Turing", tone: "brand" },
]

const UNREAD_SEQUENCE = [3, 4, 6, 0] as const

export default function GroupChatExample() {
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(0)
  const [lastAction, setLastAction] = React.useState("No actions yet")
  const unread = UNREAD_SEQUENCE[step % UNREAD_SEQUENCE.length]

  // Calm autoplay: the unread count ticks 3 → 4 → 6 → read (0) every 2.6s,
  // each change restaging the badge. Pauses on hover/focus, hands over
  // permanently on the first press of either header action, and never runs
  // under prefers-reduced-motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => setStep((value) => value + 1), 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <GroupChat
        name="Design crit"
        topic="Daily critiques and launch prep"
        members={MEMBERS}
        memberCount={48}
        onlineCount={12}
        unreadCount={unread}
        onMembers={() => setLastAction("Members opened")}
        onSettings={() => setLastAction("Settings opened")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {lastAction} - {unread} unread
      </p>
    </div>
  )
}

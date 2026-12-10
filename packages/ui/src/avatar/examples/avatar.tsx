import * as React from "react"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@kumi/ui/avatar"
import { useDemoValues } from "@kumi/ui/playground"

type AvatarValues = { size: "sm" | "default" | "lg" }

function svgDataUri(markup: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(markup)}`
}

const FUNKY_AVATARS = [
  {
    name: "Miko",
    initials: "MK",
    src: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs><rect width="64" height="64" rx="32" fill="url(#g1)"/><path d="M14 27 L19 10 L29 19 L35 19 L45 10 L50 27 Z" fill="#18181b"/><circle cx="32" cy="36" r="15" fill="#fde6d8"/><path d="M16 34 C16 20 48 20 48 34 C44 27 20 27 16 34 Z" fill="#18181b"/><circle cx="26" cy="36" r="2.2" fill="#09090b"/><path d="M35 36 Q38 33 41 36" stroke="#09090b" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="22.5" cy="40.5" rx="2.6" ry="1.3" fill="#fb7185" opacity=".7"/><ellipse cx="41.5" cy="40.5" rx="2.6" ry="1.3" fill="#fb7185" opacity=".7"/><path d="M29 42 Q32 45 35 42" stroke="#09090b" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="48" cy="18" r="2.5" fill="#fef08a"/></svg>`,
    ),
  },
  {
    name: "Keropunk",
    initials: "KP",
    src: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#0d9488"/></linearGradient></defs><rect width="64" height="64" rx="32" fill="url(#g2)"/><line x1="32" y1="8" x2="32" y2="17" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="8" r="3" fill="#fef08a"/><circle cx="23" cy="24" r="6" fill="#a7f3d0"/><circle cx="41" cy="24" r="6" fill="#a7f3d0"/><ellipse cx="32" cy="37" rx="18" ry="14" fill="#6ee7b7"/><rect x="17" y="29" width="30" height="9" rx="4.5" fill="#09090b"/><rect x="20" y="31.5" width="10" height="4" rx="2" fill="#38bdf8"/><rect x="34" y="31.5" width="10" height="4" rx="2" fill="#38bdf8"/><path d="M25 43 Q32 48 39 43" stroke="#064e3b" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
    ),
  },
  {
    name: "Yuki Oni",
    initials: "YO",
    src: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fb7185"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><rect width="64" height="64" rx="32" fill="url(#g3)"/><path d="M19 20 L16 9 L25 17 Z" fill="#fef3c7"/><path d="M45 20 L48 9 L39 17 Z" fill="#fef3c7"/><path d="M14 34 L21 17 L32 21 L43 17 L50 34 Z" fill="#fafafa"/><circle cx="32" cy="36" r="14.5" fill="#fee2e2"/><circle cx="26.5" cy="35" r="3.4" fill="#09090b"/><circle cx="37.5" cy="35" r="3.4" fill="#09090b"/><circle cx="25.5" cy="34" r="1.2" fill="#fff"/><circle cx="36.5" cy="34" r="1.2" fill="#fff"/><path d="M28 43 L32 41 L36 43" stroke="#09090b" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M29.5 42.5 L30.5 45 L31.5 42.5" fill="#fff"/></svg>`,
    ),
  },
  {
    name: "CRT Zero",
    initials: "CZ",
    src: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a78bfa"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><rect width="64" height="64" rx="32" fill="url(#g4)"/><rect x="14" y="18" width="36" height="28" rx="8" fill="#18181b"/><rect x="18" y="22" width="28" height="20" rx="5" fill="#09090b"/><rect x="23" y="29" width="4" height="6" rx="2" fill="#34d399"/><rect x="37" y="29" width="4" height="6" rx="2" fill="#34d399"/><path d="M28 38 H36" stroke="#34d399" stroke-width="2" stroke-linecap="round"/></svg>`,
    ),
  },
] as const

const PRESENCE = [
  { tone: "emerald", label: "Miko is online" },
  { tone: "amber", label: "Miko is away" },
  { tone: "rose", label: "Miko is busy" },
] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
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
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function AvatarDemo() {
  const v = useDemoValues<AvatarValues>("avatar")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % PRESENCE.length))
  const presence = PRESENCE[stage % PRESENCE.length]

  return (
    <div {...loop.loopProps} className="grid justify-items-center gap-6">
      <div className="flex items-center gap-3">
        {FUNKY_AVATARS.slice(0, 3).map((person, index) => (
          <Avatar key={person.initials} size={v.size}>
            <AvatarImage src={person.src} alt={person.name} />
            <AvatarFallback>{person.initials}</AvatarFallback>
            {index === 0 ? <AvatarBadge tone={presence.tone} /> : null}
          </Avatar>
        ))}
      </div>
      <AvatarGroup>
        {FUNKY_AVATARS.map((person) => (
          <Avatar key={person.initials} size={v.size}>
            <AvatarImage src={person.src} alt={person.name} />
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+4</AvatarGroupCount>
      </AvatarGroup>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {presence.label}
      </p>
    </div>
  )
}

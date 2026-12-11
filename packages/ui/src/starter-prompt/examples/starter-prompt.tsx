import * as React from "react"
import {
  ChartLineIcon as ChartLine,
  SettingsIcon as Gear,
  ActivityIcon as Pulse,
  SparkleIcon as Sparkle,
} from "@kumi/icons"

import { StarterPrompt, StarterPromptGroup } from "@kumi/ui/starter-prompt"

const PROMPTS = [
  {
    title: "Refactor settings",
    description: "Consolidate panels using existing tokens",
    icon: <Gear weight="light" />,
  },
  {
    title: "Summarize runs",
    description: "What changed in the last 24 hours",
    icon: <Pulse weight="light" />,
  },
  {
    title: "Chart throughput",
    description: "Plot runs per minute as a line chart",
    icon: <ChartLine weight="light" />,
  },
  {
    title: "Draft a brief",
    description: "Turn the findings into an operator note",
    icon: <Sparkle weight="light" />,
  },
] as const

/* Living preview: the suggested highlight advances on a calm 2.6s loop. It
   pauses on hover or focus, hands over permanently on the first interaction,
   and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function StarterPromptDemo() {
  const [suggested, setSuggested] = React.useState(0)
  const [chosen, setChosen] = React.useState<string>("Nothing chosen yet")
  const loop = useLivingLoop(() => {
    setSuggested((current) => (current + 1) % PROMPTS.length)
  })

  return (
    <div {...loop} className="flex w-full min-w-0 max-w-lg flex-col gap-3">
      <StarterPromptGroup>
        {PROMPTS.map((prompt, index) => (
          <StarterPrompt
            key={prompt.title}
            title={prompt.title}
            description={prompt.description}
            icon={prompt.icon}
            aria-label={
              suggested === index ? `${prompt.title}, suggested` : prompt.title
            }
            className={
              suggested === index
                ? "bg-accent text-accent-foreground shadow-[var(--shadow-surface)] ring-1 ring-brand/60"
                : undefined
            }
            onClick={() => {
              setSuggested(index)
              setChosen(`Chosen: ${prompt.title}`)
            }}
          />
        ))}
      </StarterPromptGroup>
      <p
        role="status"
        className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums"
      >
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
        <span className="truncate">
          Suggested: {PROMPTS[suggested]?.title} · {chosen}
        </span>
      </p>
    </div>
  )
}

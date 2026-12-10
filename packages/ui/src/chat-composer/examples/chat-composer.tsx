import * as React from "react"

import { ChatComposer } from "@kumi/ui/chat-composer"

type SentPayload = {
  prompt: string
  model: string
  apps: string[]
  requireApproval: boolean
}

const MODEL_SETS = [
  ["Kumi-4.5 Sonnet", "Kumi-4.5 Haiku", "o3-reasoning"],
  ["Kumi-4.5 Haiku", "o3-reasoning", "Kumi-4.5 Sonnet"],
  ["o3-reasoning", "Kumi-4.5 Sonnet", "Kumi-4.5 Haiku"],
]

const APP_SETS = [
  ["GitHub", "Linear", "Postgres"],
  ["Slack", "Sentry", "GitHub"],
  ["Postgres", "Linear"],
]

const PLACEHOLDERS = [
  "Ask the agent to inspect, plan, or ship…",
  "Summarize the failing deploy…",
  "Draft a migration plan for review…",
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ChatComposerDemo() {
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [sent, setSent] = React.useState<SentPayload[]>([])

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % MODEL_SETS.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  const models = MODEL_SETS[step] as string[]
  const apps = APP_SETS[step] as string[]
  const placeholder = PLACEHOLDERS[step] as string
  const last = sent[0]

  return (
    <div
      className="grid w-full min-w-0 max-w-xl gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <ChatComposer
        models={models}
        apps={apps}
        placeholder={placeholder}
        onSend={(payload) => {
          setStopped(true)
          setSent((current) => [payload, ...current].slice(0, 2))
        }}
      />
      <div
        aria-live="polite"
        className="min-h-9 rounded-lg border border-border/35 bg-background px-3 py-2 font-dotmatrix text-[0.7rem] break-words text-muted-foreground"
      >
        {last ? (
          <span key={`${last.prompt}-${sent.length}`} className="s02-pop-in inline-block">
            sent · {last.model} · {last.apps.length} app{last.apps.length === 1 ? "" : "s"}
            {last.requireApproval ? " · approval" : " · auto-run"} · {last.prompt}
          </span>
        ) : (
          "Nothing sent yet · the composer cycles its model, app set and placeholder every 2.8s"
        )}
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Toggle an app, switch the model, or send a prompt and the loop hands over to you.
      </p>
    </div>
  )
}

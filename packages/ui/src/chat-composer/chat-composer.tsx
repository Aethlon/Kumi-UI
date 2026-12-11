import * as React from "react"
import {
  MicrophoneIcon as Microphone,
  PaperPlaneTiltIcon as PaperPlaneTilt,
  PlugsIcon as Plugs,
  ShieldCheckIcon as ShieldCheck,
} from "@kumi/icons"

import { AgentSurface } from "../agent-ui"
import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { cn } from "@kumi/utils"

function ChatComposer({
  models = ["Kumi-4.5 Sonnet", "Kumi-4.5 Haiku", "o3-reasoning"],
  apps = ["GitHub", "Linear", "Postgres"],
  placeholder = "Ask the agent to inspect, plan, or ship…",
  onSend,
  className,
}: {
  models?: string[]
  apps?: string[]
  placeholder?: string
  onSend?: (payload: {
    prompt: string
    model: string
    apps: string[]
    requireApproval: boolean
  }) => void
  className?: string
}) {
  const [prompt, setPrompt] = React.useState("")
  const [modelIdx, setModelIdx] = React.useState(0)
  const [enabledApps, setEnabledApps] = React.useState<string[]>(() => apps.slice(0, 1))
  const [requireApproval, setRequireApproval] = React.useState(true)
  const [dictating, setDictating] = React.useState(false)

  function toggleApp(app: string) {
    setEnabledApps((prev) =>
      prev.includes(app) ? prev.filter((item) => item !== app) : [...prev, app],
    )
  }

  function submit() {
    const clean = prompt.trim()
    if (!clean) return
    onSend?.({
      prompt: clean,
      model: models[modelIdx] ?? models[0],
      apps: enabledApps,
      requireApproval,
    })
    setPrompt("")
  }

  return (
    <AgentSurface
      data-slot="chat-composer"
      data-approval={requireApproval ? "required" : "auto"}
      data-dictating={dictating || undefined}
      className={cn(
        "max-w-xl gap-2 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] focus-within:shadow-[var(--shadow-modal),0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)]",
        className,
      )}
    >
      <div role="group" aria-label="Connected apps" className="flex flex-wrap items-center gap-1.5 border-b border-border/25 pb-2">
        {apps.map((app) => {
          const active = enabledApps.includes(app)
          return (
            <button
              key={app}
              type="button"
              aria-pressed={active}
              onClick={() => toggleApp(app)}
              className={cn(
                "inline-flex min-h-11 touch-manipulation items-center gap-1 rounded-md px-2 py-1 font-dotmatrix text-[0.65rem] transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-6",
                active
                  ? "bg-foreground text-background hover:bg-foreground/90"
                  : "bg-muted/45 text-muted-foreground hover:text-foreground",
              )}
            >
              <Plugs size={11} weight="light" aria-hidden />
              {app}
            </button>
          )
        })}
      </div>

      <Textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault()
            submit()
          }
        }}
        rows={2}
        placeholder={placeholder}
        aria-label="Chat composer prompt"
        className="min-h-14 resize-none overscroll-contain bg-transparent px-1 py-1 shadow-none hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            size="xs"
            variant="secondary"
            onClick={() => setModelIdx((i) => (i + 1) % models.length)}
            className="min-h-11 font-dotmatrix text-[0.65rem] sm:min-h-6"
          >
            {models[modelIdx]}
          </Button>
          <Button
            size="xs"
            variant={requireApproval ? "secondary" : "ghost"}
            aria-pressed={requireApproval}
            onClick={() => setRequireApproval((v) => !v)}
            className="min-h-11 gap-1 font-dotmatrix text-[0.65rem] sm:min-h-6"
          >
            <ShieldCheck size={12} weight="light" aria-hidden />
            {requireApproval ? "Ask approval" : "Auto-run"}
          </Button>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            size="icon-sm"
            variant={dictating ? "default" : "ghost"}
            aria-pressed={dictating}
            aria-label={dictating ? "Stop voice input" : "Start voice input"}
            onClick={() => setDictating((v) => !v)}
            className="size-11 shrink-0 sm:size-7"
          >
            <Microphone size={15} weight="light" />
          </Button>
          <Button
            size="sm"
            disabled={!prompt.trim()}
            onClick={submit}
            aria-label="Send message"
            className="min-h-11 gap-1.5 sm:min-h-7"
          >
            <PaperPlaneTilt size={14} weight="light" aria-hidden />
            Send
          </Button>
        </div>
      </div>
    </AgentSurface>
  )
}

export { ChatComposer }

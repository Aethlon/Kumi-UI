import * as React from "react"
import { PaperclipIcon as Paperclip } from "@kumi/icons"

import { AgentModeSelector } from "@kumi/ui/agent-mode-selector"
import { AttachmentTray, type Attachment } from "@kumi/ui/attachment-tray"
import { Bubble, BubbleContent } from "@kumi/ui/bubble"
import { IconButton } from "@kumi/ui/icon-button"
import { PromptComposer } from "@kumi/ui/prompt-composer"
import { StreamingText } from "@kumi/ui/streaming-text"
import { useDemoValues } from "@kumi/ui/playground"

type PromptComposerValues = { streaming: boolean }

type Turn = { id: number; role: "user" | "agent"; text: string }

const REPLY =
  "Done — the composer now keeps its footer readable at 390px and the send button swaps to stop while streaming."

const POOL: Attachment[] = [
  { id: "a1", name: "reference.png", meta: "1.2 MB" },
  { id: "a2", name: "brief.md", meta: "8 KB" },
  { id: "a3", name: "tokens.json", meta: "12 KB" },
]

const DRAFTS: { text: string; attachments: number }[] = [
  { text: "Make this interface more minimal using our design system.", attachments: 1 },
  { text: "Keep the footer readable at 390px.", attachments: 2 },
  { text: "Swap the send button for stop while streaming.", attachments: 0 },
  { text: "Let me attach a file mid-draft.", attachments: 3 },
]

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: a draft and its attachment tray advance every 2.8s, so the
   inline tray reveal and the counter tween on their own. Pauses on
   hover/focus, hands over for good on interaction, static under reduced motion. */
export default function PromptComposerDemo() {
  const v = useDemoValues<PromptComposerValues>("prompt-composer")
  const [value, setValue] = React.useState("")
  const [attachments, setAttachments] = React.useState<Attachment[]>([
    POOL[0],
  ])
  const [mode, setMode] = React.useState<"ask" | "plan" | "edit" | "agent">(
    "agent"
  )
  const [turns, setTurns] = React.useState<Turn[]>([
    { id: 1, role: "agent", text: "Composer is ready — drop a file or type." },
  ])
  const [streaming, setStreaming] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const nextId = React.useRef(2)
  const startTimer = React.useRef<number | undefined>(undefined)
  const stepRef = React.useRef(0)

  const busy = streaming || Boolean(v.streaming)

  React.useEffect(
    () => () => {
      if (startTimer.current) window.clearTimeout(startTimer.current)
    },
    []
  )

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver || busy) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % DRAFTS.length
      const draft = DRAFTS[stepRef.current]
      setValue(draft.text)
      setAttachments(POOL.slice(0, draft.attachments))
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver, busy])

  function send(text: string) {
    setTurns((current) => [
      ...current.slice(-2),
      { id: nextId.current++, role: "user", text },
    ])
    setValue("")
    setStreaming(true)
    startTimer.current = window.setTimeout(() => {
      setTurns((current) => [
        ...current.slice(-2),
        { id: nextId.current++, role: "agent", text: REPLY },
      ])
      setStreaming(false)
    }, 2600)
  }

  function stop() {
    if (startTimer.current) window.clearTimeout(startTimer.current)
    setStreaming(false)
    setTurns((current) => [
      ...current.slice(-2),
      { id: nextId.current++, role: "agent", text: "Stopped." },
    ])
  }

  function attach() {
    const next = POOL.find(
      (item) => !attachments.some((current) => current.id === item.id)
    )
    if (next) setAttachments((current) => [...current, next])
  }

  const modeLabel = {
    ask: "Answers from context only · no writes",
    plan: "Outlines steps, waits for approval",
    edit: "Edits one file at a time",
    agent: "Runs tools end to end",
  }[mode]

  return (
    <div
      data-living={
        reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3"
    >
      <div className="flex min-w-0 flex-col gap-2 px-1">
        {turns.map((turn) => (
          <div
            key={turn.id}
            className={
              turn.role === "user"
                ? "flex justify-end"
                : "flex justify-start"
            }
          >
            <Bubble
              variant={turn.role === "user" ? "default" : "secondary"}
              align={turn.role === "user" ? "end" : "start"}
              className="s02-pop-in max-w-[88%]"
            >
              <BubbleContent>{turn.text}</BubbleContent>
            </Bubble>
          </div>
        ))}
        {streaming && !v.streaming ? (
          <div className="flex justify-start">
            <Bubble variant="secondary" className="max-w-[88%]">
              <BubbleContent className="text-muted-foreground">
                <StreamingText text={REPLY} speed={22} chunk={3} />
              </BubbleContent>
            </Bubble>
          </div>
        ) : null}
      </div>

      <PromptComposer
        value={value}
        onValueChange={setValue}
        onSubmit={send}
        streaming={busy}
        onStop={stop}
        maxLength={2000}
        placeholder={
          mode === "agent"
            ? "Make this interface more minimal using our design system."
            : "Describe the change…"
        }
        attachments={
          attachments.length > 0 ? (
            <AttachmentTray
              attachments={attachments}
              onRemove={(id) =>
                setAttachments((current) =>
                  current.filter((item) => item.id !== id)
                )
              }
            />
          ) : undefined
        }
        leftActions={
          <div className="flex min-w-0 items-center gap-1.5">
            <AgentModeSelector value={mode} onValueChange={setMode} />
            <IconButton
              label="Attach a file"
              icon={<Paperclip size={15} weight="light" />}
              onClick={attach}
              className="size-11 shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:size-8"
            />
          </div>
        }
        footer={
          <span className="flex min-w-0 items-center gap-2">
            <span className="truncate">{modeLabel}</span>
          </span>
        }
      />
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {busy ? "streaming · esc to stop" : "enter to send · shift+enter newline"}
      </p>
    </div>
  )
}

import * as React from "react"
import { SmileyIcon as Smiley } from "@kumi/icons"

import { IconButton } from "@kumi/ui/icon-button"
import { MessageInput } from "@kumi/ui/message-input"

/* Living example: the draft types itself through sample messages. Pauses on
   hover/focus, hands over permanently on first press, static under
   prefers-reduced-motion. */
const DRAFTS = ["", "On my way", "Running 5 late", "See you at the table"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function MessageInputDemo() {
  const [value, setValue] = React.useState("")
  const [messages, setMessages] = React.useState<string[]>(["Running 5 late — grab a table."])
  const [emojiCount, setEmojiCount] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % DRAFTS.length
      setValue(DRAFTS[stepRef.current])
    }, 2500)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  function submit(text: string) {
    setMessages((current) => [...current.slice(-2), text])
    setValue("")
  }

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on"
      }
      className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <div className="flex flex-col gap-1.5 px-1">
        {messages.map((message, index) => (
          <div key={`${index}-${message}`} className="s02-pop-in flex justify-end">
            <p className="max-w-[88%] rounded-lg bg-muted px-3 py-2 text-sm font-normal text-foreground">
              {message}
            </p>
          </div>
        ))}
      </div>
      <MessageInput
        value={value}
        onValueChange={setValue}
        onSubmit={submit}
        leadingActions={
          <IconButton
            label="Insert emoji"
            icon={<Smiley size={16} weight="light" />}
            onClick={() => setEmojiCount((count) => count + 1)}
            className="size-9 shrink-0 sm:size-8"
          />
        }
      />
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        enter to send · emoji tapped {emojiCount}x
      </p>
    </div>
  )
}

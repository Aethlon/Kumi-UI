import * as React from "react"

import { Input } from "@kumi/ui/input"
import { SendButton } from "@kumi/ui/send-button"

export default function SendButtonDemo() {
  const [text, setText] = React.useState("")
  const [state, setState] = React.useState<"send" | "stop">("send")
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    []
  )

  function send() {
    setState("stop")
    timer.current = window.setTimeout(() => {
      setState("send")
      setText("")
    }, 2400)
  }

  function stop() {
    if (timer.current) window.clearTimeout(timer.current)
    setState("send")
  }

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4">
      <div className="flex items-center gap-2 rounded-xl bg-card p-2 shadow-[var(--shadow-surface)]">
        <Input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Type to enable send…"
          aria-label="Message"
          disabled={state === "stop"}
          className="h-9 min-w-0 flex-1"
        />
        <SendButton
          state={state}
          onSend={send}
          onStop={stop}
          disabled={text.trim().length === 0}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4 px-1">
        <span className="flex items-center gap-2">
          <SendButton disabled onSend={() => undefined} />
          <span className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
            disabled
          </span>
        </span>
        <span className="flex items-center gap-2">
          <SendButton onSend={() => undefined} />
          <span className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
            send
          </span>
        </span>
        <span className="flex items-center gap-2">
          <SendButton state="stop" onStop={() => undefined} />
          <span className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
            stop
          </span>
        </span>
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {state === "stop"
          ? "streaming · click to stop"
          : text.trim()
            ? "ready · click to send"
            : "empty · send disabled"}
      </p>
    </div>
  )
}

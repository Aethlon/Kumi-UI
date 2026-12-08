import * as React from "react"

import { SendButton } from "@/components/ui/send-button"
import { cn } from "@/lib/utils"

function PromptComposer({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  placeholder = "Message the agent…",
  streaming = false,
  onStop,
  attachments,
  leftActions,
  rightActions,
  footer,
  className,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onSubmit?: (value: string) => void
  placeholder?: string
  streaming?: boolean
  onStop?: () => void
  attachments?: React.ReactNode
  leftActions?: React.ReactNode
  rightActions?: React.ReactNode
  footer?: React.ReactNode
  className?: string
}) {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal

  React.useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
  }, [current])

  function submit() {
    const text = current.trim()
    if (!text || streaming) return
    onSubmit?.(text)
    if (value === undefined) setInternal("")
    onValueChange?.("")
  }

  return (
    <div
      data-slot="prompt-composer"
      className={cn(
        "w-full rounded-2xl bg-card p-2 shadow-[var(--shadow-card)] transition-shadow duration-200 ease-[var(--ease-smooth)] focus-within:shadow-[var(--shadow-card),0_0_0_3px_color-mix(in_srgb,var(--brand)_18%,transparent)]",
        className,
      )}
    >
      {attachments ? <div className="px-1.5 pt-1 pb-2">{attachments}</div> : null}
      <textarea
        ref={textareaRef}
        value={current}
        onChange={(event) => {
          if (value === undefined) setInternal(event.target.value)
          onValueChange?.(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault()
            submit()
          }
        }}
        placeholder={placeholder}
        aria-label="Prompt"
        rows={1}
        className="max-h-50 w-full resize-none bg-transparent px-2.5 pt-1.5 pb-2 text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground/70"
      />
      <div className="flex items-center gap-1.5 px-1">
        {leftActions}
        <div className="ml-auto flex items-center gap-1.5">
          {rightActions}
          <SendButton
            state={streaming ? "stop" : "send"}
            onSend={submit}
            onStop={onStop}
            disabled={!streaming && current.trim().length === 0}
          />
        </div>
      </div>
      {footer ? (
        <div className="px-2.5 pt-2 pb-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          {footer}
        </div>
      ) : null}
    </div>
  )
}

export { PromptComposer }

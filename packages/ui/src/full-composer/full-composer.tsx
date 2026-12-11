import * as React from "react"
import { PaperclipIcon as Paperclip } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { AgentModeSelector, type AgentMode } from "../agent-mode-selector/agent-mode-selector"
import { AttachmentTray, type Attachment } from "../attachment-tray/attachment-tray"
import { Button } from "../button/button"
import { PromptComposer } from "../prompt-composer/prompt-composer"
import { fullComposerVariants, type FullComposerVariantProps } from "./full-composer.variants"
import type { FullComposerProps } from "./full-composer.types"

const DEFAULT_POOL: Attachment[] = [
  { id: "full-pool-1", name: "brief.md", meta: "8 KB" },
  { id: "full-pool-2", name: "tokens.json", meta: "12 KB" },
  { id: "full-pool-3", name: "reference.png", meta: "1.2 MB" },
]

const MODE_HINT: Record<AgentMode, string> = {
  ask: "ANSWERS FROM CONTEXT \u00b7 NO WRITES",
  plan: "OUTLINES STEPS \u00b7 WAITS FOR APPROVAL",
  edit: "EDITS ONE FILE AT A TIME",
  agent: "RUNS TOOLS END TO END",
}

function FullComposer({
  className, variant, size, title = "New prompt", value, defaultValue = "",
  placeholder, disabled = false, streaming = false, maxLength = 2000,
  mode, defaultMode = "agent", attachments, defaultAttachments = [],
  attachPool = DEFAULT_POOL, onValueChange, onModeChange, onAttachmentsChange,
  onSubmit, onStop, id,
}: FullComposerProps & FullComposerVariantProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [internalMode, setInternalMode] = React.useState<AgentMode>(defaultMode)
  const [internalAttachments, setInternalAttachments] = React.useState<Attachment[]>(defaultAttachments)
  const currentValue = value ?? internalValue
  const currentMode = mode ?? internalMode
  const currentAttachments = attachments ?? internalAttachments

  function updateValue(next: string) {
    if (value === undefined) setInternalValue(next)
    onValueChange?.(next)
  }

  function updateMode(next: AgentMode) {
    if (mode === undefined) setInternalMode(next)
    onModeChange?.(next)
  }

  function setAttachments(next: Attachment[]) {
    if (attachments === undefined) setInternalAttachments(next)
    onAttachmentsChange?.(next)
  }

  function attachNext() {
    const next = attachPool.find((item) => !currentAttachments.some((c) => c.id === item.id))
    if (next) setAttachments([...currentAttachments, next])
  }

  const modeHint = MODE_HINT[currentMode]

  return (
    <div id={id} data-slot="full-composer" data-mode={currentMode} data-streaming={streaming || undefined} className={cn(fullComposerVariants({ variant, size }), className)}>
      <div className="mb-2 flex min-w-0 flex-wrap items-center gap-2 px-0.5">
        <span className="truncate text-sm font-normal text-foreground">{title}</span>
        <span className="ml-auto flex min-w-0 shrink-0 items-center gap-1.5">
          <AgentModeSelector value={currentMode} onValueChange={updateMode} />
        </span>
      </div>
      <PromptComposer
        value={currentValue}
        onValueChange={updateValue}
        onSubmit={(text) => onSubmit?.({ text, mode: currentMode, attachments: currentAttachments })}
        onStop={onStop}
        streaming={streaming}
        placeholder={placeholder ?? (currentMode === "agent" ? "Describe the task end to end\u2026" : "Describe the change\u2026")}
        disabled={disabled}
        maxLength={maxLength}
        attachments={
          currentAttachments.length > 0 ? (
            <AttachmentTray
              attachments={currentAttachments}
              onRemove={(fid) => setAttachments(currentAttachments.filter((a) => a.id !== fid))}
            />
          ) : undefined
        }
        leftActions={
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Attach a file" disabled={disabled || streaming} onClick={attachNext} className="size-11 shrink-0 text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:size-8">
            <Paperclip size={15} weight="light" aria-hidden />
          </Button>
        }
        footer={
          <span
            key={streaming ? "streaming" : currentMode}
            data-streaming={streaming || undefined}
            className="s02-pop-in inline-flex min-w-0 items-center gap-1.5 truncate"
            aria-live="polite"
          >
            <span
              aria-hidden
              className={streaming ? "s02-breathe size-1.5 shrink-0 rounded-full bg-brand" : "size-1.5 shrink-0 rounded-full bg-muted-foreground/50"}
            />
            <span className="truncate">{streaming ? "AGENT IS RUNNING \u00b7 ENTER IS PAUSED" : modeHint}</span>
          </span>
        }
      />
    </div>
  )
}

export { FullComposer }

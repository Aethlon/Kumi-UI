import * as React from "react"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { OptionSelectorCard } from "../option-selector-card/option-selector-card"
import { CheckIcon, ChevronLeftIcon, OctagonXIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface DecisionOption {
  id: string
  label: string
  description?: string
}

type DecisionOutcome = "approved" | "declined" | "custom"

const OUTCOME_LABEL: Record<DecisionOutcome, string> = {
  approved: "Approved",
  declined: "Declined",
  custom: "Sent",
}

/* DecisionCard — option and custom answer are mutually exclusive, so each
   submit path carries exactly one payload. */
function DecisionCard({
  prompt,
  options,
  defaultSelectedId,
  allowCustomText = true,
  customPlaceholder = "Or type a custom answer…",
  onSubmit,
  className,
}: {
  prompt: string
  options: DecisionOption[]
  defaultSelectedId?: string
  allowCustomText?: boolean
  customPlaceholder?: string
  onSubmit?: (selectedId: string | null, customText: string) => void
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(
    defaultSelectedId ?? null,
  )
  const [customText, setCustomText] = React.useState("")
  const [resolved, setResolved] = React.useState<{
    outcome: DecisionOutcome
    label: string
  } | null>(null)

  function selectOption(id: string) {
    setSelectedId(id)
    setCustomText("")
  }

  function changeCustom(value: string) {
    setCustomText(value)
    if (value) setSelectedId(null)
  }

  function approve() {
    if (!selectedId) return
    const option = options.find((item) => item.id === selectedId)
    setResolved({ outcome: "approved", label: option?.label ?? selectedId })
    onSubmit?.(selectedId, customText.trim())
  }

  function sendCustom() {
    const text = customText.trim()
    if (!text) return
    setResolved({ outcome: "custom", label: text })
    onSubmit?.(null, text)
  }

  function decline() {
    setResolved({ outcome: "declined", label: prompt })
    onSubmit?.(null, "")
  }

  if (resolved) {
    return (
      <div
        data-slot="decision-card"
        data-state={resolved.outcome}
        data-open="true"
        role="status"
        className={cn(
          "s02-pop-in flex w-full max-w-md items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5",
          className,
        )}
      >
        {resolved.outcome === "declined" ? (
          <OctagonXIcon className="size-4 shrink-0 text-rx-rose" />
        ) : (
          <CheckIcon className="size-4 shrink-0 text-rx-emerald" />
        )}
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
          {OUTCOME_LABEL[resolved.outcome]} ·{" "}
          <span className="text-foreground">{resolved.label}</span>
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setResolved(null)}
          className="gap-1 text-muted-foreground"
        >
          <ChevronLeftIcon className="size-3.5" />
          Undo
        </Button>
      </div>
    )
  }

  return (
    <div
      data-slot="decision-card"
      data-state="pending"
      className={cn(
        "s02-reveal flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <p className="text-sm font-normal text-foreground">{prompt}</p>
      {options.length > 0 ? (
        <OptionSelectorCard
          value={selectedId ?? ""}
          onValueChange={selectOption}
          options={options.map((option) => ({
            value: option.id,
            title: option.label,
            description: option.description,
          }))}
          className="max-w-none"
        />
      ) : null}
      {allowCustomText ? (
        <Input
          value={customText}
          onChange={(event) => changeCustom(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") sendCustom()
          }}
          placeholder={customPlaceholder}
          aria-label="Custom answer"
        />
      ) : null}
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={decline} className="flex-1">
          Decline
        </Button>
        {allowCustomText ? (
          <Button
            variant="secondary"
            size="sm"
            onClick={sendCustom}
            disabled={customText.trim().length === 0}
            className="flex-1"
          >
            Send custom answer
          </Button>
        ) : null}
        <Button size="sm" onClick={approve} disabled={!selectedId} className="flex-1">
          Approve
        </Button>
      </div>
    </div>
  )
}

export { DecisionCard }
export type { DecisionOption, DecisionOutcome }

import * as React from "react"

import { Button } from "../button/button"
import { CheckIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type PermissionChoice = "once" | "always" | "denied" | null

const DECISION_TEXT: Record<Exclude<PermissionChoice, null>, (tool: string) => string> = {
  once: (tool) => `Allowed ${tool} · this once`,
  always: (tool) => `Allowed ${tool} · always`,
  denied: (tool) => `Denied ${tool}`,
}

function PermissionRequest({
  tool,
  description,
  onDecision,
  className,
}: {
  tool: string
  description?: string
  onDecision?: (choice: Exclude<PermissionChoice, null>) => void
  className?: string
}) {
  const [choice, setChoice] = React.useState<PermissionChoice>(null)
  const decided = choice !== null
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const previousChoice = React.useRef<PermissionChoice>(null)

  // Move focus with the decision, and restore it when the choice is revoked.
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (choice) root.querySelector<HTMLButtonElement>("[data-revoke-action]")?.focus()
    else if (previousChoice.current) root.querySelector<HTMLButtonElement>("[data-deny-action]")?.focus()
    previousChoice.current = choice
  }, [choice])

  function decide(next: Exclude<PermissionChoice, null>) {
    setChoice(next)
    onDecision?.(next)
  }

  return (
    <div
      ref={rootRef}
      data-slot="permission-request"
      data-decision={choice ?? undefined}
      className={cn("grid w-full max-w-md", className)}
    >
      {/* Prompt collapses (0fr → 0) while the decision summary expands
          (0 → 1fr); both are eased tweens driven by the choice state. */}
      <div
        aria-hidden={decided || undefined}
        inert={decided}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
          decided ? "[grid-template-rows:0fr] opacity-0" : "[grid-template-rows:1fr] opacity-100",
        )}
      >
        <div className="overflow-hidden">
          <div className="s02-list-in flex flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]">
            <div>
              <p className="text-sm font-normal text-foreground">
                Allow <span className="font-dotmatrix">{tool}</span>?
              </p>
              {description ? (
                <p className="mt-1 text-sm font-normal text-muted-foreground">{description}</p>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                data-deny-action
                variant="ghost"
                size="sm"
                className="max-sm:min-h-11"
                onClick={() => decide("denied")}
              >
                Deny
              </Button>
              <div className="ml-auto flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  className="max-sm:min-h-11"
                  onClick={() => decide("once")}
                >
                  Allow once
                </Button>
                <Button size="sm" className="max-sm:min-h-11" onClick={() => decide("always")}>
                  Always allow
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-live="polite"
        inert={!decided}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
          decided ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "mt-2 flex items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5",
              decided && "s02-list-in",
            )}
          >
            {choice === "denied" ? (
              <XIcon key="denied" className="s02-check-pop size-4 shrink-0 text-rx-rose" aria-hidden />
            ) : (
              <CheckIcon key="allowed" className="s02-check-pop size-4 shrink-0 text-rx-emerald" aria-hidden />
            )}
            <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
              {choice ? DECISION_TEXT[choice](tool) : ""}
            </p>
            <Button
              data-revoke-action
              variant="ghost"
              size="sm"
              onClick={() => setChoice(null)}
              className="text-muted-foreground max-sm:min-h-11"
            >
              Revoke
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { PermissionRequest }
export type { PermissionChoice }

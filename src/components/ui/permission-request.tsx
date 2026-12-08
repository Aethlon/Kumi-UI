import * as React from "react"

import { Button } from "@/components/ui/button"
import { CheckIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

type PermissionChoice = "once" | "always" | "denied" | null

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

  function decide(next: Exclude<PermissionChoice, null>) {
    setChoice(next)
    onDecision?.(next)
  }

  if (choice) {
    return (
      <div
        data-slot="permission-request"
        data-decision={choice}
        className={cn(
          "flex w-full max-w-md items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5",
          className,
        )}
      >
        <CheckIcon className="size-4 shrink-0 text-brand" />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
          {choice === "denied"
            ? `Denied ${tool}`
            : `Allowed ${tool} · ${choice === "once" ? "this once" : "always"}`}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setChoice(null)}
          className="text-muted-foreground"
        >
          Revoke
        </Button>
      </div>
    )
  }

  return (
    <div
      data-slot="permission-request"
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div>
        <p className="text-sm font-normal text-foreground">
          Allow <span className="font-dotmatrix">{tool}</span>?
        </p>
        {description ? (
          <p className="mt-1 text-sm font-normal text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => decide("denied")}>
          Deny
        </Button>
        <div className="ml-auto flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => decide("once")}>
            Allow once
          </Button>
          <Button size="sm" onClick={() => decide("always")}>
            Always allow
          </Button>
        </div>
      </div>
    </div>
  )
}

export { PermissionRequest }
export type { PermissionChoice }

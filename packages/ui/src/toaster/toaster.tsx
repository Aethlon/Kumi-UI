import * as React from "react"
import { Check, CircleNotch, X } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface StackToast {
  id: string
  title: string
  status: "loading" | "done" | "info"
  detail?: string
}

function Toaster({
  initialToasts = [
    { id: "t1", title: "Migration verified", status: "done", detail: "42/42 specs passed" },
    { id: "t2", title: "Pushing canary build #420", status: "loading", detail: "eu-west-1 ingress" },
  ],
  className,
}: {
  initialToasts?: StackToast[]
  className?: string
}) {
  const [items, setItems] = React.useState<StackToast[]>(initialToasts)
  const [fanned, setFanned] = React.useState(false)

  function pushPromiseToast() {
    const id = `toast-${Date.now()}`
    setItems((prev) => [
      { id, title: "Syncing trace archive…", status: "loading", detail: "1.2 MB payload" },
      ...prev.slice(0, 3),
    ])
    window.setTimeout(() => {
      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, status: "done", title: "Trace archive synced", detail: "Committed" }
            : item,
        ),
      )
    }, 900)
  }

  return (
    <div
      data-slot="toaster"
      className={cn("flex w-full max-w-sm flex-col gap-3", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <Button size="xs" variant="secondary" onClick={pushPromiseToast}>
          Trigger promise toast
        </Button>
        <Button size="xs" variant="ghost" onClick={() => setFanned((f) => !f)}>
          {fanned ? "Stack" : "Fan out"}
        </Button>
      </div>

      <div
        onMouseEnter={() => setFanned(true)}
        onMouseLeave={() => setFanned(false)}
        className="relative flex flex-col gap-2"
      >
        {items.length === 0 ? (
          <p className="rounded-xl bg-muted/35 px-3 py-4 text-center text-xs text-muted-foreground">
            All notifications dismissed
          </p>
        ) : (
          items.map((item, idx) => (
            <div
              key={item.id}
              role="status"
              style={{
                transform:
                  !fanned && idx > 0
                    ? `translateY(${-idx * 6}px) scale(${1 - idx * 0.03})`
                    : undefined,
                opacity: !fanned && idx > 1 ? 0.65 : 1,
              }}
              className="s02-pop-in flex items-center gap-2.5 rounded-xl bg-card px-3.5 py-2.5 shadow-[var(--shadow-modal)] transition-transform duration-300 ease-[var(--ease-smooth)]"
            >
              {item.status === "loading" ? (
                <CircleNotch size={15} weight="light" className="shrink-0 animate-spin text-foreground" aria-hidden />
              ) : (
                <Check size={15} weight="light" className="shrink-0 text-foreground" aria-hidden />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-normal text-foreground">{item.title}</p>
                {item.detail ? (
                  <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                    {item.detail}
                  </p>
                ) : null}
              </div>
              <Button
                size="icon-xs"
                variant="ghost"
                aria-label={`Dismiss ${item.title}`}
                onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
              >
                <X size={12} weight="light" />
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export { Toaster }
export type { StackToast }

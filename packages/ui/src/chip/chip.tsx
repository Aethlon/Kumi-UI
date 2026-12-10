import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { useLongPress } from "@kumi/hooks"
import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

const chipVariants = cva(
  "relative inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-normal whitespace-nowrap transition-[transform,box-shadow,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] outline-none select-none hover:-translate-y-px hover:shadow-[var(--shadow-surface)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-[var(--shadow-surface)]",
        muted: "bg-muted text-muted-foreground",
        outline: "bg-transparent text-foreground shadow-[inset_0_0_0_1px_var(--border)]",
        brand: "bg-brand/10 text-brand",
      },
    },
    defaultVariants: { variant: "muted" },
  },
)

function Chip({
  className,
  variant,
  selected = false,
  onRemove,
  removeLabel = "Remove",
  children,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onPointerLeave,
  onKeyDown,
  onClickCapture,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof chipVariants> & {
    selected?: boolean
    onRemove?: () => void
    removeLabel?: string
  }) {
  const [confirmRemove, setConfirmRemove] = React.useState(false)
  const confirmRef = React.useRef<HTMLButtonElement>(null)

  // Long press is a shortcut only: it arms an inline confirm ("Remove?")
  // instead of deleting. The visible × button removes directly, and with
  // the chip focused Shift+F10 / ContextMenu arms, Delete confirms and
  // Escape cancels — so every path has a non-gesture equivalent.
  const longPress = useLongPress({
    disabled: !onRemove,
    onLongPress: () => setConfirmRemove(true),
  })

  React.useEffect(() => {
    if (confirmRemove) confirmRef.current?.focus()
  }, [confirmRemove])

  function handleKeyDown(event: React.KeyboardEvent<HTMLSpanElement>) {
    longPress.handlers.onKeyDown(event)
    onKeyDown?.(event)
    if (!confirmRemove || event.defaultPrevented) return
    if (event.key === "Delete") {
      event.preventDefault()
      setConfirmRemove(false)
      onRemove?.()
    } else if (event.key === "Escape") {
      event.preventDefault()
      setConfirmRemove(false)
    }
  }

  return (
    <span
      data-slot="chip"
      data-selected={selected || undefined}
      data-pressing={longPress.pressing || undefined}
      data-long-press-armed={confirmRemove || undefined}
      className={cn(
        chipVariants({ variant }),
        selected && "bg-primary text-primary-foreground shadow-none",
        onRemove && "touch-manipulation active:scale-[0.98]",
        className,
      )}
      onPointerDown={(event) => {
        longPress.handlers.onPointerDown(event)
        onPointerDown?.(event)
      }}
      onPointerMove={(event) => {
        longPress.handlers.onPointerMove(event)
        onPointerMove?.(event)
      }}
      onPointerUp={(event) => {
        longPress.handlers.onPointerUp(event)
        onPointerUp?.(event)
      }}
      onPointerCancel={(event) => {
        longPress.handlers.onPointerCancel(event)
        onPointerCancel?.(event)
      }}
      onPointerLeave={(event) => {
        longPress.handlers.onPointerLeave(event)
        onPointerLeave?.(event)
      }}
      onKeyDown={handleKeyDown}
      onClickCapture={(event) => {
        // Clicks on the chip's own buttons (x / confirm) are deliberate
        // presses, not the click that follows a long press on the chip
        // body, so only body clicks get the hook's post-hold suppression.
        if ((event.target as HTMLElement).closest("button")) {
          onClickCapture?.(event)
          return
        }
        longPress.handlers.onClickCapture(event)
        onClickCapture?.(event)
      }}
      {...props}
    >
      {children}
      {onRemove ? (
        <>
          {confirmRemove ? (
            <button
              ref={confirmRef}
              type="button"
              data-slot="chip-confirm-remove"
              aria-label={`${removeLabel} confirm`}
              onClick={() => {
                setConfirmRemove(false)
                onRemove()
              }}
              className="s02-pop-in relative ml-0.5 inline-flex min-h-6 touch-manipulation items-center justify-center rounded-full bg-destructive/10 px-1.5 text-destructive outline-none transition-[transform,background-color] duration-[120ms] ease-[var(--ease-snappy)] after:absolute after:-inset-2.5 after:content-[''] motion-reduce:animate-none motion-reduce:transition-none active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring/60 [animation-duration:var(--duration-tooltip-in)]"
            >
              Remove?
            </button>
          ) : null}
          <button
            type="button"
            aria-label={removeLabel}
            onClick={onRemove}
            className="relative ml-0.5 inline-flex size-6 touch-manipulation items-center justify-center rounded-full opacity-70 outline-none transition-[opacity,transform] duration-[120ms] ease-[var(--ease-snappy)] after:absolute after:-inset-2.5 after:content-[''] hover:rotate-90 hover:opacity-100 focus-visible:rotate-90 focus-visible:ring-2 focus-visible:ring-ring/60 active:scale-90 motion-reduce:transition-none"
          >
            <XIcon className="size-3" />
          </button>
          <span
            aria-hidden
            data-slot="chip-hold-progress"
            className="pointer-events-none absolute inset-x-2 bottom-0 h-0.5 origin-left rounded-full bg-current"
            style={{
              transform: `scaleX(${longPress.pressing ? 1 : 0})`,
              transitionProperty: "transform",
              transitionDuration: `${longPress.pressing ? longPress.threshold : 120}ms`,
              transitionTimingFunction: "linear",
            }}
          />
        </>
      ) : null}
    </span>
  )
}

export { Chip, chipVariants }

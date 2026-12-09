import { useCallback, useEffect, useState } from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@kumi/ui/dialog"
import { Kbd, KbdGroup } from "@kumi/ui/kbd"
import { useTheme } from "@kumi/ui/theme"

interface Shortcut {
  label: string
  keys: string[]
}

const SHORTCUTS: Shortcut[] = [
  { label: "Open the command palette", keys: ["⌘", "K"] },
  { label: "Show or hide this list", keys: ["["] },
  { label: "Close a dialog · clear the nav filter", keys: ["Esc"] },
  { label: "Toggle light / dark theme", keys: ["Shift", "D"] },
]

/**
 * Global keyboard-shortcut sheet.
 *
 * Mount once per shell. Opens on `[`, closes on Escape (Base UI), and
 * binds the documented theme toggle (`Shift` + `D`). Keystrokes are
 * ignored while typing in an input, textarea, select or contenteditable,
 * so neither shortcut steals characters.
 *
 * Can be uncontrolled (default) or driven by the shell via
 * `open` / `onOpenChange`.
 */
export function ShortcutsDialog({
  open: controlledOpen,
  onOpenChange,
}: {
  open?: boolean
  onOpenChange?: (open: boolean) => void
} = {}) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false)
  const { toggleTheme } = useTheme()

  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return
      if (event.metaKey || event.ctrlKey || event.altKey) return

      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return
      }

      if (event.key === "[") {
        event.preventDefault()
        setOpen(!open)
        return
      }

      if (event.shiftKey && event.key.toLowerCase() === "d") {
        event.preventDefault()
        toggleTheme()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, setOpen, toggleTheme])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="pr-8">
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>
            Available on every docs page. On Windows and Linux, ⌘ is Ctrl.
          </DialogDescription>
        </DialogHeader>

        <dl className="mt-1 flex flex-col divide-y divide-border/30">
          {SHORTCUTS.map((shortcut) => (
            <div
              key={shortcut.label}
              className="flex min-h-11 items-center justify-between gap-4 py-2"
            >
              <dt className="text-sm font-normal text-muted-foreground">
                {shortcut.label}
              </dt>
              <dd className="shrink-0">
                <KbdGroup>
                  {shortcut.keys.map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </KbdGroup>
              </dd>
            </div>
          ))}
        </dl>

        <p className="text-xs font-normal text-muted-foreground">
          Press <Kbd>[</Kbd> any time to reopen this sheet.
        </p>
      </DialogContent>
    </Dialog>
  )
}

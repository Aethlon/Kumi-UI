import * as React from "react"

import { CodeTabs } from "@kumi/ui/code-tabs"
import type { CodeTabFile } from "@kumi/ui/code-tabs"

const INITIAL: CodeTabFile[] = [
  { id: "theme", label: "theme.ts", language: "TypeScript", dirty: true },
  { id: "motion", label: "motion.ts", language: "TypeScript" },
  { id: "tokens", label: "tokens.css", language: "CSS" },
]

const SNIPPETS: Record<string, string> = {
  theme: "export const radius = 8",
  motion: "export const easeSnappy = [0.25, 1, 0.5, 1]",
  tokens: ":root { --radius: 0.5rem; }",
}

const LOOP_MS = 2600

function useReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener?.("change", onChange)
    return () => mq.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

export default function CodeTabsDemo() {
  const [files, setFiles] = React.useState(INITIAL)
  const [active, setActive] = React.useState("theme")
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const ids = INITIAL.map((file) => file.id)
    const id = window.setInterval(() => {
      setActive((prev) => ids[(ids.indexOf(prev) + 1) % ids.length] ?? ids[0] ?? prev)
    }, LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  function close(id: string) {
    setFiles((prev) => {
      const next = prev.filter((file) => file.id !== id)
      if (id === active && next[0]) setActive(next[0].id)
      return next
    })
  }

  return (
    <div
      className="flex w-full max-w-2xl flex-col gap-3"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={() => setAuto(false)}
      onKeyDownCapture={() => setAuto(false)}
    >
      <CodeTabs files={files} value={active} onValueChange={setActive} onClose={close} />
      <div className="rounded-2xl border border-border/35 bg-card px-4 py-3">
        {files.length > 0 ? (
          <code key={active} className="s02-overlay-in block font-dotmatrix text-xs leading-relaxed text-foreground">
            {SNIPPETS[active] ?? "—"}
          </code>
        ) : (
          <span className="text-sm font-normal text-muted-foreground">All files closed.</span>
        )}
      </div>
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {files.length} open · active {active}
      </p>
    </div>
  )
}

import * as React from "react"

import { CodeHeader } from "@kumi/ui/code-header"

const FILES = [
  { filename: "theme.ts", path: "src/theme/", language: "TypeScript", code: 'export const font = "inter"' },
  { filename: "motion.ts", path: "src/motion/", language: "TypeScript", code: "export const easeSnappy = [0.25, 1, 0.5, 1]" },
  { filename: "tokens.css", path: "src/tokens/", language: "CSS", code: ":root { --radius: 0.5rem; }" },
] as const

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

export default function CodeHeaderDemo() {
  const [index, setIndex] = React.useState(0)
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const file = FILES[index % FILES.length]

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => setIndex((i) => i + 1), LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  return (
    <div
      className="w-full max-w-2xl"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={() => setAuto(false)}
    >
      <div className="overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
        <CodeHeader filename={file.filename} path={file.path} language={file.language} code={file.code} />
        <pre key={file.filename} className="s02-overlay-in overflow-x-auto overscroll-x-contain px-4 py-3 font-dotmatrix text-xs leading-relaxed text-foreground">
          {file.code}
        </pre>
      </div>
    </div>
  )
}

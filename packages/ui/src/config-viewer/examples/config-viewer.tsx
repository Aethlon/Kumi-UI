import * as React from "react"

import { ConfigViewer } from "@kumi/ui/config-viewer"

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

export default function ConfigViewerDemo() {
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const autoClickRef = React.useRef(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % 2
      const buttons = Array.from(rootRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])
      let target: HTMLButtonElement | undefined
      if (stepRef.current === 0) {
        target = buttons.find((b) => b.getAttribute("aria-label")?.startsWith("Copy config JSON") || b.getAttribute("aria-label")?.startsWith("Copied config JSON"))
      } else {
        target = buttons.find((b) => b.getAttribute("aria-label")?.startsWith("Copy server."))
      }
      if (target) {
        autoClickRef.current = true
        target.click()
        autoClickRef.current = false
      }
    }, LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  const handOver = () => {
    if (autoClickRef.current) {
      autoClickRef.current = false
      return
    }
    setAuto(false)
  }

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={handOver}
    >
      <ConfigViewer
        title="kumi-web config"
        config={{
          server: { host: "0.0.0.0", port: 8080, tls: true },
          database: { host: "db.internal", port: 5432, pool: 12 },
          features: { streaming: true, beta: false },
        }}
      />
    </div>
  )
}

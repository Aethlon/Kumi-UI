import * as React from "react"

import { ComponentTree } from "@kumi/ui/component-tree"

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

export default function ComponentTreeDemo() {
  const [last, setLast] = React.useState("—")
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const autoClickRef = React.useRef(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => {
      const rows = rootRef.current?.querySelectorAll<HTMLButtonElement>("[data-tree-row]")
      if (!rows || rows.length === 0) return
      const target = rows[stepRef.current % rows.length]
      stepRef.current += 1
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
      className="flex w-full max-w-xl flex-col gap-2"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={handOver}
      onKeyDownCapture={() => setAuto(false)}
    >
      <ComponentTree
        title="Component Tree"
        onSelectNode={(n) => setLast(n.name)}
        nodes={[
          { id: "app", name: "App", filePath: "src/App.tsx", propsCount: 0, renderCount: 1, children: [
            { id: "shell", name: "AppShell", filePath: "src/shell/AppShell.tsx", propsCount: 3, renderCount: 1, children: [
              { id: "sidebar", name: "Sidebar", filePath: "src/nav/Sidebar.tsx", propsCount: 2, renderCount: 4 },
              { id: "main", name: "CheckoutPage", filePath: "src/pages/CheckoutPage.tsx", propsCount: 5, renderCount: 2, children: [
                { id: "pay", name: "CheckoutButton", filePath: "src/ui/CheckoutButton.tsx", propsCount: 4, renderCount: 9 },
              ]},
            ]},
          ]},
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}

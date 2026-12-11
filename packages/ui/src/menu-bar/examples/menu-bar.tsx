import * as React from "react"

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@kumi/ui/menu-bar"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function MenuBarDemo() {
  const [paused, setPaused] = React.useState(false)
  const [sidebar, setSidebar] = React.useState(true)
  const [last, setLast] = React.useState("none")
  const loop = useLivingLoop(() => setPaused((value) => !value))

  return (
    <div {...loop} className="grid gap-3">
      <Menubar className="w-fit rounded-xl bg-card p-1.5 shadow-[var(--shadow-card)]">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => setLast("new-relay")}>New relay</MenubarItem>
            <MenubarItem onClick={() => setLast("open-run")}>Open run</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Run</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => setLast("deploy")}>Deploy</MenubarItem>
            <MenubarItem
              onClick={() => {
                setPaused((value) => !value)
                setLast(paused ? "resume-telemetry" : "pause-telemetry")
              }}
            >
              {paused ? "Resume telemetry" : "Pause telemetry"}
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem
              checked={sidebar}
              onCheckedChange={(checked) => {
                setSidebar(checked)
                setLast("toggle-sidebar")
              }}
            >
              Toggle sidebar
            </MenubarCheckboxItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()} / TELEMETRY{" "}
        {paused ? "PAUSED" : "RUNNING"}
      </p>
    </div>
  )
}

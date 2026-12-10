import * as React from "react"

import { SandboxPanel, type SandboxNetwork } from "@kumi/ui/sandbox-panel"

/** Calm autoplay: pauses on hover/focus, hands over permanently on interaction. */
function useLivingLoop(tick: () => void, intervalMs = 2600) {
  const [reduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const autoplay = !reduceMotion && !paused && !engaged
  const tickRef = React.useRef(tick)

  React.useEffect(() => {
    tickRef.current = tick
  }, [tick])

  React.useEffect(() => {
    if (!autoplay) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [autoplay, intervalMs])

  return {
    autoplay,
    interactionProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: () => setEngaged(true),
    },
  }
}

const PROFILES: SandboxNetwork[] = ["isolated", "restricted", "open"]

export default function SandboxPanelExample() {
  const [network, setNetwork] = React.useState<SandboxNetwork>("isolated")
  const { autoplay, interactionProps } = useLivingLoop(() => {
    setNetwork((current) => PROFILES[(PROFILES.indexOf(current) + 1) % PROFILES.length] ?? "isolated")
  })

  return (
    <div
      data-autoplay={autoplay}
      className="flex w-full flex-col gap-3"
      {...interactionProps}
    >
      <SandboxPanel
        name="Builder sandbox"
        environment="ephemeral · branch run/A101"
        cpuLimit="2 CPU"
        memoryLimit="4 GiB"
        diskLimit="10 GiB"
        timeoutMinutes={30}
        network={network}
        onNetworkChange={setNetwork}
        allowedTools={["read_file", "edit_file", "run_tests"]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        NETWORK / {network.toUpperCase()} · 3 TOOLS ALLOWED
      </p>
    </div>
  )
}

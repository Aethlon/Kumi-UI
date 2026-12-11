import * as React from "react"
import { BlockBuilder, type BlockBuilderBlock, type BlockBuilderDevice } from "@kumi/ui/block-builder"
import { useDemoValues } from "@kumi/ui/playground"

/* Living preview: a calm autoplay of the canvas state. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const INITIAL_BLOCKS: BlockBuilderBlock[] = [
  { id: "example-hero", type: "hero", visible: true },
  { id: "example-features", type: "features", visible: true },
  { id: "example-cta", type: "cta", visible: false },
]

type Values = {
  variant: "default" | "plain"
  size: "default" | "sm"
}

const STAGES: readonly { device: BlockBuilderDevice; ctaVisible: boolean }[] = [
  { device: "desktop", ctaVisible: false },
  { device: "mobile", ctaVisible: true },
  { device: "desktop", ctaVisible: true },
]

export function BlockBuilderExample() {
  const v = useDemoValues<Values>("block-builder")
  const [blocks, setBlocks] = React.useState<BlockBuilderBlock[]>(INITIAL_BLOCKS)
  const [device, setDevice] = React.useState<BlockBuilderDevice>("desktop")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => {
    const nextIndex = (stage + 1) % STAGES.length
    const next = STAGES[nextIndex] ?? STAGES[0]
    setStage(nextIndex)
    setDevice(next.device)
    setBlocks((current) =>
      current.map((block) =>
        block.id === "example-cta" ? { ...block, visible: next.ctaVisible } : block,
      ),
    )
  })
  const activeTypes = blocks.filter((b) => b.visible).map((b) => b.type)

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 flex-col gap-3">
      <BlockBuilder
        title="Landing page"
        variant={v.variant}
        size={v.size}
        blocks={blocks}
        device={device}
        onBlocksChange={setBlocks}
        onDeviceChange={setDevice}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {device} VIEWPORT · {activeTypes.length} VISIBLE ({activeTypes.join(" → ") || "NONE"})
      </p>
    </div>
  )
}

export default BlockBuilderExample

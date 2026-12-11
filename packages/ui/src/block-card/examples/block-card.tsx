import * as React from "react"

import { BlockCard } from "@kumi/ui/block-card"

interface PageBlock {
  id: string
  title: string
  blockType: string
  copy: string
}

const initialBlocks: PageBlock[] = [
  {
    id: "hero",
    title: "Hero",
    blockType: "Hero",
    copy: "Launch headline with the primary call to action.",
  },
  {
    id: "intro",
    title: "Intro text",
    blockType: "Text",
    copy: "A short paragraph that sets up the page.",
  },
  {
    id: "cta",
    title: "Call to action",
    blockType: "CTA",
    copy: "Closing prompt with a single action button.",
  },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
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
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

function PreviewCopy({ block }: { block: PageBlock }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-normal text-foreground">{block.copy}</p>
      <div aria-hidden="true" className="flex flex-col gap-1.5">
        <span className="h-2 w-3/4 rounded-full bg-muted-foreground/20" />
        <span className="h-2 w-1/2 rounded-full bg-muted-foreground/15" />
      </div>
    </div>
  )
}

export function BlockCardExample() {
  const [blocks, setBlocks] = React.useState<PageBlock[]>(initialBlocks)
  const [duplicateCount, setDuplicateCount] = React.useState(0)
  const [dimmedId, setDimmedId] = React.useState<string | null>(null)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const cycle: Array<string | null> = [null, "hero", "intro", "cta"]
    stepRef.current = (stepRef.current + 1) % cycle.length
    setDimmedId(cycle[stepRef.current] ?? null)
  })

  function handleVisibleChange(block: PageBlock, visible: boolean) {
    loop.handOver()
    setDimmedId(visible ? null : block.id)
  }

  function duplicateBlock(block: PageBlock) {
    loop.handOver()
    setBlocks((current) => [
      ...current,
      {
        ...block,
        id: `${block.id}-copy-${current.length + 1}`,
        title: `${block.title} copy`,
      },
    ])
    setDuplicateCount((count) => count + 1)
  }

  function deleteBlock(id: string) {
    loop.handOver()
    setBlocks((current) => current.filter((block) => block.id !== id))
    setDimmedId((current) => (current === id ? null : current))
  }

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3 p-2">
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {blocks.length} blocks · {duplicateCount} duplicated
      </p>
      {blocks.length > 0 ? (
        blocks.map((block) => (
          <BlockCard
            key={block.id}
            title={block.title}
            blockType={block.blockType}
            blockId={`#${block.id.toUpperCase()}`}
            visible={dimmedId !== block.id}
            onVisibleChange={(visible) => handleVisibleChange(block, visible)}
            onDuplicate={() => duplicateBlock(block)}
            onDelete={() => deleteBlock(block.id)}
          >
            <PreviewCopy block={block} />
          </BlockCard>
        ))
      ) : (
        <p className="text-sm font-normal text-muted-foreground">
          No blocks left. Duplicate one before deleting everything.
        </p>
      )}
    </div>
  )
}

export default BlockCardExample

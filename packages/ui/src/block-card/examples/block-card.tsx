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

  function duplicateBlock(block: PageBlock) {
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
    setBlocks((current) => current.filter((block) => block.id !== id))
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3 p-2">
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

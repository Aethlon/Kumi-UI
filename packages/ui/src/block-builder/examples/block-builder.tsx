import * as React from "react"
import { BlockBuilder, type BlockBuilderBlock, type BlockBuilderDevice } from "@kumi/ui/block-builder"
import { useDemoValues } from "@kumi/ui/playground"

const INITIAL_BLOCKS: BlockBuilderBlock[] = [
  { id: "example-hero", type: "hero", visible: true },
  { id: "example-features", type: "features", visible: true },
  { id: "example-cta", type: "cta", visible: false },
]

type Values = {
  variant: "default" | "plain"
  size: "default" | "sm"
}

export function BlockBuilderExample() {
  const v = useDemoValues<Values>("block-builder")
  const [blocks, setBlocks] = React.useState<BlockBuilderBlock[]>(INITIAL_BLOCKS)
  const [device, setDevice] = React.useState<BlockBuilderDevice>("desktop")
  const activeTypes = blocks.filter((b) => b.visible).map((b) => b.type)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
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

import { BlockBuilder } from "@kumi/ui/block-builder"

export function BlockBuilderExample() {
  return (
    <BlockBuilder
      title="Landing page"
      defaultBlocks={[
        { id: "example-hero", type: "hero", visible: true },
        { id: "example-features", type: "features", visible: true },
        { id: "example-pricing", type: "pricing", visible: false },
      ]}
    />
  )
}

export default BlockBuilderExample

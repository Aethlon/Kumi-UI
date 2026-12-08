import { Copy, Gear } from "@phosphor-icons/react"

import { IconButton } from "@/components/ui/icon-button"

export default function IconButtonDemo() {
  return (
    <div className="flex items-center gap-2">
      <IconButton
        label="Copy run link"
        icon={<Copy size={16} weight="light" />}
      />
      <IconButton
        label="Run settings"
        variant="secondary"
        icon={<Gear size={16} weight="light" />}
      />
    </div>
  )
}

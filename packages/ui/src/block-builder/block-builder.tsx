import * as React from "react"
import {
  ChevronDownIcon as CaretDown,
  ChevronUpIcon as CaretUp,
  DesktopIcon as Desktop,
  DeviceMobileIcon as DeviceMobile,
  DotsSixVerticalIcon as DotsSixVertical,
  PlusIcon as Plus,
  XIcon as X,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Switch } from "../switch/switch"
import {
  blockBuilderCanvasVariants,
  blockBuilderPlaceholderVariants,
  blockBuilderVariants,
  type BlockBuilderVariantProps,
} from "./block-builder.variants"
import type {
  BlockBuilderBlock,
  BlockBuilderBlockType,
  BlockBuilderDevice,
  BlockBuilderProps,
} from "./block-builder.types"

const PALETTE: { type: BlockBuilderBlockType; label: string }[] = [
  { type: "hero", label: "Hero" },
  { type: "cta", label: "CTA" },
  { type: "features", label: "Features" },
  { type: "pricing", label: "Pricing" },
]

const BLOCK_LABEL: Record<BlockBuilderBlockType, string> = {
  hero: "Hero",
  cta: "CTA",
  features: "Features",
  pricing: "Pricing",
}

const DEFAULT_BLOCKS: BlockBuilderBlock[] = [
  { id: "default-hero", type: "hero", visible: true },
  { id: "default-features", type: "features", visible: true },
]

function padCount(value: number) {
  return String(value).padStart(2, "0")
}

function BlockBuilder({
  title = "Page blocks",
  blocks: controlledBlocks,
  defaultBlocks = DEFAULT_BLOCKS,
  onBlocksChange,
  device: controlledDevice,
  defaultDevice = "desktop",
  onDeviceChange,
  className,
  variant,
  size,
  ...props
}: BlockBuilderProps & BlockBuilderVariantProps) {
  const [internalBlocks, setInternalBlocks] = React.useState<BlockBuilderBlock[]>(defaultBlocks)
  const [internalDevice, setInternalDevice] = React.useState<BlockBuilderDevice>(defaultDevice)
  const blocks = controlledBlocks ?? internalBlocks
  const device = controlledDevice ?? internalDevice

  const uid = React.useId().replace(/[^A-Za-z0-9_-]/g, "")
  const counterRef = React.useRef(0)

  const visibleCount = blocks.filter((block) => block.visible).length

  function updateBlocks(next: BlockBuilderBlock[]) {
    if (controlledBlocks === undefined) {
      setInternalBlocks(next)
    }
    onBlocksChange?.(next)
  }

  function updateDevice(next: BlockBuilderDevice) {
    if (controlledDevice === undefined) {
      setInternalDevice(next)
    }
    onDeviceChange?.(next)
  }

  function handleAdd(type: BlockBuilderBlockType) {
    counterRef.current += 1
    updateBlocks([
      ...blocks,
      { id: `${uid}-${type}-${counterRef.current}`, type, visible: true },
    ])
  }

  function handleMove(index: number, direction: -1 | 1) {
    const target = index + direction
    if (target < 0 || target >= blocks.length) return
    const next = [...blocks]
    const current = next[index]
    next[index] = next[target]
    next[target] = current
    updateBlocks(next)
  }

  function handleToggleVisible(id: string, visible: boolean) {
    updateBlocks(blocks.map((block) => (block.id === id ? { ...block, visible } : block)))
  }

  function handleRemove(id: string) {
    updateBlocks(blocks.filter((block) => block.id !== id))
  }

  return (
    <section
      data-slot="block-builder"
      aria-label={title}
      className={cn(blockBuilderVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <h3 className="truncate text-sm font-normal tracking-tight text-foreground">{title}</h3>
          <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">
            {`${padCount(blocks.length)} BLOCKS · ${padCount(visibleCount)} VISIBLE`}
          </span>
        </div>

        <div
          role="group"
          aria-label="Canvas device"
          className="flex shrink-0 items-center gap-1 rounded-lg border border-border/35 bg-muted/50 p-0.5"
        >
          <Button
            type="button"
            variant={device === "desktop" ? "default" : "ghost"}
            size="sm"
            aria-pressed={device === "desktop"}
            onClick={() => updateDevice("desktop")}
            className="min-h-11 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Desktop size={14} weight="light" aria-hidden />
            Desktop
          </Button>
          <Button
            type="button"
            variant={device === "mobile" ? "default" : "ghost"}
            size="sm"
            aria-pressed={device === "mobile"}
            onClick={() => updateDevice("mobile")}
            className="min-h-11 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <DeviceMobile size={14} weight="light" aria-hidden />
            Mobile
          </Button>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <div
          data-slot="block-builder-palette"
          role="group"
          aria-label="Block palette"
          className="flex flex-row flex-wrap items-center gap-1.5 sm:w-40 sm:shrink-0 sm:flex-col sm:flex-nowrap sm:items-stretch"
        >
          <p className="basis-full font-dotmatrix text-[0.65rem] text-muted-foreground">
            ADD BLOCK
          </p>
          {PALETTE.map((item) => (
            <Button
              key={item.type}
              type="button"
              variant="secondary"
              size="sm"
              className="min-h-11 justify-start focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-full"
              onClick={() => handleAdd(item.type)}
            >
              <Plus size={14} weight="light" aria-hidden />
              {item.label}
            </Button>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div
            data-slot="block-builder-canvas"
            data-device={device}
            className={blockBuilderCanvasVariants({ device })}
          >
            {blocks.length === 0 ? (
              <p className="s02-pop-in px-2 py-8 text-center text-sm font-normal text-muted-foreground motion-reduce:animate-none">
                No blocks yet. Add one from the palette.
              </p>
            ) : (
              <ul aria-label="Page blocks" className="s02-list-in flex flex-col gap-2">
                {blocks.map((block, index) => {
                  const label = BLOCK_LABEL[block.type]
                  return (
                    <li
                      key={block.id}
                      data-slot="block-builder-block"
                      data-type={block.type}
                      data-visible={block.visible}
                      className="flex items-center gap-1.5 rounded-lg border border-border/35 bg-card px-2 py-2 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/40 focus-within:bg-muted/40 motion-reduce:transition-none sm:gap-2"
                    >
                      <span
                        aria-hidden
                        className="inline-flex shrink-0 cursor-grab items-center justify-center text-muted-foreground"
                      >
                        <DotsSixVertical size={16} weight="light" />
                      </span>
                      <span
                        aria-hidden
                        className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground"
                      >
                        {padCount(index + 1)}
                      </span>

                      <div
                        data-slot="block-builder-placeholder"
                        className={blockBuilderPlaceholderVariants({
                          type: block.type,
                          visible: block.visible,
                        })}
                      >
                        <span
                          aria-hidden
                          data-slot="block-builder-visibility-dot"
                          className={cn(
                            "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                            block.visible ? "bg-rx-emerald" : "bg-muted-foreground/40",
                          )}
                        />
                        <span className="min-w-0 truncate text-sm font-normal text-foreground">
                          {label}
                          {block.visible ? null : <span className="sr-only"> (hidden)</span>}
                        </span>
                        <Badge variant="secondary" className="shrink-0 font-dotmatrix">
                          {label.toUpperCase()}
                        </Badge>
                      </div>

                      <span className="flex shrink-0 items-center gap-0.5">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Move ${label} block up`}
                          disabled={index === 0}
                          onClick={() => handleMove(index, -1)}
                          className="min-h-11 min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                          <CaretUp size={14} weight="light" aria-hidden />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Move ${label} block down`}
                          disabled={index === blocks.length - 1}
                          onClick={() => handleMove(index, 1)}
                          className="min-h-11 min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                          <CaretDown size={14} weight="light" aria-hidden />
                        </Button>
                      </span>

                      <span className="inline-flex min-h-11 shrink-0 items-center">
                        <Switch
                          size="sm"
                          checked={block.visible}
                          aria-label={`Show ${label} block`}
                          onCheckedChange={(checked) => handleToggleVisible(block.id, checked)}
                        />
                      </span>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Remove ${label} block`}
                        onClick={() => handleRemove(block.id)}
                        className="min-h-11 min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <X size={14} weight="light" aria-hidden />
                      </Button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export { BlockBuilder }

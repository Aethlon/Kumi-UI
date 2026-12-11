import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  ArrowClockwiseIcon as ArrowClockwise,
  CheckIcon as Check,
  CircleHalfIcon as CircleHalf,
  CloudFogIcon as CloudFog,
  CropIcon as Crop,
  DropIcon as Drop,
  FlipHorizontalIcon as FlipHorizontal,
  FlipVerticalIcon as FlipVertical,
  SparkleIcon as Sparkle,
  SunIcon as Sun,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Separator } from "../separator/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/tooltip"
import { imageEditorBarVariants } from "./image-editor-bar.variants"
import type {
  ImageEditorBarProps,
  ImageEditorTool,
  ImageEditorToolId,
} from "./image-editor-bar.types"

const DEFAULT_TOOLS: ImageEditorTool[] = [
  { id: "crop", label: "Crop", toggle: true },
  { id: "rotate-left", label: "Rotate left" },
  { id: "rotate-right", label: "Rotate right" },
  { id: "flip-horizontal", label: "Flip horizontal" },
  { id: "flip-vertical", label: "Flip vertical" },
  { id: "brightness", label: "Brightness", toggle: true },
  { id: "contrast", label: "Contrast", toggle: true },
  { id: "saturation", label: "Saturation", toggle: true },
  { id: "blur", label: "Blur", toggle: true },
  { id: "enhance", label: "Enhance" },
]

function toolIcon(id: string) {
  switch (id as ImageEditorToolId) {
    case "crop":
      return <Crop size={16} weight="light" />
    case "rotate-left":
      return <ArrowCounterClockwise size={16} weight="light" />
    case "rotate-right":
      return <ArrowClockwise size={16} weight="light" />
    case "flip-horizontal":
      return <FlipHorizontal size={16} weight="light" />
    case "flip-vertical":
      return <FlipVertical size={16} weight="light" />
    case "brightness":
      return <Sun size={16} weight="light" />
    case "contrast":
      return <CircleHalf size={16} weight="light" />
    case "saturation":
      return <Drop size={16} weight="light" />
    case "blur":
      return <CloudFog size={16} weight="light" />
    case "enhance":
      return <Sparkle size={16} weight="light" />
    default:
      return null
  }
}

function ImageEditorBar({
  tools = DEFAULT_TOOLS,
  label = "Image editor tools",
  activeTool,
  defaultActiveTool = null,
  onActiveToolChange,
  onToolAction,
  onReset,
  onApply,
  applyLabel = "Apply",
  showApply = true,
  showReset = true,
  density = "default",
  className,
  ...props
}: ImageEditorBarProps) {
  const [internalActive, setInternalActive] = React.useState<string | null>(defaultActiveTool)
  const currentActive = activeTool !== undefined ? activeTool : internalActive
  const barRef = React.useRef<HTMLDivElement>(null)

  const press = (tool: ImageEditorTool) => {
    onToolAction?.(tool.id)
    if (!tool.toggle) return
    const next = currentActive === tool.id ? null : tool.id
    if (activeTool === undefined) setInternalActive(next)
    onActiveToolChange?.(next, tool)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    const buttons = Array.from(
      barRef.current?.querySelectorAll<HTMLElement>("[data-editor-tool]") ?? [],
    ).filter((node) => !node.hasAttribute("disabled"))
    const focusedIndex = buttons.indexOf(document.activeElement as HTMLElement)
    if (focusedIndex < 0 || buttons.length === 0) return
    event.preventDefault()
    const nextIndex =
      event.key === "ArrowRight"
        ? (focusedIndex + 1) % buttons.length
        : (focusedIndex - 1 + buttons.length) % buttons.length
    buttons[nextIndex]?.focus()
  }

  return (
    <TooltipProvider delay={350}>
      <div
        ref={barRef}
        data-slot="image-editor-bar"
        role="toolbar"
        aria-label={label}
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className={cn(imageEditorBarVariants({ density }), className)}
        {...props}
      >
        {tools.map((tool) => {
          const isActive = tool.toggle && currentActive === tool.id
          const icon = toolIcon(tool.id)
          const button = (
            <Button
              data-editor-tool=""
              variant={isActive ? "default" : "ghost"}
              size="sm"
              disabled={tool.disabled}
              aria-pressed={tool.toggle ? isActive : undefined}
              aria-label={tool.label}
              onClick={() => press(tool)}
              className="min-h-11 min-w-11 shrink-0 px-2.5 active:scale-[0.98] motion-reduce:active:scale-100"
            >
              {icon}
              <span className="hidden md:inline">{tool.label}</span>
            </Button>
          )
          return (
            <Tooltip key={tool.id}>
              <TooltipTrigger render={button} disabled={tool.disabled} />
              <TooltipContent side="top">
                {tool.label}
                {tool.shortcut ? (
                  <span className="font-dotmatrix text-xs">{tool.shortcut}</span>
                ) : null}
              </TooltipContent>
            </Tooltip>
          )
        })}

        <span className="mx-1 flex shrink-0 items-center self-stretch">
          <Separator orientation="vertical" className="h-6" />
        </span>

        <span className="ml-auto flex shrink-0 items-center gap-1.5">
          {showReset ? (
            <Button
              variant="ghost"
              size="sm"
              aria-label="Reset edits"
              onClick={onReset}
              className="min-h-11 active:scale-[0.98] motion-reduce:active:scale-100"
            >
              <ArrowCounterClockwise size={16} weight="light" />
              <span className="hidden sm:inline">Reset</span>
            </Button>
          ) : null}
          {showApply ? (
            <Button
              variant="default"
              size="sm"
              onClick={onApply}
              className="min-h-11 active:scale-[0.98] motion-reduce:active:scale-100"
            >
              <Check size={16} weight="light" />
              {applyLabel}
            </Button>
          ) : null}
        </span>
      </div>
    </TooltipProvider>
  )
}

export { ImageEditorBar }

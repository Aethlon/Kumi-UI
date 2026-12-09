import { Resizable } from "@kumi/ui/resizable"

export default function ResizableDemo() {
  return (
    <Resizable
      left={
        <p className="text-xs leading-relaxed text-muted-foreground">
          Trace tree and file diff index. Drag divider or press Left / Right arrows.
        </p>
      }
      right={
        <p className="text-xs leading-relaxed text-muted-foreground">
          Inspector payload view. Double-click or press Enter on divider to collapse pane A.
        </p>
      }
    />
  )
}

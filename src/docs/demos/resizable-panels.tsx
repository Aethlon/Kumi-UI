import { ResizablePanelGroup } from "@/components/ui/resizable-panels"

export default function ResizablePanelsDemo() {
  return (
    <ResizablePanelGroup
      className="h-48"
      panels={[
        <div key="a">
          <p className="text-sm font-normal">Files</p>
          <p className="mt-1 font-dotmatrix text-xs text-muted-foreground">DRAG THE HANDLE</p>
        </div>,
        <div key="b">
          <p className="text-sm font-normal">Editor</p>
          <p className="mt-1 font-dotmatrix text-xs text-muted-foreground">SRC/SETTINGS.TSX</p>
        </div>,
      ]}
    />
  )
}

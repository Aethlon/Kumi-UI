import { NotePencil, Play, UploadSimple } from "@phosphor-icons/react"

import { FloatingActionButton } from "@/components/ui/floating-action-button"

export default function FloatingActionButtonDemo() {
  return (
    <div className="relative h-72 w-full">
      <p className="max-w-xs text-sm font-normal text-muted-foreground">
        The button lives in the corner of the surface. Activate it — or
        hover — to fan out the actions for a new run.
      </p>
      <FloatingActionButton
        label="Create"
        className="absolute right-2 bottom-2"
        actions={[
          {
            id: "new-run",
            label: "New run",
            icon: <Play size={18} weight="light" />,
          },
          {
            id: "attach",
            label: "Attach brief",
            icon: <UploadSimple size={18} weight="light" />,
          },
          {
            id: "note",
            label: "Quick note",
            icon: <NotePencil size={18} weight="light" />,
          },
        ]}
      />
    </div>
  )
}

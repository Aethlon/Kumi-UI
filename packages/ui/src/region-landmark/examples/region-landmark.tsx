import { useState } from "react"
import { TreeStructure } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { RegionLandmark } from "@kumi/ui/region-landmark"

export default function RegionLandmarkDemo() {
  const [element, setElement] = useState<"section" | "article" | "aside">("section")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {(["section", "article", "aside"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={element === value ? "default" : "outline"}
            aria-pressed={element === value}
            onClick={() => setElement(value)}
          >
            {value}
          </Button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Landmark / {element}
        </span>
      </div>
      <RegionLandmark
        as={element}
        eyebrow="Region"
        icon={<TreeStructure size={16} weight="light" aria-hidden />}
        title="Workspace overview"
        description="The same frame, announced correctly by assistive technology."
        actions={
          <Button type="button" size="sm" variant="outline">
            Inspect
          </Button>
        }
        footer={
          <span className="font-dotmatrix text-xs text-muted-foreground">
            HEADING / H2 WIRED
          </span>
        }
      >
        <p className="text-sm font-normal text-muted-foreground">
          Body copy lives inside the landmark. Switch the element above and
          the region keeps its accessible name.
        </p>
      </RegionLandmark>
    </div>
  )
}

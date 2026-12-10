import * as React from "react"

import { Info } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { Hint } from "@kumi/ui/hint"

export default function HintExample() {
  const [withIcon, setWithIcon] = React.useState(false)
  const [plain, setPlain] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Hint options">
        <Button
          type="button"
          size="sm"
          variant={withIcon ? "default" : "secondary"}
          aria-pressed={withIcon}
          onClick={() => setWithIcon((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          {withIcon ? "Icon on" : "Icon off"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant={plain ? "default" : "secondary"}
          aria-pressed={plain}
          onClick={() => setPlain((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          {plain ? "Plain tone" : "Muted tone"}
        </Button>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm font-normal text-foreground">Workspace name</span>
        <Hint
          variant={plain ? "plain" : "default"}
          icon={withIcon ? <Info size={14} weight="light" aria-hidden /> : undefined}
        >
          Shown in citations and run headers. Keep it short - long names
          truncate in dense rows.
        </Hint>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Icon {withIcon ? "on" : "off"} - tone {plain ? "plain" : "muted"}
      </p>
    </div>
  )
}

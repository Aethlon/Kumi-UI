import * as React from "react"

import { Button } from "@kumi/ui/button"
import { MessageRow } from "@kumi/ui/message-row"

export default function MessageRowExample() {
  const [align, setAlign] = React.useState<"start" | "end">("start")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <MessageRow
        author={align === "end" ? "You" : "Assistant"}
        time="08:42"
        align={align}
        footer={align === "end" ? "read" : "1.2s · 3 sources"}
      >
        {align === "end"
          ? "Ship the top 10 to the console."
          : "Indexed the handbook — asks welcome."}
      </MessageRow>
      <div className="px-1">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setAlign((value) => (value === "start" ? "end" : "start"))}
        >
          Align {align === "start" ? "end" : "start"}
        </Button>
      </div>
    </div>
  )
}

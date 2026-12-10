import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ParticipantList, type Participant } from "@kumi/ui/participant-list"

const PEOPLE: Participant[] = [
  { name: "Miko Tanaka", tone: "sky", role: "owner", detail: "Design lead" },
  { name: "Keropunk", tone: "emerald", role: "admin", detail: "Engineering" },
  { name: "Yuki Oni", tone: "rose", role: "member", detail: "Product" },
  { name: "Ada Lovelace", tone: "amber", role: "guest", detail: "Invited reviewer" },
]

export default function ParticipantListExample() {
  const [max, setMax] = React.useState(3)

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Participant list options">
        {[2, 3, 4].map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={max === value ? "default" : "secondary"}
            aria-pressed={max === value}
            className="min-h-9 sm:min-h-7"
            onClick={() => setMax(value)}
          >
            Show {value}
          </Button>
        ))}
      </div>
      <ParticipantList participants={PEOPLE} title="Participants" max={max} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Showing {Math.min(max, PEOPLE.length)} of {PEOPLE.length}
      </p>
    </div>
  )
}

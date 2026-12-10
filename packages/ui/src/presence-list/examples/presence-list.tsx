import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PresenceList, type PresencePerson, type PresenceStatus } from "@kumi/ui/presence-list"

const PEOPLE: PresencePerson[] = [
  { name: "Miko Tanaka", tone: "sky", status: "online", activity: "In #design-crit" },
  { name: "Keropunk", tone: "emerald", status: "away", activity: "Away - back at 14:00" },
  { name: "Yuki Oni", tone: "rose", status: "busy", activity: "Do not disturb" },
  { name: "Ada Lovelace", tone: "amber", status: "offline", activity: "Last seen yesterday" },
]

const NEXT: Record<PresenceStatus, PresenceStatus> = {
  online: "away",
  away: "busy",
  busy: "offline",
  offline: "online",
}

export default function PresenceListExample() {
  const [people, setPeople] = React.useState(PEOPLE)

  function cycle(name: string) {
    setPeople((current) =>
      current.map((person) =>
        person.name === name ? { ...person, status: NEXT[person.status] } : person,
      ),
    )
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Cycle statuses">
        {people.map((person) => (
          <Button
            key={person.name}
            type="button"
            size="sm"
            variant="secondary"
            className="min-h-9 sm:min-h-7"
            onClick={() => cycle(person.name)}
          >
            {person.name.split(" ")[0]}: {person.status}
          </Button>
        ))}
      </div>
      <PresenceList people={people} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Click a name to cycle status
      </p>
    </div>
  )
}

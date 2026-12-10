import * as React from "react"

import { Button } from "@kumi/ui/button"
import { OnlineList, type OnlinePerson } from "@kumi/ui/online-list"

const INITIAL: OnlinePerson[] = [
  { name: "Miko Tanaka", tone: "sky", online: true, detail: "In #design-crit" },
  { name: "Keropunk", tone: "emerald", online: true, detail: "Reviewing a pull request" },
  { name: "Yuki Oni", tone: "rose", online: false, detail: "Last seen 1h ago" },
  { name: "Ada Lovelace", tone: "amber", online: false, detail: "Last seen yesterday" },
]

export default function OnlineListExample() {
  const [people, setPeople] = React.useState(INITIAL)
  const [showOffline, setShowOffline] = React.useState(false)

  function toggle(name: string) {
    setPeople((current) =>
      current.map((person) =>
        person.name === name ? { ...person, online: !person.online } : person,
      ),
    )
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Toggle examples">
        {people.map((person) => (
          <Button
            key={person.name}
            type="button"
            size="sm"
            variant="secondary"
            aria-pressed={person.online}
            className="min-h-9 sm:min-h-7"
            onClick={() => toggle(person.name)}
          >
            {person.name.split(" ")[0]} {person.online ? "online" : "offline"}
          </Button>
        ))}
      </div>
      <OnlineList people={people} showOffline={showOffline} onShowOfflineChange={setShowOffline} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {showOffline ? "Showing everyone" : "Online only"}
      </p>
    </div>
  )
}

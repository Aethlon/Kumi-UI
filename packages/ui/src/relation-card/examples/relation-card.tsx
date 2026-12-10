import * as React from "react"

import { RelationCard } from "@kumi/ui/relation-card"

const RELATIONS = [
  { subject: "Atlas Agent", predicate: "built by", objectLabel: "Kumi Studio", confidence: 0.94, source: "DOC-118" },
  { subject: "Mira Chen", predicate: "works at", objectLabel: "Kumi Studio", confidence: 0.88, source: "DOC-204" },
  { subject: "Atlas Agent", predicate: "hosted in", objectLabel: "Berlin", confidence: 0.62, source: "RUN-881" },
]

export default function RelationCardDemo() {
  const [selected, setSelected] = React.useState(0)

  return (
    <div className="grid w-full max-w-lg gap-2">
      {RELATIONS.map((relation, index) => (
        <RelationCard
          key={`${relation.subject}-${relation.predicate}-${relation.objectLabel}`}
          {...relation}
          selected={selected === index}
          onSelect={() => setSelected(index)}
        />
      ))}
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SELECTED · {RELATIONS[selected].subject.toUpperCase()}{" "}
        {RELATIONS[selected].predicate.toUpperCase()}{" "}
        {RELATIONS[selected].objectLabel.toUpperCase()}
      </p>
    </div>
  )
}

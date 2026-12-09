import * as React from "react"

import { CharacterCard, type CharacterCardMood } from "@kumi/ui/character-card"

const MOODS: CharacterCardMood[] = ["cheerful", "calm", "focused", "weary", "mischievous"]

const TRAITS = ["Brave", "Curious", "Witty", "Loyal", "Reckless"]

function CharacterCardExample() {
  const [name, setName] = React.useState("Mira Solace")
  const [moodIndex, setMoodIndex] = React.useState(1)
  const [activeTraits, setActiveTraits] = React.useState<string[]>(["Brave", "Curious", "Witty"])

  function cycleMood() {
    setMoodIndex((current) => (current + 1) % MOODS.length)
  }

  function toggleTrait(trait: string, active: boolean) {
    setActiveTraits((current) =>
      active ? [...current, trait] : current.filter((item) => item !== trait),
    )
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <CharacterCard
        name={name}
        role="Wayfarer"
        meta="LVL 12 · CHAPTER 03"
        description="A tide-chart cartographer who trusts weather over maps and owes the harbor three favors."
        traits={TRAITS}
        activeTraits={activeTraits}
        mood={MOODS[moodIndex] ?? "calm"}
        onNameChange={setName}
        onTraitToggle={toggleTrait}
        onMoodChange={cycleMood}
      />
      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
        MOOD CYCLES · TRAITS TOGGLE · EDIT RENAMES INLINE
      </p>
      <CharacterCard
        name="Kai Ren"
        role="Wayfarer"
        meta="CHAPTER 01 · PROLOGUE"
        description="Quiet, ink-stained, and already three pages ahead of the plot."
        traits={[]}
        mood="calm"
        layout="compact"
        editable={false}
      />
    </div>
  )
}

export { CharacterCardExample }
export default CharacterCardExample

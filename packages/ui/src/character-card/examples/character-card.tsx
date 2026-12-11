import * as React from "react"

import { CharacterCard, type CharacterCardMood } from "@kumi/ui/character-card"

const MOODS: CharacterCardMood[] = ["cheerful", "calm", "focused", "weary", "mischievous"]

const TRAITS = ["Brave", "Curious", "Witty", "Loyal", "Reckless"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

function CharacterCardExample() {
  const [name, setName] = React.useState("Mira Solace")
  const [moodIndex, setMoodIndex] = React.useState(1)
  const [activeTraits, setActiveTraits] = React.useState<string[]>(["Brave", "Curious", "Witty"])
  const loop = useLivingLoop(() =>
    setMoodIndex((current) => (current + 1) % MOODS.length),
  )

  function cycleMood() {
    loop.handOver()
    setMoodIndex((current) => (current + 1) % MOODS.length)
  }

  function toggleTrait(trait: string, active: boolean) {
    loop.handOver()
    setActiveTraits((current) =>
      active ? [...current, trait] : current.filter((item) => item !== trait),
    )
  }

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm flex-col gap-3">
      <CharacterCard
        name={name}
        role="Wayfarer"
        meta="LVL 12 · CHAPTER 03"
        description="A tide-chart cartographer who trusts weather over maps and owes the harbor three favors."
        traits={TRAITS}
        activeTraits={activeTraits}
        mood={MOODS[moodIndex] ?? "calm"}
        onNameChange={(next) => {
          loop.handOver()
          setName(next)
        }}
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

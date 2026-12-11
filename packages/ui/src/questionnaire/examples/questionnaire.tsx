import * as React from "react"

import { Questionnaire } from "@kumi/ui/questionnaire"

const QUESTIONS = [
  {
    id: "team-size",
    label: "How large is your team?",
    type: "single" as const,
    options: [
      { value: "solo", label: "Just me" },
      { value: "small", label: "Small team (2–10)" },
      { value: "medium", label: "Medium team (11–50)" },
      { value: "large", label: "Large team (50+)" },
    ],
  },
  {
    id: "satisfaction",
    label: "How satisfied are you with your current setup?",
    description: "1 is rough, 5 is smooth.",
    type: "rating" as const,
  },
  {
    id: "anything",
    label: "Anything else we should know?",
    type: "text" as const,
    required: false,
    placeholder: "Migration timeline, compliance needs…",
  },
]

/* Living preview: a calm autoplay that walks the questionnaire's primary
   state change — pick an answer, advance, submit, restart. It pauses on
   hover/focus, hands over permanently on the first real user interaction
   (programmatic clicks take no pointer/key path), and stays static under
   prefers-reduced-motion. */
export default function QuestionnaireDemo() {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  const advance = React.useCallback(() => {
    const root = rootRef.current
    if (!root) return
    const click = (el: HTMLElement | null | undefined) => {
      if (!el) return false
      el.click()
      // Programmatic focus must not read as user focus and pause the loop.
      const active = root.ownerDocument.activeElement as HTMLElement | null
      if (active && root.contains(active)) active.blur()
      return true
    }
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("button"))
    if (click(buttons.find((b) => b.textContent?.trim() === "Start again"))) return

    const options = Array.from(root.querySelectorAll<HTMLElement>("[data-option-value]"))
    if (options.length > 0 && !options.some((o) => o.hasAttribute("data-selected"))) {
      const target = options.find((o) => o.getAttribute("data-option-value") === "small") ?? options[0]
      click(target.querySelector<HTMLInputElement>("input") ?? target)
      return
    }

    const ratings = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-rating-value]"))
    if (ratings.length > 0 && !ratings.some((b) => b.getAttribute("aria-pressed") === "true")) {
      click(ratings.find((b) => b.getAttribute("data-rating-value") === "4") ?? ratings[0])
      return
    }

    click(
      buttons.find(
        (b) =>
          b.textContent?.includes("Next") || b.textContent?.includes("Submit answers"),
      ),
    )
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(advance, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, advance])

  return (
    <div
      ref={rootRef}
      data-autoplay={
        handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="w-full max-w-lg"
    >
      <Questionnaire
        title="Workspace setup"
        description="Three quick questions so we can tailor the rollout."
        questions={QUESTIONS}
      />
    </div>
  )
}

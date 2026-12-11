import { TimerDisplay } from "@kumi/ui/timer-display"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: the stopwatch starts itself and counts; Pause and Reset on
   the card stay fully user-driven from the first press. Under
   prefers-reduced-motion it renders held at zero instead of autostarting. */
export default function TimerDisplayDemo() {
  return (
    <div className="flex flex-col items-start gap-3">
      <TimerDisplay label="Session" autoStart={!prefersReducedMotion()} />
    </div>
  )
}

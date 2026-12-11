import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PhaseBar } from "./phase-bar"
import type { PhaseItem } from "./phase-bar.types"
import Example from "./examples/phase-bar"

const PHASES: PhaseItem[] = [
  { id: "discover", label: "Discover", progress: 100, status: "complete" },
  { id: "design", label: "Design", progress: 40, status: "current", detail: "Mockups in review." },
  { id: "build", label: "Build", progress: 0, status: "upcoming" },
]

afterEach(cleanup)

describe("PhaseBar", () => {
  it("marks the current segment with aria-current and labels progress as text", () => {
    render(<PhaseBar label="Redesign" phases={PHASES} />)
    const current = screen.getByRole("button", { name: "Design, current phase, 40% complete" })
    expect(current.getAttribute("aria-current")).toBe("step")
    expect(screen.getByText("Mockups in review.")).toBeTruthy()
  })

  it("selects a segment on click and reports it", () => {
    const onSelect = vi.fn()
    render(<PhaseBar label="Redesign" phases={PHASES} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Build, upcoming, 0% complete" }))
    expect(onSelect).toHaveBeenCalledWith(PHASES[2], 2)
    expect(screen.getByText("Overall complete")).toBeTruthy()
  })

  it("derives statuses from currentIndex", () => {
    render(
      <PhaseBar
        label="Redesign"
        currentIndex={2}
        phases={PHASES.map((p) => ({ id: p.id, label: p.label }))}
      />,
    )
    expect(screen.getByRole("button", { name: /Build, current phase/ })).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<PhaseBar label="Redesign" phases={[]} />)
    expect(screen.getByText("No phases yet.")).toBeTruthy()
  })

  it("stages the selected-phase detail panel with a pop-in reveal", () => {
    const { container } = render(<PhaseBar label="Redesign" phases={PHASES} />)
    const detail = container.querySelector("[data-selected-phase]") as HTMLElement
    expect(detail.getAttribute("data-selected-phase")).toBe("design")
    expect(detail.className).toContain("s02-pop-in")
    expect(detail.getAttribute("aria-live")).toBe("polite")
  })

  it("renders its living example and hands over when a segment is picked", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Design at 40%")).toBeTruthy()
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: /Build, upcoming/ }))
    expect(screen.getByRole("button", { name: /Build, current phase/ })).toBeTruthy()
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(container.querySelector("[data-selected-phase]")?.getAttribute("data-selected-phase")).toBe("build")
  })
})

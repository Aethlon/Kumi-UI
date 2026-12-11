import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StoryboardBoard } from "./storyboard-board"
import Example from "./examples/storyboard-board"

const SHOTS = [
  { id: "a", title: "Wide harbour", camera: "Wide", duration: "0:06", durationSeconds: 6, tone: "sky" as const },
  { id: "b", title: "Mara close-up", camera: "Close-up", duration: "0:03", durationSeconds: 3, tone: "emerald" as const },
]

describe("StoryboardBoard", () => {
  it("renders the example with numbered panels", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="storyboard-panel"]').length).toBe(4)
    expect(screen.getByText("4 SHOTS")).toBeTruthy()
    expect(screen.getByText("Establishing wide")).toBeTruthy()
  })

  it("adds a shot from the dashed cell (uncontrolled)", () => {
    const { container } = render(<StoryboardBoard defaultShots={SHOTS} />)
    expect(screen.getByText("2 SHOTS")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /add shot/i }))
    expect(screen.getByText("3 SHOTS")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="storyboard-panel"]').length).toBe(3)
  })

  it("adds a shot in the controlled example", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /add shot/i }))
    expect(screen.getByText("5 SHOTS")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="storyboard-panel"]').length).toBe(5)
  })

  it("contains horizontal scrolling and announces shot counts", () => {
    const { container } = render(<StoryboardBoard defaultShots={SHOTS} />)
    const track = container.querySelector('[data-slot="storyboard-board-track"]')
    expect(track?.className).toContain("overscroll-contain")
    expect(screen.getByText("2 SHOTS").closest("[aria-live]")).toBeTruthy()
  })

  it("selects a panel on click", () => {
    render(<StoryboardBoard defaultShots={SHOTS} />)
    const panel = screen.getByRole("button", { name: /shot 2: mara close-up/i })
    fireEvent.click(panel)
    expect(panel.getAttribute("aria-pressed")).toBe("true")
  })
})

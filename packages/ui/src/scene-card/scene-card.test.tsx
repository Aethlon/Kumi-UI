import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SceneCard } from "./scene-card"
import Example from "./examples/scene-card"

describe("SceneCard", () => {
  it("renders the example with location, timecode and avatars", () => {
    render(<Example />)
    expect(screen.getByText("INT. HARBOUR KIOSK")).toBeTruthy()
    expect(screen.getByText("08:42 — MORNING")).toBeTruthy()
    expect(screen.getByText("MV")).toBeTruthy()
    expect(screen.getByText("+1")).toBeTruthy()
  })

  it("advances progress from the example action", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /advance scene/i }))
    expect(container.querySelector('[data-status="in-progress"]')).toBeTruthy()
    expect(screen.getByText("50%")).toBeTruthy()
  })

  it("marks the status pill with the current state", () => {
    const { container } = render(
      <SceneCard location="EXT. PIER" timeLabel="19:05 — DUSK" status="blocked" />,
    )
    const pill = container.querySelector('[data-slot="scene-card-status"]')
    expect(pill?.textContent).toContain("Blocked")
    expect(container.querySelector('[data-status="blocked"]')).toBeTruthy()
  })

  it("shows planned status and no progress bar when progress is omitted", () => {
    const { container } = render(
      <SceneCard location="EXT. PIER" timeLabel="19:05 — DUSK" timeOfDay="night" />,
    )
    expect(screen.getByText("Planned")).toBeTruthy()
    expect(container.querySelector('[data-slot="progress"]')).toBeNull()
  })
})

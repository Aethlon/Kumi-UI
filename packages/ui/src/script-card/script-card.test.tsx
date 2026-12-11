import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ScriptCard } from "./script-card"
import Example from "./examples/script-card"

describe("ScriptCard", () => {
  it("renders the example with slugline, dialogue and runtime", () => {
    render(<Example />)
    expect(screen.getByText("INT. HARBOUR KIOSK — DAWN")).toBeTruthy()
    expect(screen.getByText("You kept the light on. For me?")).toBeTruthy()
    expect(screen.getByText("02:40")).toBeTruthy()
    expect(screen.getByText("In review")).toBeTruthy()
  })

  it("shows speaker and direction cues", () => {
    render(
      <ScriptCard
        sceneHeading="EXT. PIER — DAY"
        lines={[{ speaker: "MARA", direction: "whispering", line: "Not here." }]}
      />,
    )
    expect(screen.getByText("MARA")).toBeTruthy()
    expect(screen.getByText("(whispering)")).toBeTruthy()
    expect(screen.getByText("Draft")).toBeTruthy()
  })

  it("marks the status pill and staggers dialogue lines in", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="script-card-status"]')?.textContent).toContain(
      "In review",
    )
    expect(
      container.querySelector('[data-slot="script-card-lines"]')?.className,
    ).toContain("s02-list-in")
  })

  it("advances status from the example action", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /advance status/i }))
    expect(container.querySelector('[data-status="ready"]')).toBeTruthy()
    expect(screen.getByText("Ready")).toBeTruthy()
  })
})

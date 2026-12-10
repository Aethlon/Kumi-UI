import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StageFrame } from "./stage-frame"
import Example from "./examples/stage-frame"

describe("StageFrame", () => {
  it("renders the example with label, meta and footer", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="stage-frame"]')).toBeTruthy()
    expect(screen.getByText(/Stage \/ Preview/i)).toBeTruthy()
    expect(screen.getByText("LIVE")).toBeTruthy()
    expect(screen.getByText("CANVAS / 20PX")).toBeTruthy()
    expect(screen.getByText("Preview surface")).toBeTruthy()
  })

  it("collapses and reopens the body from the header toggle", () => {
    const { container } = render(<Example />)
    const toggle = screen.getByRole("button", { name: "Toggle stage content" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(container.querySelector('[data-slot="stage-frame-body"]')).toBeNull()
    expect(screen.queryByText("Preview surface")).toBeNull()
    fireEvent.click(toggle)
    expect(screen.getByText("Preview surface")).toBeTruthy()
  })

  it("renders header actions when supplied", () => {
    render(<StageFrame label="S" actions={<span>ACT</span>} />)
    expect(screen.getByText("ACT")).toBeTruthy()
  })

  it("does not render a toggle when not collapsible", () => {
    render(<StageFrame label="S">body</StageFrame>)
    expect(screen.queryByRole("button", { name: "Toggle stage content" })).toBeNull()
    expect(screen.getByText("body")).toBeTruthy()
  })
})

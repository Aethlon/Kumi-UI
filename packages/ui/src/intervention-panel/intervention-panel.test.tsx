import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InterventionPanel } from "./intervention-panel"
import { InterventionPanelExample } from "./examples/intervention-panel"

describe("InterventionPanel", () => {
  it("renders its heading and exposes a data-slot", () => {
    const { container } = render(<InterventionPanel title="Deploy relay" />)
    expect(screen.getByText("Deploy relay")).toBeTruthy()
    expect(container.querySelector('[data-slot="intervention-panel"]')).toBeTruthy()
  })

  it("pauses and resumes from the controls", () => {
    render(<InterventionPanel />)
    fireEvent.click(screen.getByRole("button", { name: /Pause run/ }))
    expect(screen.getByRole("button", { name: /Resume run/ })).toBeTruthy()
    expect(screen.getByText("Paused")).toBeTruthy()
  })

  it("opens the note editor and saves through the callback", () => {
    const onSaveNote = vi.fn()
    render(<InterventionPanel onSaveNote={onSaveNote} />)
    fireEvent.click(screen.getByRole("button", { name: /Edit note/ }))
    const box = screen.getByLabelText("Intervention note")
    fireEvent.change(box, { target: { value: "Hold for review" } })
    fireEvent.click(screen.getByRole("button", { name: "Save note" }))
    expect(onSaveNote).toHaveBeenCalledWith("Hold for review")
    expect(screen.getAllByText("Hold for review").length).toBeGreaterThan(0)
  })

  it("reports the last action in the interactive example", () => {
    render(<InterventionPanelExample />)
    fireEvent.click(screen.getByRole("button", { name: /Pause run/ }))
    expect(screen.getByText("Last action: paused")).toBeTruthy()
  })

  it("reveals the note editor inline instead of snapping it in", () => {
    const { container } = render(<InterventionPanel />)
    const editor = () => container.querySelector('[data-slot="intervention-note-editor"]')
    expect(editor()?.className).toContain("grid-rows-[0fr]")
    expect(editor()?.className).toContain("opacity-0")
    fireEvent.click(screen.getByRole("button", { name: /Edit note/ }))
    expect(editor()?.className).toContain("grid-rows-[1fr]")
    expect(editor()?.className).toContain("opacity-100")
    expect(editor()?.className).toContain("motion-reduce:transition-none")
  })

  it("tweens the state indicator and keeps touch targets", () => {
    const { container } = render(<InterventionPanel />)
    const panel = container.querySelector('[data-slot="intervention-panel"]')
    const dot = () => panel?.querySelector(".rounded-full")
    expect(dot()?.className).toContain("bg-rx-emerald")
    expect(dot()?.className).toContain("s02-breathe")
    fireEvent.click(screen.getByRole("button", { name: /Pause run/ }))
    expect(panel?.getAttribute("data-state")).toBe("paused")
    expect(dot()?.className).toContain("bg-rx-amber")
    expect(dot()?.className).not.toContain("s02-breathe")
    expect(screen.getByRole("button", { name: /Resume run/ }).className).toContain("min-h-11")
  })
})

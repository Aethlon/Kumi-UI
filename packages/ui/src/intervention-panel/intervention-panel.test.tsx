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
    expect(screen.getByText("Hold for review")).toBeTruthy()
  })

  it("reports the last action in the interactive example", () => {
    render(<InterventionPanelExample />)
    fireEvent.click(screen.getByRole("button", { name: /Pause run/ }))
    expect(screen.getByText("Last action: paused")).toBeTruthy()
  })
})

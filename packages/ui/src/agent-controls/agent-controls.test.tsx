import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentControls } from "./agent-controls"
import { agentControlsVariants } from "./agent-controls.variants"
import Example from "./examples/agent-controls"

describe("AgentControls", () => {
  it("pauses and resumes an uncontrolled run", () => {
    render(<AgentControls agentName="Researcher" />)
    expect(screen.getByText("Running")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pause Researcher" }))
    expect(screen.getByText("Paused")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Resume Researcher" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Resume Researcher" }))
    expect(screen.getByText("Running")).toBeTruthy()
  })

  it("stops a run and reports the transition", () => {
    const onStatusChange = vi.fn()
    const onStop = vi.fn()
    render(<AgentControls onStatusChange={onStatusChange} onStop={onStop} />)
    fireEvent.click(screen.getByRole("button", { name: /Stop/ }))
    expect(onStop).toHaveBeenCalledTimes(1)
    expect(onStatusChange).toHaveBeenCalledWith("stopped")
    expect(screen.getByText("Stopped")).toBeTruthy()
  })

  it("disables pause and stop in a terminal state", () => {
    render(<AgentControls status="done" />)
    expect((screen.getByRole("button", { name: /Pause/ }) as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole("button", { name: /Stop/ }) as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole("button", { name: /Restart/ }) as HTMLButtonElement).disabled).toBe(false)
  })

  it("panel variant keeps the hairline border", () => {
    expect(agentControlsVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("animates the pause-to-resume swap without remounting the button", () => {
    const { container } = render(<AgentControls agentName="Researcher" />)
    const pause = screen.getByRole("button", { name: "Pause Researcher" })
    fireEvent.click(pause)
    const resume = screen.getByRole("button", { name: "Resume Researcher" })
    expect(resume).toBeTruthy()
    expect(container.querySelector('[data-slot="agent-controls"]')?.getAttribute("data-paused")).toBe(
      "true",
    )
    expect(container.querySelector('[data-slot="agent-controls-status"]')?.className).toContain(
      "s02-check-pop",
    )
    expect(container.querySelector('[data-icon="inline-start"]')?.className).toContain(
      "s02-check-pop",
    )
    expect(screen.getByText("Agent status: paused")).toBeTruthy()
  })

  it("keeps 44px touch targets on the control buttons", () => {
    const { container } = render(<AgentControls />)
    expect(container.querySelector('[data-slot="agent-controls"]')?.className).toContain(
      "[&_[data-slot=button]]:min-h-11",
    )
  })

  it("example readout follows controlled status", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pause Researcher" }))
    expect(screen.getByText(/STATUS \/ PAUSED/)).toBeTruthy()
  })
})

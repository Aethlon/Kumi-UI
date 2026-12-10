import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentSettings } from "./agent-settings"
import { agentSettingsVariants } from "./agent-settings.variants"
import Example from "./examples/agent-settings"

describe("AgentSettings", () => {
  it("renders model, temperature and switch rows", () => {
    render(<AgentSettings />)
    expect(screen.getByRole("button", { name: "spark-4" })).toBeTruthy()
    expect(screen.getByLabelText("Temperature")).toBeTruthy()
    expect(screen.getByText("0.4")).toBeTruthy()
    expect(screen.getByRole("switch", { name: "Stream output" })).toBeTruthy()
  })

  it("stepper and model chips update the reported values", () => {
    const onChange = vi.fn()
    render(<AgentSettings onChange={onChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Increase max steps" }))
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ maxSteps: 13 }))
    fireEvent.click(screen.getByRole("button", { name: "terra-2" }))
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ model: "terra-2", maxSteps: 13 }))
  })

  it("switch toggles auto-approve", () => {
    const onChange = vi.fn()
    render(<AgentSettings onChange={onChange} />)
    fireEvent.click(screen.getByRole("switch", { name: "Auto-approve tool calls" }))
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ autoApproveTools: true }))
  })

  it("panel variant keeps the hairline border", () => {
    expect(agentSettingsVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example stepper changes the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Increase max steps" }))
    fireEvent.click(screen.getByRole("button", { name: "Increase max steps" }))
    expect(screen.getAllByText(/14 STEPS/).length).toBeGreaterThan(0)
  })
})

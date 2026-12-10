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

  it("keeps slider ids unique across instances", () => {
    render(
      <>
        <AgentSettings />
        <AgentSettings />
      </>,
    )
    const ids = screen.getAllByLabelText("Temperature").map((element) => element.id)
    expect(ids.length).toBeGreaterThan(0)
    expect(ids.every(Boolean)).toBe(true)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it("gives model chips press feedback and a selected state", () => {
    render(<AgentSettings />)
    const chip = screen.getByRole("button", { name: "terra-2" })
    expect(chip.getAttribute("aria-pressed")).toBe("false")
    expect(chip.className).toContain("active:scale-[0.97]")
    expect(chip.className).toContain("min-h-11")
    fireEvent.click(chip)
    expect(chip.getAttribute("aria-pressed")).toBe("true")
    expect(chip.className).toContain("bg-primary")
  })

  it("re-keys the numeric readouts so changes tween instead of snapping", () => {
    render(<AgentSettings />)
    expect(screen.getByText("12").className).toContain("animate-[s02-fade-in_180ms_var(--ease-snappy)]")
    expect(screen.getByText("0.4").className).toContain("animate-[s02-fade-in_180ms_var(--ease-snappy)]")
  })

  it("example stepper changes the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Increase max steps" }))
    fireEvent.click(screen.getByRole("button", { name: "Increase max steps" }))
    expect(screen.getAllByText(/14 STEPS/).length).toBeGreaterThan(0)
  })
})

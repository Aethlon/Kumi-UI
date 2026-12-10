import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReasoningTrace } from "./reasoning-trace"
import Example from "./examples/reasoning-trace"

const STEPS = [
  { id: "s1", label: "Parse constraints", detail: "Scoped to tokens.", elapsedMs: 240, status: "done" as const },
  { id: "s2", label: "Retrieve chunks", elapsedMs: 1280, status: "active" as const },
]

describe("ReasoningTrace", () => {
  it("prints elapsed and cumulative times and the total", () => {
    render(<ReasoningTrace steps={STEPS} />)
    expect(screen.getByText(/2 STEPS · 1.52S TOTAL/)).toBeTruthy()
    expect(screen.getByText(/240MS · \+240MS/)).toBeTruthy()
    expect(screen.getByText(/1.28S · \+1.52S/)).toBeTruthy()
  })

  it("the active step starts expanded; toggling another shows its detail", () => {
    const onStepSelect = vi.fn()
    render(<ReasoningTrace steps={STEPS} onStepSelect={onStepSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Step: Parse constraints/ }))
    expect(onStepSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "s1" }))
    expect(screen.getByText("Scoped to tokens.")).toBeTruthy()
  })

  it("example preselects the active step and reports toggles", () => {
    render(<Example />)
    expect(screen.getByText(/Two claims verified/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Step: Retrieve candidate/ }))
    expect(screen.getByText(/LAST STEP \/ S2/)).toBeTruthy()
  })
})

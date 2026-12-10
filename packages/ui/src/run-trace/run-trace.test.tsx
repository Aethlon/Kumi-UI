import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunTrace } from "./run-trace"
import { runTraceVariants } from "./run-trace.variants"
import Example from "./examples/run-trace"

const SPANS = [
  { label: "plan", start: 0, duration: 20, tone: "sky" as const, meta: "2s" },
  { label: "draft", start: 25, duration: 40, tone: "emerald" as const, meta: "$0.02" },
]

describe("RunTrace", () => {
  it("renders span rows and selects on click", () => {
    const onSelect = vi.fn()
    render(<RunTrace spans={SPANS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /draft/ }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ label: "draft" }), 1)
    expect(screen.getByText(/START 25% · DUR 40%/)).toBeTruthy()
  })

  it("shows the empty state", () => {
    render(<RunTrace spans={[]} />)
    expect(screen.getByText(/No spans captured/)).toBeTruthy()
  })

  it("supports the inset variant", () => {
    expect(runTraceVariants({ variant: "inset" })).toContain("bg-muted/35")
    render(<RunTrace variant="quiet" spans={SPANS} />)
    expect(screen.getAllByText("plan").length).toBeGreaterThan(0)
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /verify/ }))
    expect(screen.getByText("SELECTED / VERIFY")).toBeTruthy()
  })
})

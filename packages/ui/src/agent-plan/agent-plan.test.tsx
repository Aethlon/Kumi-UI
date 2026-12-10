import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentPlan } from "./agent-plan"
import Example from "./examples/agent-plan"

afterEach(cleanup)

const STEPS = [
  { id: "1", title: "Inspect diff", status: "done" as const, elapsed: "0.9s" },
  { id: "2", title: "Run tests", status: "failed" as const, error: "EXIT 1" },
  { id: "3", title: "Generate types", status: "pending" as const },
]

describe("AgentPlan", () => {
  it("renders steps, progress and telemetry", () => {
    const { container } = render(<AgentPlan steps={STEPS} />)
    expect(screen.getByText("Inspect diff")).toBeTruthy()
    expect(screen.getByText("Run tests")).toBeTruthy()
    expect(container.querySelector('[data-slot="progress"]')).toBeTruthy()
    expect(screen.getByText("1/3")).toBeTruthy()
  })

  it("adds and removes steps with animated presence", () => {
    const { container } = render(<AgentPlan steps={STEPS} />)
    fireEvent.change(screen.getByLabelText("Add plan step"), { target: { value: "Ship note" } })
    fireEvent.click(screen.getByRole("button", { name: "Add" }))
    expect(screen.getByText("Ship note")).toBeTruthy()
    expect(container.querySelectorAll("[data-step-status]")).toHaveLength(4)

    fireEvent.click(screen.getByRole("button", { name: "Remove Ship note" }))
    expect(screen.queryByText("Ship note")).toBeNull()
  })

  it("renames a step inline through a focus-visible trigger", () => {
    render(<AgentPlan steps={STEPS} />)
    const title = screen.getByRole("button", { name: "Inspect diff" })
    expect(title.className).toContain("focus-visible:ring-3")
    fireEvent.click(title)
    const input = screen.getByDisplayValue("Inspect diff")
    expect(input.className).toContain("s02-pop-in")
    expect(input.className).toContain("motion-reduce:animate-none")
    fireEvent.change(input, { target: { value: "Inspect tokens" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(screen.getByText("Inspect tokens")).toBeTruthy()
  })

  it("colors the status indicator per meaning and pairs it with a word", () => {
    const { container } = render(<AgentPlan steps={STEPS} />)
    const done = container.querySelector('[data-step-status="done"]')
    expect(done?.querySelector(".bg-rx-emerald\\/12")).toBeTruthy()
    expect(done?.querySelector(".s02-check-pop")).toBeTruthy()
    const failed = container.querySelector('[data-step-status="failed"]')
    expect(failed?.querySelector(".bg-rx-rose\\/12")).toBeTruthy()
    expect(failed?.textContent).toContain("failed")
    expect(container.querySelector("li")?.className).toContain("motion-reduce:transition-none")
  })

  it("keeps row controls at 44px on coarse pointers", () => {
    render(<AgentPlan steps={STEPS} />)
    const up = screen.getByRole("button", { name: "Move Run tests up" })
    expect(up.className).toContain("pointer-coarse:min-h-11")
  })
})

describe("AgentPlanExample", () => {
  it("renders its canonical example", () => {
    render(<Example />)
    expect(screen.getByText("Release audit plan")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Run plan" })).toBeTruthy()
  })
})

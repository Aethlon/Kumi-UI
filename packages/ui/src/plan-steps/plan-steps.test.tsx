import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PlanSteps } from "./plan-steps"
import Example from "./examples/plan-steps"

const steps = [
  { id: "a", label: "Scan repo", state: "done" as const, detail: "0.4s" },
  { id: "b", label: "Write code", state: "pending" as const },
  { id: "c", label: "Ship it", state: "blocked" as const },
]

describe("plan-steps", () => {
  it("renders each step with its written-out status", () => {
    render(<PlanSteps steps={steps} />)
    expect(screen.getByText("Scan repo")).toBeTruthy()
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByText("Pending")).toBeTruthy()
    expect(screen.getByText("Blocked")).toBeTruthy()
    expect(screen.getByText("0.4s")).toBeTruthy()
  })

  it("shows an empty state when there are no steps", () => {
    render(<PlanSteps steps={[]} />)
    expect(screen.getByText("No steps yet.")).toBeTruthy()
  })

  it("reports step toggles by id and keeps boxes read-only without a handler", () => {
    const onStepToggle = vi.fn()
    const { unmount } = render(<PlanSteps steps={steps} onStepToggle={onStepToggle} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Write code" }))
    expect(onStepToggle).toHaveBeenCalledWith("b", true)
    unmount()
    render(<PlanSteps steps={steps} />)
    expect(
      screen.getByRole("checkbox", { name: "Write code" }).hasAttribute("data-disabled"),
    ).toBe(true)
  })

  it("example: checking a step advances the paired plan-progress readout", () => {
    render(<Example />)
    expect(screen.getByText("2/5 · 40%")).toBeTruthy()
    fireEvent.click(screen.getByRole("checkbox", { name: "Implement changes" }))
    expect(screen.getByText("3/5 · 60%")).toBeTruthy()
  })

  it("runs each connector through its glyph center", () => {
    // Without a toggle handler the glyph is a bare 16px checkbox at the row corner: center 8px.
    const first = render(<PlanSteps steps={steps} />)
    const plainRails = first.container.querySelectorAll("[data-rail]")
    expect(plainRails).toHaveLength(steps.length - 1)
    expect(plainRails[0]?.className).toContain("top-2")
    expect(plainRails[0]?.className).toContain("left-[7.5px]")
    expect(plainRails[0]?.className).toContain("h-[calc(100%+0.75rem)]")
    expect(first.container.querySelector("ol")?.className).toContain("gap-3")
    first.unmount()

    // With a handler the -m-3 size-11 toggle wrapper centers its box at -12 + 44/2 = 10px.
    const onStepToggle = vi.fn()
    const second = render(<PlanSteps steps={steps} onStepToggle={onStepToggle} />)
    const toggle = screen.getByRole("checkbox", { name: "Write code" })
    const toggleCenter =
      -Number(toggle.className.match(/-m-(\d+(?:\.\d+)?)/)?.[1]) * 4 +
      (Number(toggle.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4) / 2
    const toggleRail = second.container.querySelectorAll("[data-rail]")[1]
    expect(Number(toggleRail?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5).toBe(
      toggleCenter,
    )
    expect(Number(toggleRail?.className.match(/top-\[(\d+(?:\.\d+)?)px\]/)?.[1])).toBe(toggleCenter)
    second.unmount()

    // Running steps keep the 16px spinner glyph (center 8px) even with a handler.
    const third = render(
      <PlanSteps
        steps={[
          { id: "r", label: "Run", state: "running" as const },
          { id: "d", label: "Done", state: "done" as const },
        ]}
        onStepToggle={onStepToggle}
      />,
    )
    const runningRail = third.container.querySelector("[data-rail]")
    expect(runningRail?.className).toContain("top-2")
    expect(runningRail?.className).toContain("left-[7.5px]")
  })

  it("keeps a 44px toggle target and animates state changes", () => {
    const onStepToggle = vi.fn()
    const { container } = render(<PlanSteps steps={steps} onStepToggle={onStepToggle} />)
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
    const toggle = screen.getByRole("checkbox", { name: "Write code" })
    expect(toggle.className).toContain("size-11")
    expect(toggle.className).toContain("active:scale-90")
    expect(container.querySelector(".bg-rx-emerald")).toBeTruthy()
    fireEvent.click(toggle)
    expect(onStepToggle).toHaveBeenCalledWith("b", true)
  })
})
